/**
 * The bank-accounts page is shown on the Turkish site only (checklist item 29:
 * "لا تظهر صفحة الحسابات في اللغات الأخرى"). Every other locale sends that
 * page, and every link to it, to the contact page instead.
 */
export const BANK_ACCOUNTS_LOCALES: readonly string[] = ["tr"];

export function showsBankAccounts(locale: string): boolean {
  return BANK_ACCOUNTS_LOCALES.includes(locale);
}
