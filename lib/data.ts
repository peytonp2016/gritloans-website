// All site copy and settings live here so they can be reviewed and edited in one place.

export const SITE = {
  name: "Grit Loans",
  tagline: "Real Estate Investor Financing",
  url: "https://gritloans.com",
  phone: "(660) 853-2707",
  email: "peyton@gritloans.com",
  // LendingPad application, linked from the page people see after requesting a quote.
  applyUrl: "https://prod.lendingpad.com/grit-loans/pos#/",
};

// Legal details. Peyton must supply these. null shows a "Placeholder" tag in the footer.
export const LEGAL: {
  entityName: string | null;
  individualNmls: string | null;
  address: string | null;
  policiesApproved: boolean;
  effectiveDate: string | null;
} = {
  entityName: "Peyton Pedersen LLC", // Exact registered name, e.g. "Example Company, LLC"
  individualNmls: "2306529", // Peyton's number only
  address: "307 NW 5th Street, Leon, IA 50144",
  // true removes the "Draft" notice from the Privacy Policy and Terms of Use.
  policiesApproved: true, // Approved by Peyton, December 30, 2026
  effectiveDate: "December 30, 2026", // e.g. "January 15, 2027"
};

// Switches for sections that need approved material before going public.
export const FEATURES = {
  showClosings: true,
};

// Shown under the quote form button and saved with each request. Approved by Peyton, December 30, 2026.
export const CONSENT_TEXT =
  "By requesting a quote, you agree that Grit Loans may call, text, or email you about your request. Agreeing to texts is not required to get a loan. Message and data rates may apply. Reply STOP to end texts.";

export type SectionId = "calculator" | "why" | "process" | "closings" | "faq";

export const NAV_LINKS: { id: SectionId; label: string }[] = [
  { id: "calculator", label: "DSCR Calculator" },
  { id: "why", label: "Why Grit" },
  { id: "process", label: "Process" },
  { id: "closings", label: "Closings" },
  { id: "faq", label: "FAQ" },
];

export type SceneVariant = "hero" | "rental" | "flip" | "bridge" | "construction";
export type ProgramId = "dscr" | "flip" | "bridge" | "construction";
export type HighlightKey = "properties" | "amounts" | "leverage" | "income";

export type Program = {
  id: ProgramId;
  scene: SceneVariant;
  name: string;
  short: string;
  blurb: string;
  uses: string[];
  // null shows "To be confirmed by your Loan Officer".
  highlights: Record<HighlightKey, string | null>;
  more: [string, string][];
  draws?: string;
};

// Terms reviewed with Peyton on the December 23, 2026 call. null shows "To be confirmed by your Loan Officer".
export const PROGRAMS: Program[] = [
  {
    id: "dscr",
    scene: "rental",
    name: "DSCR Rental Property Loans",
    short: "DSCR Rental Loans",
    blurb:
      "Long-term financing for rental properties, where the property's rental income is a central part of the review.",
    uses: ["Buying a rental property", "Refinancing a rental you own"],
    highlights: {
      properties: "Single-family through 9 units",
      amounts: "$75K to $3M",
      leverage: "Up to 85% LTV on purchases",
      income: "No personal income or employment verification",
    },
    more: [
      ["Term", "30-year fixed, with interest-only options"],
      ["Minimum DSCR", "No minimum. A lower ratio can mean a higher rate and cost."],
      ["Minimum credit score", "660"],
    ],
  },
  {
    id: "flip",
    scene: "flip",
    name: "Fix-and-Flip Loans",
    short: "Fix-and-Flip Loans",
    blurb: "Short-term financing to buy and renovate a property you plan to sell or hold as a rental.",
    uses: ["Purchase plus renovation", "Projects with a planned resale or long-term hold"],
    highlights: {
      properties: null,
      amounts: null,
      leverage: "Up to 100% of purchase and rehab for experienced investors, capped at 75% of after-repair value",
      income: "No personal income or employment verification",
    },
    more: [["Term", "12 to 24 months"]],
    draws: "Unlimited draws and an easy draw process",
  },
  {
    id: "bridge",
    scene: "bridge",
    name: "Bridge Loans",
    short: "Bridge Loans",
    blurb:
      "Short-term financing that carries a deal from where it is today to its long-term plan, such as a sale or a refinance.",
    uses: ["Closing on a tight timeline", "Holding a property until a refinance"],
    highlights: {
      properties: "Residential properties",
      amounts: "$75K to $3M",
      leverage: "Up to 80% LTV",
      income: "No personal income or employment verification",
    },
    more: [["Payments", "Interest only"]],
  },
  {
    id: "construction",
    scene: "construction",
    name: "Ground-Up Construction Loans",
    short: "Ground-Up Construction",
    blurb: "Financing to build new investment property from the ground up.",
    uses: ["New builds to sell", "New builds to rent"],
    highlights: {
      properties: "Single-family through 4 units",
      amounts: null,
      leverage: "Up to 85% of total project cost",
      income: "No personal income or employment verification",
    },
    more: [["Funding", "Released in draws as work is completed"]],
    draws: "Unlimited draws and an easy draw process",
  },
];

