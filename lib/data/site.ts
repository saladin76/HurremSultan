/** Organisation facts taken from the current hurremsultanvakfi.org. */
export const ORG = {
  name: "وقف خُرّم سلطان",
  legalName: "Hürrem Sultan Vakfı",
  registry: "7071",
  gazette: "16.10.2022 · العدد 31985",
  address: "Topkapı Mah. Pazar Tekkesi Sk. No:17, 34093 Fatih / İstanbul",
  phone: "+90 212 525 19 53",
  whatsapp: "+90 501 031 38 93",
  whatsappLink: "https://wa.me/905010313893",
  email: "info@hurremsultanvakfi.org",
};

/**
 * Impact counters for the home page. The foundation has not published these yet —
 * they are meant to come from the (out of scope) dashboard. `null` renders as "—".
 */
export const IMPACT_NUMBERS: (string | null)[] = [null, null, null, null];

export type BankAccount = { bank: string; currency: "TL" | "USD" | "EUR"; iban: string; swift?: string };

export const BANKS: { bank: string; swift?: string; accounts: BankAccount[] }[] = [
  { bank: "Ziraat Bankası", swift: "TCZBTR2AXXX", accounts: [
    { bank: "Ziraat Bankası", currency: "TL", iban: "TR35 0001 0020 6997 6974 5450 04" },
    { bank: "Ziraat Bankası", currency: "USD", iban: "TR67 0001 0020 6997 6974 5450 10" },
    { bank: "Ziraat Bankası", currency: "EUR", iban: "TR40 0001 0020 6997 6974 5450 11" },
  ] },
  { bank: "Ziraat Katılım", swift: "ZKBATRIS", accounts: [
    { bank: "Ziraat Katılım", currency: "TL", iban: "TR63 0020 9000 0188 6417 0000 01" },
    { bank: "Ziraat Katılım", currency: "USD", iban: "TR36 0020 9000 0188 6417 0000 02" },
    { bank: "Ziraat Katılım", currency: "EUR", iban: "TR09 0020 9000 0188 6417 0000 03" },
  ] },
  { bank: "Albaraka Türk", accounts: [
    { bank: "Albaraka Türk", currency: "TL", iban: "TR54 0020 3000 0948 1481 0000 05" },
  ] },
];
