// Grit Loans quote requests: saves each one to this Google Sheet and emails Peyton.
// Paste into Extensions > Apps Script inside the Sheet. Run "setup" once, then deploy as a web app.

const NOTIFY_EMAIL = "peyton@gritloans.com";
const TAB_NAME = "Quote Requests";
const HEADERS = [
  "Received", "Status", "Next step", "Next step date", "Name", "Phone", "Email", "Loan type", "Property state",
  "Loan amount", "Credit score", "How they found us", "Campaign", "Consent shown", "Notes",
];
const STATUSES = [
  "New", "Contacted", "Qualified", "Application started", "Application submitted",
  "In process", "Funded", "Not ready yet", "Closed lost",
];

// Run this once. It builds the tab, then adds a test row and sends a test email.
function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty("SHEET_ID", book.getId());
  getTab_();
  saveLead_({
    name: "TEST Person", email: "test@example.com", phone: "(555) 555-0123", productName: "TEST: DSCR Rental Property Loans",
    state: "IA", amount: 350000, credit: "700 to 719", attribution: {}, consent: "Test only",
  });
}

// The website sends each quote request here.
function doPost(e) {
  try {
    const lead = JSON.parse(e.postData.contents);
    if (!lead.name || !lead.email || !lead.phone) return reply_({ ok: false, error: "Missing contact details" });
    saveLead_(lead);
    return reply_({ ok: true });
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: "Not saved" });
  }
}

// Opening the web app link in a browser shows this message.
function doGet() {
  return ContentService.createTextOutput("The Grit Loans quote request script is running.");
}

function saveLead_(lead) {
  const a = lead.attribution || {};
  const source = a.ref ? "Referral: " + a.ref : a.utm_source || a.referrer || "Direct or unknown";
  const campaign = [a.utm_medium, a.utm_campaign, a.utm_content, a.utm_term].filter(Boolean).join(" / ");
  const row = [
    new Date(), "New", "Call or text", "", lead.name, lead.phone, lead.email, lead.productName || lead.product, lead.state,
    Number(lead.amount) || "", lead.credit, source, campaign, lead.consent || "", "",
  ].map(safe_);

  // One at a time, so two requests at once cannot land on the same row.
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const tab = getTab_();
    tab.getRange(tab.getLastRow() + 1, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  // The request is already saved, so an email problem should not show the visitor an error.
  try {
    const amount = "$" + Number(lead.amount || 0).toLocaleString("en-US");
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: String(lead.email),
      name: "Grit Loans Website",
      subject: "New quote request: " + oneLine_(lead.name) + ", " + oneLine_(lead.state) + ", " + amount,
      body: [
        "Name: " + lead.name,
        "Phone: " + lead.phone,
        "Email: " + lead.email,
        "",
        "Loan type: " + (lead.productName || lead.product),
        "Property state: " + lead.state,
        "Estimated loan amount: " + amount,
        "Estimated credit score: " + lead.credit,
        "How they found us: " + source,
        "",
        "Reply to this email to write back to them.",
        "Quote request list: " + book_().getUrl(),
      ].join("\n"),
    });
  } catch (err) {
    console.error("Saved, but the email did not send: " + err);
  }
}

function book_() {
  return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SHEET_ID"));
}

function getTab_() {
  const book = book_();
  let tab = book.getSheetByName(TAB_NAME);
  if (tab) return tab;
  tab = book.insertSheet(TAB_NAME, 0);
  tab.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight("bold").setBackground("#06203D").setFontColor("#FFFFFF");
  tab.setFrozenRows(1);
  const col = (name) => tab.getRange(2, HEADERS.indexOf(name) + 1, tab.getMaxRows() - 1, 1);
  col("Status").setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  col("Received").setNumberFormat("m/d/yyyy h:mm am/pm");
  col("Next step date").setNumberFormat("m/d/yyyy");
  col("Loan amount").setNumberFormat("$#,##0");
  return tab;
}

// Stops typed text from being run as a spreadsheet formula.
function safe_(value) {
  return typeof value === "string" && /^[=+\-@\t\r]/.test(value) ? "'" + value : value;
}

function oneLine_(value) {
  return String(value || "").replace(/\s+/g, " ").slice(0, 80);
}

function reply_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
