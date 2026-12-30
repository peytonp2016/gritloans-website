// Grit Loans quote requests: saves each one to this Google Sheet, emails Peyton, and emails the lead a confirmation.
// Paste into Extensions > Apps Script inside the Sheet. Run "setup" once, then deploy as a web app.

const NOTIFY_EMAIL = "peyton@gritloans.com";
const CONTACT_PHONE = "(660) 853-2707";
const APPLY_URL = "https://prod.lendingpad.com/grit-loans/pos#/";
const SEND_CONFIRMATION = true; // false turns off the email to the lead
const SCRIPT_VERSION = "4"; // shown in the Sheet, so you can tell which code is live
const TAB_NAME = "Quote Requests";
const HEADERS = [
  "Received", "Status", "Next step", "Next step date", "Name", "Phone", "Email", "Loan type", "Property state",
  "Loan amount", "Credit score", "How they found us", "Campaign", "Consent shown", "Notes", "Confirmation email",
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
    const rowNumber = saveLead_(lead);
    // The request is saved by now, so nothing below may show the visitor an error.
    try {
      getTab_().getRange(rowNumber, HEADERS.length).setValue(confirmToLead_(lead) + " (script " + SCRIPT_VERSION + ")");
    } catch (err) {
      console.error("Saved, but could not record the confirmation result: " + err);
    }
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
    Number(lead.amount) || "", lead.credit, source, campaign, lead.consent || "", "", "",
  ].map(safe_);

  // One at a time, so two requests at once cannot land on the same row.
  let rowNumber;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const tab = getTab_();
    rowNumber = tab.getLastRow() + 1;
    tab.getRange(rowNumber, 1, 1, row.length).setValues([row]);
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
  return rowNumber;
}

// Returns a short result for the Sheet.
// Sends the lead a copy of the basics. Their credit score and phone are left out in case the address was mistyped.
function confirmToLead_(lead) {
  if (!SEND_CONFIRMATION) return "Turned off";
  try {
    // At most one confirmation per address every 6 hours, so the form cannot be used to flood someone.
    const cache = CacheService.getScriptCache();
    const key = "sent:" + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(lead.email).trim().toLowerCase()));
    if (cache.get(key)) return "Skipped: already sent to this address in the last 6 hours";

    // First name only, and only if it looks like a name.
    const first = String(lead.name).trim().split(/\s+/)[0];
    const hello = /^[\p{L}'’-]{1,30}$/u.test(first) ? "Hi " + first + "," : "Hello,";
    const details = [
      ["Loan type", oneLine_(lead.productName || lead.product)],
      ["Property state", oneLine_(lead.state)],
      ["Estimated loan amount", "$" + Number(lead.amount || 0).toLocaleString("en-US")],
    ];
    const intro = "Thank you for your quote request. Someone from Grit Loans will reach out to you shortly to get a few more details so we can give you an accurate quote.";
    const apply = "If you would rather get started now, you can fill out the full application. It gives us the information we need to work on your quote.";
    const close = "Questions, or need to correct something? Reply to this email or call " + CONTACT_PHONE + ".";
    const safety = "Please do not email Social Security numbers, bank statements, or other sensitive documents.";
    const fine = "This is not a loan approval or a commitment to lend. You received this email because this address was entered in the quote form at gritloans.com. If that was not you, you can ignore it.";

    MailApp.sendEmail({
      to: String(lead.email).trim(),
      replyTo: NOTIFY_EMAIL,
      name: "Grit Loans",
      subject: "We received your quote request",
      body: [
        hello, "", intro, "", "What you sent us:", ...details.map((d) => d[0] + ": " + d[1]), "",
        apply, "Start your application: " + APPLY_URL, "", close, "", safety, "",
        "Grit Loans", CONTACT_PHONE, NOTIFY_EMAIL, "https://gritloans.com", "", fine,
      ].join("\n"),
      htmlBody:
        '<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#06203D;max-width:560px">' +
        "<p>" + html_(hello) + "</p><p>" + intro + "</p><p><b>What you sent us</b><br>" +
        details.map((d) => d[0] + ": " + html_(d[1])).join("<br>") + "</p><p>" + apply + "</p>" +
        '<p><a href="' + APPLY_URL + '" style="display:inline-block;background:#55AE10;color:#031429;font-weight:bold;text-decoration:none;padding:12px 20px;border-radius:8px">Start My Application</a></p>' +
        "<p>" + close + "</p><p>" + safety + "</p>" +
        "<p><b>Grit Loans</b><br>" + CONTACT_PHONE + "<br>" + NOTIFY_EMAIL + '<br><a href="https://gritloans.com">gritloans.com</a></p>' +
        '<p style="font-size:12px;color:#5B6B80">' + fine + "</p></div>",
    });
    cache.put(key, "1", 21600);
    return "Sent";
  } catch (err) {
    console.error("Saved, but the confirmation did not send: " + err);
    return "Failed: " + err;
  }
}

function html_(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function book_() {
  return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SHEET_ID"));
}

function getTab_() {
  const book = book_();
  let tab = book.getSheetByName(TAB_NAME);
  if (tab) {
    // Adds the newest column heading to a tab made by an earlier version.
    const last = tab.getRange(1, HEADERS.length);
    if (!last.getValue()) last.setValue(HEADERS[HEADERS.length - 1]).setFontWeight("bold").setBackground("#06203D").setFontColor("#FFFFFF");
    return tab;
  }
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
