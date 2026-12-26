// Only bundled files can be requested. Keep source labels intact for imports.
const logos = new Map<string, string | null>([
  ["Accenture", "accenture.svg"],
  ["Accolite", null],
  ["Adobe", "adobe.svg"],
  ["Airbnb", "airbnb.svg"],
  ["Amazon", "amazon.svg"],
  ["Amdocs", "amdocs.svg"],
  ["Apple", "apple.svg"],
  ["Atlassian", "atlassian.svg"],
  ["Bloomberg", "bloomberg.svg"],
  ["Brocade", "brocade.svg"],
  ["Cisco", "cisco.svg"],
  ["Citadel", "citadel.svg"],
  ["DE Shaw", "de-shaw.svg"],
  ["Deloitte", "deloitte.svg"],
  ["Directi", null],
  ["DoorDash", "doordash.svg"],
  ["Dunzo", "dunzo.svg"],
  ["eBay", "ebay.svg"],
  ["Flipkart", "flipkart.svg"],
  ["Goldman Sachs", "goldman-sachs.svg"],
  ["Google", "google.svg"],
  ["HCL", "hcltech.svg"],
  ["Hike", "hike.webp"],
  ["IBM", "ibm.svg"],
  ["Infosys", "infosys.svg"],
  ["InMobi", "inmobi.webp"],
  ["Intel", "intel.svg"],
  ["Intuit", "intuit.svg"],
  ["JP Morgan", "jp-morgan.svg"],
  ["LinkedIn", "linkedin.svg"],
  ["MakeMyTrip", "makemytrip.svg"],
  ["Media.Net", null],
  ["Meta", "meta.svg"],
  ["Microsoft", "microsoft.svg"],
  ["Morgan Stanley", "morgan-stanley.svg"],
  ["Myntra", "myntra.webp"],
  ["Nagarro", "nagarro.svg"],
  ["NVIDIA", "nvidia.svg"],
  ["Ola", "ola.svg"],
  ["Optum", "optum.svg"],
  ["Oracle", "oracle.svg"],
  ["OYO", "oyo.svg"],
  ["PayPal", "paypal.svg"],
  ["Paytm", "paytm.svg"],
  ["PhonePe", "phonepe.svg"],
  ["Pinterest", "pinterest.svg"],
  ["Qualcomm", "qualcomm.svg"],
  ["Salesforce", "salesforce.svg"],
  ["Samsung", "samsung.svg"],
  ["SAP Labs", "sap-labs.svg"],
  ["ShareChat", "sharechat.webp"],
  ["Snapdeal", "snapdeal.svg"],
  ["Société Générale", "societe-generale.svg"],
  ["Sprinklr", "sprinklr.svg"],
  ["Stripe", "stripe.svg"],
  ["Swiggy", "swiggy.svg"],
  ["TCS", "tcs.svg"],
  ["Times Internet", "times-internet.png"],
  ["Tower Research Capital", "tower-research-capital.png"],
  ["Twitter", "twitter.svg"],
  ["Uber", "uber.svg"],
  ["Visa", "visa.svg"],
  ["Walmart", "walmart.svg"],
  ["Wipro", "wipro.svg"],
  ["Yahoo", "yahoo.svg"],
  ["Zoho", "zoho.svg"],
]);

function key(name: string) {
  return name.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[.\s]/g, "");
}

const displayNames = new Map(Array.from(logos.keys(), name => [key(name), name]));
displayNames.set("facebook", "Meta");
displayNames.set("hcltech", "HCL");

function displayName(name: string) {
  return displayNames.get(key(name)) ?? name.trim();
}

export function companyNames(names: string[]) {
  const unique = new Set<string>();
  for (const label of names) {
    const name = displayName(label);
    if (name && !/^\+\s*\d+(?:\s+more)?$/i.test(name)) unique.add(name);
  }
  return [...unique];
}

export function companyLogo(name: string) {
  const file = logos.get(displayName(name));
  return file ? "/logos/companies/" + file : undefined;
}
