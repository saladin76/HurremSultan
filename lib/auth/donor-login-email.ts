import { SITE_CONFIG, siteName } from "../site-config";
import { brandEmailButton, brandEmailHtml, brandEmailNote, brandEmailSection } from "../templates/font";
/** Email-safe inline table layout. Codes and invitation links are never archived. */
export function donorLoginEmail(code: string, locale: string, loginUrl?: string) {
  if (!/^\d{6}$/.test(code)) throw new Error("INVALID_CODE");
  const ar = locale.toLowerCase().split(/[-_]/)[0] === "ar";
  const org = siteName(ar ? "ar" : "en");
  const copy = ar ? {
    subject: `رمز الدخول إلى حسابك — ${org}`,
    title: `أهلًا بك في ${org}`,
    intro: "استخدم الرمز التالي للدخول إلى حسابك أو تفعيله لأول مرة.",
    label: "رمز تسجيل الدخول",
    expiry: "صالح لمدة 10 دقائق",
    instruction: "أدخل الرمز في صفحة تسجيل الدخول لإكمال دخولك.",
    security: "لا تشارك هذا الرمز مع أي شخص.",
    ignore: "إذا لم تطلب هذا الرمز، يمكنك تجاهل هذه الرسالة.",
    button: "فتح صفحة الدخول وتفعيل الحساب",
    footer: `${org} · حساب المتبرع`,
  } : {
    subject: `Your ${org} sign-in code`,
    title: `Welcome to ${org}`,
    intro: "Use this code to sign in or activate your donor account for the first time.",
    label: "Your sign-in code",
    expiry: "Valid for 10 minutes",
    instruction: "Enter the code on the sign-in page to continue.",
    security: "Do not share this code with anyone.",
    ignore: "If you did not request this code, you can ignore this email.",
    button: "Open sign in and activate your account",
    footer: `${org} · Donor account`,
  };
  let invitation = "";
  if (loginUrl) {
    try {
      const target = new URL(loginUrl);
      const configured = new URL(process.env.NEXTAUTH_URL || SITE_CONFIG.url);
      if (target.origin === configured.origin && ["https:", "http:"].includes(target.protocol)) invitation = target.href;
    } catch { /* Never turn an invalid URL into an email action. */ }
  }
  // Design: the "otp" email (navy band, the code as the figure).
  const c = SITE_CONFIG.colors;
  const codeBox = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${c.surface}" style="background:${c.surface};border:1px solid ${c.line};border-radius:16px">
<tr><td align="center" style="padding:16px 12px 4px;font-size:13px;font-weight:700;color:${c.muted}">${copy.label}</td></tr>
<tr><td align="center" dir="ltr" style="padding:4px 8px 10px;font-family:Consolas,'Courier New',monospace;font-size:44px;font-weight:700;line-height:1.4;letter-spacing:6px;white-space:nowrap;color:${c.ink}">${code}</td></tr>
<tr><td align="center" style="padding:0 12px 16px;font-size:13px;color:${c.muted}">${copy.expiry}</td></tr></table>`;
  const html = brandEmailHtml({
    locale: ar ? "ar" : "en",
    dir: ar ? "rtl" : "ltr",
    subject: copy.subject,
    title: copy.title,
    label: copy.label,
    intro: copy.intro,
    preheader: `${copy.label} · ${copy.expiry}`,
    color: c.ink,
    body: [
      brandEmailSection(codeBox, "0 28px"),
      brandEmailSection(copy.instruction, "18px 28px 12px"),
      invitation ? brandEmailButton(invitation, copy.button) : "",
      brandEmailSection(`<strong style="color:${c.ink}">${copy.security}</strong>`, "4px 28px 4px"),
      brandEmailNote(`${copy.ignore}<br>${copy.footer}`),
    ].join("\n"),
  });
  const text = [copy.subject, copy.intro, copy.label + ": " + code, copy.expiry, copy.instruction, copy.security, invitation, copy.ignore].filter(Boolean).join("\n\n");
  return { subject: copy.subject, html, text };
}