export const HIGHLIGHT_LABELS: [HighlightKey, string][] = [
  ["properties", "Eligible properties"],
  ["amounts", "Loan amounts"],
  ["leverage", "Leverage"],
  ["income", "Income documentation"],
];

export type ValueKey = "speed" | "sense" | "reliability";

export const VALUES: { key: ValueKey; title: string; body: string; benefit: string }[] = [
  {
    key: "speed",
    title: "Speed",
    body:
      "Good deals come with deadlines. We respond quickly, ask for what we need up front, and keep your file moving so you can plan around a real timeline.",
    benefit: "You spend less time waiting and more time on the deal.",
  },
  {
    key: "sense",
    title: "Common-Sense Lending",
    body:
      "We look at the property, the numbers, and your plan, then tell you plainly what works and what does not.",
    benefit: "You get a clear answer and the reasoning behind it.",
  },
  {
    key: "reliability",
    title: "Reliability",
    body:
      "We tell you what we can do and then we do it. If something changes along the way, you hear it from us first.",
    benefit: "You can make commitments to sellers and partners with confidence.",
  },
];

export const STEPS = [
  {
    title: "Tell us about the deal",
    body: "Share the property, the loan type, and a rough loan amount. The quote form takes about a minute.",
  },
  {
    title: "Talk through your options",
    body: "A person reviews your scenario with you and explains which financing fits and why.",
  },
  {
    title: "Apply and move through underwriting",
    body: "You complete an application and send documents. We coordinate the steps and keep you updated.",
  },
  {
    title: "Close and fund",
    body: "You sign, the loan funds, and we stay in touch for your next property.",
  },
];

// Real funded deals from Peyton, December 30, 2026.
// Closings get no stock or generated photos: a real photo of the property, or none.
export const CLOSINGS = [
  { program: "DSCR Rental", type: "Single-family rental financing", amount: "$1,325,000", location: "Nashville, Tennessee" },
  { program: "DSCR Rental", type: "Single-family rental financing", amount: "$1,396,500", location: "Camdenton, Missouri" },
  { program: "Fix-and-Flip", type: "Purchase and renovation", amount: "$650,000", location: "Brooksville, Florida" },
  { program: "Bridge", type: "Short-term bridge financing", amount: "$80,000", location: "Wichita, Kansas" },
];

export const FAQS = [
  {
    q: "What is a DSCR loan?",
    a: "A DSCR loan is financing for a rental property where the property's rental income, compared with its monthly payment, is a central part of the review. DSCR stands for debt service coverage ratio.",
  },
  {
    q: "How is DSCR calculated?",
    a: "A common simplified method divides the monthly rent by the monthly payment, including principal, interest, taxes, insurance, and any association dues. The calculator on this page uses that method. Lenders can calculate it differently, so treat the result as an estimate.",
  },
  {
    q: "What DSCR do I need to qualify?",
    a: "It depends on the loan program, the property, and the rest of your scenario. Send us the details and we will tell you where your deal stands.",
  },
  {
    q: "What is the difference between a fix-and-flip loan and a bridge loan?",
    a: "Both are short-term. A fix-and-flip loan is built around buying and renovating a property to sell. A bridge loan covers a gap in timing, such as holding a property until it is sold or refinanced into long-term financing.",
  },
  {
    q: "How does ground-up construction financing work?",
    a: "Construction financing pays for building a new property. Funds are typically released in stages as work is completed. We will walk you through how it would work for your project.",
  },
  {
    q: "Which states do you lend in?",
    a: "Availability depends on the state and the loan program. Tell us where the property is and we will confirm.",
  },
  {
    q: "What do I need to request a quote?",
    a: "Your contact information, the loan type, the property state, an estimated loan amount, and an estimated credit score. Please do not send Social Security numbers, bank statements, or other sensitive documents through the quote form.",
  },
];

export const CREDIT_SCORES = [
  "760 or higher", "740 to 759", "720 to 739", "700 to 719", "680 to 699", "660 to 679", "659 or below",
];

export const STATES: [string, string][] = [
  ["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"],
];
