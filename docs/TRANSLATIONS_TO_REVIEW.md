# Translations to review

These texts were **not** written by a translator. Before go-live a native speaker should check them.

- **ar, tr, en** — the 19 strings below were copied verbatim from the approved design repo (`../HurremSultan-design/i18n/messages`) by `scripts/apply-design-messages.ts`. They are design copy and do not need review.
- **fr, de, es, id, pt** — the same 19 design strings, plus every string that was still in English (an untranslated fallback in the old bundles), were machine-translated for this release. They are listed per language below with the English source.
- Quran translations (`quran.*.t`) were not touched.

Generated 2026-12-03. To regenerate the gap list: compare `i18n/messages/<locale>.json` with `en.json` for values identical to English.

## Design strings applied to ar / tr / en

| App key | Design key | ar | tr | en |
|---|---|---|---|---|
| `homepage.orgDescription` | `footer.about` | رحمة للإنسانية. عمل إنساني مستدام بروح الوقف. | İnsanlığa rahmet. Vakıf ruhuyla kalıcı insani çalışma. | Mercy for humanity. Lasting humanitarian work in the spirit of waqf. |
| `navigation.about` | `nav.about` | من نحن | Hakkımızda | About |
| `navigation.projects` | `nav.projects` | مشاريعنا | Projeler | Projects |
| `navigation.zakat` | `nav.zakat` | الزكاة | Zekât | Zakat |
| `navigation.waqf` | `nav.waqf` | الأوقاف | Vakıf | Waqf |
| `navigation.news` | `nav.news` | أنشطتنا | Faaliyetler | Activities |
| `navigation.account` | `nav.account` | حسابي | Hesabım | My account |
| `navigation.cart` | `nav.cart` | السلة | Sepet | Cart |
| `navigation.menu` | `nav.menu` | القائمة | Menü | Menu |
| `navigation.contact` | `footer.contact` | تواصل معنا | Bize ulaşın | Contact us |
| `navigation.bankAccounts` | `footer.banks` | حساباتنا البنكية | Banka hesapları | Bank accounts |
| `navigation.privacy` | `footer.privacy` | سياسة الخصوصية | Gizlilik politikası | Privacy policy |
| `navigation.groupFoundation` | `footer.colFoundation` | الوقف | Vakıf | Foundation |
| `navigation.groupDonate` | `footer.colGiving` | العطاء | Bağış | Giving |
| `common.donateNow` | `common.donateNow` | تبرّع الآن | Bağış yap | Donate now |
| `common.addToCart` | `common.addToCart` | أضف للسلة | Sepete ekle | Add to cart |
| `common.oneTime` | `common.once` | مرة واحدة | Tek sefer | One-time |
| `common.raised` | `common.raised` | تم جمعها | toplandı | raised |
| `projects.allProjects` | `common.allProjects` | كل المشاريع | Tüm projeler | All projects |

## Neutral wording that replaced old Al-Aqsa copy (all 8 languages)

Written for this base, not by a translator. `ar`, `tr` and `en` were written directly; `fr`, `de`, `es`, `id`, `pt` are machine translations and need a native check.

| Key | English |
|---|---|
| `certificates.duaText` | May God bless what you have given and count it among your good deeds. |
| `giftPage.showSeal` | Foundation gold seal |
| `system.successShareText` | I just gave through Hürrem Sultan Foundation. Share the reward with me. |
| `certificates.thanksBody` | Thanks-certificate body: the Al-Quds / Al-Aqsa ribat clause replaced with "in support of our documented and monitored charitable projects" and "the register of our supporters". |
| `certificates.waqfLegalText` | Waqf legal text: the endowment now serves "the charitable projects the foundation designates" instead of Al-Quds and Al-Aqsa Mosque. |

Also fixed in `de` only: `blog.byTeam`, `legal.termsUsageP` and `legal.a11yCommitP` still carried a half-replaced organisation name ("…-Stiftung-al-Aqsa-Vereinigung").

## Notes that apply to every language

- `homepage.orgDescription`, `navigation.groupFoundation`, `navigation.news`: replaced the old wording with a translation of the new design text ("Mercy for humanity…", "Foundation", "Activities").
- `DonationFailed.*`: the English source has double spaces where a dash was stripped; translators used normal punctuation instead. Fix the English too.
- `ramadan.successBody` / `ramadan.cardHint` say nothing is charged, while `ramadan.dollarNotice` / `ramadan.consent` describe a $1 charge. The English source contradicts itself; confirm the real flow before approving any language.
- Prayer names, Qur'an references, greetings (Barakallahu lakuma, Eid Mubarak, Ramadan Kareem), "Qurbani", "Awqaf" and "Ibadan Lana" were left transliterated on purpose.
- `common.bookletIsharatSummary` is a theological sentence; have a religious editor check every language.

## Summary

| Locale | Strings to review |
|---|---:|
| fr — French | 110 |
| de — German | 107 |
| es — Spanish | 507 |
| id — Indonesian | 512 |
| pt — Portuguese (Brazil) | 510 |
| tr — Turkish | 1 |

## fr — French (110)

- `common.oneTime` = « Ponctuel »; `common.raised` = « collectés » (lowercase, follows an amount).
- `ramadan.dayTitle` / `dayAria` put the day before the month (« {day} Ramadan »).

<details><summary>All 110 strings</summary>

| Key | English | French |
|---|---|---|
| `Blog.article` | Article | Article |
| `Blog.ourBlog` | Articles | Articles |
| `Campaign.image` | Image | Image |
| `Campaign.story` | Description | Description |
| `CampaignsPage.maxAmount` | Maximum ($) | Maximum ($) |
| `CampaignsPage.minAmount` | Minimum ($) | Minimum ($) |
| `CartSheet.total` | Total | Total |
| `CategoryNav.programmes` | Programmes | Programmes |
| `Concierge.waqf_title` | Waqf | Waqf |
| `Concierge.zakat_title` | Zakat | Zakat |
| `ContactUs.message` | Message | Message |
| `ContactUs.phonePlaceholder` | +90 XXX XXX XX XX | +90 XXX XXX XX XX |
| `DonationDialog.confirmation` | Confirmation | Confirmation |
| `DonationDialog.securityCodePlaceholder` | CVV | CVV |
| `DonationDialog.total` | Total | Total |
| `DonationFailed.rawCodeLabel` | Code | Code |
| `Gift.emailOpenCta` | Open your gift | Ouvrir votre cadeau |
| `Navbar.siteSearch.typeArticle` | Article | Article |
| `Profile.donations.actions` | Actions | Actions |
| `Profile.donations.date` | Date | Date |
| `Profile.donations.total` | Total | Total |
| `Profile.impact.totalGiven` | Total given | Total donné |
| `Profile.settings.notifications` | Notifications | Notifications |
| `ProjectShares.countWithUnit` | {count} {unit} | {count} {unit} |
| `SharePopup.twitter` | Twitter | Twitter |
| `SignInPage.logoAlt` | Logo | Logo |
| `achievements.programsKpi1` | Meals and parcels delivered | Repas et colis distribués |
| `achievements.programsKpi2` | Litres of water and distribution points | Litres d'eau et points de distribution |
| `achievements.programsKpi3` | Families equipped | Familles équipées |
| `achievements.programsKpi4` | Students continuing their education | Élèves poursuivant leur scolarité |
| `achievements.programsKpi5` | Homes restored and families still in place | Maisons restaurées et familles restées sur place |
| `achievements.programsKpi6` | Medical cases supported | Cas médicaux pris en charge |
| `achievements.secSocial` | Social | Social |
| `achievements.v3Where` | Gaza | Gaza |
| `blog.cta.dhulhijjah.eyebrow` | Qurbani | Qurbani |
| `blog.cta.dhulhijjah.secondary` | Zakat | Zakat |
| `cart.stepConfirm` | Confirmation | Confirmation |
| `cart.total` | Total | Total |
| `cart.totalForCurrency` | Total · {currency} | Total · {currency} |
| `cart.typeWaqf` | Waqf | Waqf |
| `cart.typeZakat` | Zakat | Zakat |
| `certificates.dateLabel` | Date | Date |
| `certificates.rcpColType` | Type | Type |
| `common.addToCart` | Add to cart | Ajouter au panier |
| `common.bookletIsharatSummary` | A reading of the Qur'anic signs concerning the Children of Israel and the qualities of those raised against them, in a plain, foundational style. | Une lecture des signes coraniques concernant les Enfants d'Israël et les qualités de ceux qui seront suscités contre eux, dans un style simple et fondamental. |
| `common.bookletLanguageArabic` | In Arabic | En arabe |
| `common.contactLabel` | Contact | Contact |
| `common.donateNow` | Donate now | Faire un don |
| `common.oneTime` | One-time | Ponctuel |
| `common.palestine` | Palestine | Palestine |
| `common.qurbani` | Qurbani | Qurbani |
| `common.raised` | raised | collectés |
| `common.total` | Total | Total |
| `common.zakatDue` | Zakat Due | Zakat due |
| `email.success.row4Label` | Date | Date |
| `email.waqf.eyebrow` | Waqf | Waqf |
| `email.zakat.eyebrow` | Zakat | Zakat |
| `email.zakat.row2Label` | Date | Date |
| `giftPage.date` | Date | Date |
| `giftPage.fonts.naskh` | Naskh | Naskh |
| `giftPage.fonts.ruqaa` | Ruqaa | Ruqaa |
| `giftPage.layouts.minimal` | Simple | Simple |
| `giftPage.occasions.ramadan.label` | Ramadan | Ramadan |
| `giftPage.occasions.wedding.head` | Barakallahu lakuma | Barakallahu lakuma |
| `giftPage.review.intention` | Intention | Intention |
| `giftPage.signature` | Signature | Signature |
| `giftPage.steps.intention` | Intention | Intention |
| `giftPage.tabs.design` | Design | Design |
| `giftPage.themes.arabesque` | Arabesque | Arabesque |
| `giftPage.themes.floral` | Floral | Floral |
| `homepage.bus` | Bus | Bus |
| `homepage.orgDescription` | Mercy for humanity. Lasting humanitarian work in the spirit of waqf. | Miséricorde pour l'humanité. Une action humanitaire durable, dans l'esprit du waqf. |
| `homepage.progIbadan` | Ibadan Lana | Ibadan Lana |
| `homepage.regionAqsa` | Al-Aqsa | Al-Aqsa |
| `homepage.regionGaza` | Gaza | Gaza |
| `homepage.regionQuds` | Al-Quds | Al-Quds |
| `homepage.storyGaza` | Gaza | Gaza |
| `legal.privContactH` | 6. Contact | 6. Contact |
| `legal.privCookiesH` | 3. Cookies | 3. Cookies |
| `navigation.about` | About | À propos |
| `navigation.account` | My account | Mon compte |
| `navigation.bankAccounts` | Bank accounts | Comptes bancaires |
| `navigation.cart` | Cart | Panier |
| `navigation.contact` | Contact us | Nous contacter |
| `navigation.cookies` | Cookies | Cookies |
| `navigation.groupDonate` | Giving | Donner |
| `navigation.groupFoundation` | Foundation | La Fondation |
| `navigation.menu` | Menu | Menu |
| `navigation.news` | Activities | Activités |
| `navigation.privacy` | Privacy policy | Politique de confidentialité |
| `navigation.projects` | Projects | Projets |
| `navigation.waqf` | Waqf | Waqf |
| `navigation.zakat` | Zakat | Zakat |
| `partner.trackOrgTitle` | Organisations | Organisations |
| `projects.allProjects` | All projects | Tous les projets |
| `projects.catQurbani` | Qurbani | Qurbani |
| `projects.catRamadan` | Ramadan | Ramadan |
| `projects.catalogueNavigation.gaza` | Gaza | Gaza |
| `projects.catalogueNavigation.ibadan` | Ibadan Lana | Ibadan Lana |
| `projects.statusUrgent` | Urgent | Urgent |
| `ramadan.dayAria` | Ramadan {day}, {date}, {amount} | {day} Ramadan, {date}, {amount} |
| `ramadan.dayTitle` | Ramadan {day} | {day} Ramadan |
| `ramadan.homeBadgeNow` | Ramadan {year} | Ramadan {year} |
| `ramadan.intentTitle` | Intention | Intention |
| `recurring.prayerAsr` | Asr | Asr |
| `recurring.prayerDhuhr` | Dhuhr | Dhuhr |
| `recurring.prayerFajr` | Fajr | Fajr |
| `recurring.prayerIsha` | Isha | Isha |
| `recurring.prayerMaghrib` | Maghrib | Maghrib |
| `system.successDate` | Date | Date |

</details>

## de — German (107)

- Uses „Sie“ throughout the new strings; older German strings in the bundle may still use „du“ — align the register.
- `achievements.programsKpi5` is a loose rendering.
- `ramadan.dayTitle` / `dayAria` reordered to „{day}. Ramadan“.

<details><summary>All 107 strings</summary>

| Key | English | German |
|---|---|---|
| `CampaignsPage.details` | Details | Details |
| `CampaignsPage.filter` | Filter | Filtern |
| `CampaignsPage.maxAmount` | Maximum ($) | Maximum ($) |
| `CampaignsPage.minAmount` | Minimum ($) | Minimum ($) |
| `Concierge.cmd_field_name` | Name | Name |
| `Concierge.cmd_field_status` | Status | Status |
| `Concierge.giftPhone` | WhatsApp (optional) | WhatsApp (optional) |
| `Concierge.waqf_title` | Waqf | Waqf |
| `Concierge.why_region` | In {region} | In {region} |
| `Concierge.zakat_title` | Zakat | Zakat |
| `ContactUs.phonePlaceholder` | +90 XXX XXX XX XX | +90 XXX XXX XX XX |
| `DonationDialog.securityCodePlaceholder` | CVV | CVV |
| `DonationFailed.rawCodeLabel` | Code | Code |
| `Gift.emailOpenCta` | Open your gift | Ihr Geschenk öffnen |
| `Navbar.dashboard` | Dashboard | Dashboard |
| `Profile.account.name` | Name | Name |
| `Profile.donations.referenceShort` | Ref. | Ref. |
| `Profile.donations.status` | Status | Status |
| `Profile.impact.totalGiven` | Total given | Gesamt gespendet |
| `ProjectShares.countWithUnit` | {count} {unit} | {count} {unit} |
| `SharePopup.twitter` | Twitter | Twitter |
| `SignInPage.logoAlt` | Logo | Logo |
| `achievements.programsKpi1` | Meals and parcels delivered | Ausgegebene Mahlzeiten und Pakete |
| `achievements.programsKpi2` | Litres of water and distribution points | Liter Wasser und Verteilstellen |
| `achievements.programsKpi3` | Families equipped | Ausgestattete Familien |
| `achievements.programsKpi4` | Students continuing their education | Schüler, die ihre Ausbildung fortsetzen |
| `achievements.programsKpi5` | Homes restored and families still in place | Instand gesetzte Häuser und gebliebene Familien |
| `achievements.programsKpi6` | Medical cases supported | Unterstützte medizinische Fälle |
| `achievements.secWaqf` | Awqaf | Awqaf |
| `achievements.v1Who` | Umm Muhammad | Umm Muhammad |
| `achievements.v2Who` | Abu Ahmad | Abu Ahmad |
| `achievements.v3Where` | Gaza | Gaza |
| `achievements.v4Where` | Al-Quds · Silwan | Al-Quds · Silwan |
| `achievements.v4Who` | Abu Laith | Abu Laith |
| `blog.cta.dhulhijjah.eyebrow` | Qurbani | Qurbani |
| `blog.cta.dhulhijjah.secondary` | Zakat | Zakat |
| `cart.bank` | Bank | Bank |
| `cart.bankTransferShort` | Bank | Bank |
| `cart.typeWaqf` | Waqf | Waqf |
| `cart.typeZakat` | Zakat | Zakat |
| `common.addToCart` | Add to cart | In den Warenkorb |
| `common.bookletIsharatSummary` | A reading of the Qur'anic signs concerning the Children of Israel and the qualities of those raised against them, in a plain, foundational style. | Eine Betrachtung der koranischen Hinweise zu den Kindern Israels und den Eigenschaften derer, die gegen sie erweckt werden – in einfacher, grundlegender Darstellung. |
| `common.bookletLanguageArabic` | In Arabic | Auf Arabisch |
| `common.donateNow` | Donate now | Jetzt spenden |
| `common.name` | Name | Name |
| `common.oneTime` | One-time | Einmalig |
| `common.qurbani` | Qurbani | Qurbani |
| `common.raised` | raised | gesammelt |
| `common.regionSudan` | Sudan | Sudan |
| `common.videoTitle` | Video | Video |
| `contact.nameLabel` | Name | Name |
| `email.waqf.eyebrow` | Waqf | Waqf |
| `email.zakat.eyebrow` | Zakat | Zakat |
| `giftPage.fonts.modern` | Modern | Modern |
| `giftPage.fonts.naskh` | Naskh | Naskh |
| `giftPage.fonts.ruqaa` | Ruqaa | Ruqaa |
| `giftPage.layout` | Layout | Layout |
| `giftPage.namePlaceholder` | Name | Name |
| `giftPage.occasions.eid.head` | Eid Mubarak | Eid Mubarak |
| `giftPage.occasions.eid.label` | Eid | Eid |
| `giftPage.occasions.ramadan.head` | Ramadan Kareem | Ramadan Kareem |
| `giftPage.occasions.ramadan.label` | Ramadan | Ramadan |
| `giftPage.occasions.wedding.head` | Barakallahu lakuma | Barakallahu lakuma |
| `giftPage.tabs.design` | Design | Design |
| `giftPage.tabs.text` | Text | Text |
| `homepage.bus` | Bus | Bus |
| `homepage.heroTitleAccent` | Al-Quds | Al-Quds |
| `homepage.kindSeminar` | Seminar | Seminar |
| `homepage.orgDescription` | Mercy for humanity. Lasting humanitarian work in the spirit of waqf. | Barmherzigkeit für die Menschheit. Nachhaltige humanitäre Arbeit im Geiste des Waqf. |
| `homepage.progIbadan` | Ibadan Lana | Ibadan Lana |
| `homepage.regionAqsa` | Al-Aqsa | Al-Aqsa |
| `homepage.regionGaza` | Gaza | Gaza |
| `homepage.regionQuds` | Al-Quds | Al-Quds |
| `homepage.storyGaza` | Gaza | Gaza |
| `homepage.verseCitation` | Al-Isrā 1 | Al-Isrā 1 |
| `legal.privCookiesH` | 3. Cookies | 3. Cookies |
| `navigation.about` | About | Über uns |
| `navigation.account` | My account | Mein Konto |
| `navigation.bankAccounts` | Bank accounts | Bankkonten |
| `navigation.cart` | Cart | Warenkorb |
| `navigation.contact` | Contact us | Kontakt |
| `navigation.cookies` | Cookies | Cookies |
| `navigation.dashboard` | Dashboard | Dashboard |
| `navigation.groupDonate` | Giving | Spenden |
| `navigation.groupFoundation` | Foundation | Stiftung |
| `navigation.ibadanProject` | ‘Ibādan Lanā | ‘Ibādan Lanā |
| `navigation.menu` | Menu | Menü |
| `navigation.news` | Activities | Aktivitäten |
| `navigation.privacy` | Privacy policy | Datenschutzerklärung |
| `navigation.projects` | Projects | Projekte |
| `navigation.waqf` | Waqf | Waqf |
| `navigation.zakat` | Zakat | Zakat |
| `projects.allProjects` | All projects | Alle Projekte |
| `projects.catQurbani` | Qurbani | Qurbani |
| `projects.catRamadan` | Ramadan | Ramadan |
| `projects.catalogueNavigation.gaza` | Gaza | Gaza |
| `projects.catalogueNavigation.ibadan` | Ibadan Lana | Ibadan Lana |
| `projects.catalogueNavigation.jerusalem` | Jerusalem | Jerusalem |
| `ramadan.dayAria` | Ramadan {day}, {date}, {amount} | {day}. Ramadan, {date}, {amount} |
| `ramadan.dayTitle` | Ramadan {day} | {day}. Ramadan |
| `ramadan.homeBadgeNow` | Ramadan {year} | Ramadan {year} |
| `recurring.prayerAsr` | Asr | Asr |
| `recurring.prayerDhuhr` | Dhuhr | Dhuhr |
| `recurring.prayerMaghrib` | Maghrib | Maghrib |
| `transferReceipt.bank` | Bank | Bank |
| `zakat.nisabModeGold` | Gold | Gold |

</details>

## es — Spanish (507)

- Gift greeting messages (`giftPage.occasions.*.msg*`) use informal tú/vosotros on purpose; the rest of the UI uses usted.
- "share" (`giftPage.waqfShare`, `perShare`) = «participación»; alternatives: cuota, acción.
- `giftPage.metaTitle` / `title`: "Gift a charity" → «Regale una sadaqa».
- Strings that say "association" in English (`common.bookletTagFoundation`, `volunteer.track5*`) still say «Asociación»; decide whether to change to «Fundación».

<details><summary>All 507 strings</summary>

| Key | English | Spanish |
|---|---|---|
| `CardGive.hadithSource` | Hadith · Bukhari & Muslim | Hadiz · Bujari y Muslim |
| `CartSheet.subtotal` | Subtotal | Subtotal |
| `CartSheet.total` | Total | Total |
| `Concierge.waqf_title` | Waqf | Waqf |
| `Concierge.zakat_title` | Zakat | Zakat |
| `ContactUs.phonePlaceholder` | +90 XXX XXX XX XX | +90 XXX XXX XX XX |
| `DonationDialog.securityCodePlaceholder` | CVV | CVV |
| `DonationDialog.total` | Total | Total |
| `DonationFailed.errors.authenticationFailed.fix` | Make sure your phone is reachable, then retry. Have the bank's 3DS app ready before you tap retry. | Asegúrese de que su teléfono esté disponible y vuelva a intentarlo. Tenga lista la app 3DS de su banco antes de reintentar. |
| `DonationFailed.errors.authenticationFailed.reason` | Your bank's 3-D Secure verification didn't go through. This usually means the SMS/app code was wrong or timed out. | La verificación 3-D Secure de su banco no se completó. Normalmente significa que el código SMS o de la app era incorrecto o caducó. |
| `DonationFailed.errors.authenticationFailed.title` | 3-D Secure check failed | Falló la verificación 3-D Secure |
| `DonationFailed.errors.cardDeclined.fix` | Try another card, or contact your bank to find out why it was blocked. | Pruebe con otra tarjeta o contacte con su banco para saber por qué se bloqueó. |
| `DonationFailed.errors.cardDeclined.reason` | Your card issuer refused this transaction. This is the bank's call, not ours  they don't always share the exact reason. | El emisor de su tarjeta rechazó esta transacción. Es una decisión del banco, no nuestra, y no siempre indica el motivo exacto. |
| `DonationFailed.errors.cardDeclined.title` | Your bank declined the card | Su banco rechazó la tarjeta |
| `DonationFailed.errors.commonTips.tipCheckBalance` | Make sure your card has enough balance for the donation amount. | Asegúrese de que su tarjeta tenga saldo suficiente para el importe de la donación. |
| `DonationFailed.errors.commonTips.tipContactBank` | Call your bank to ask why the payment was blocked. | Llame a su banco para preguntar por qué se bloqueó el pago. |
| `DonationFailed.errors.commonTips.tipRetry` | Try the same card again  temporary errors usually clear within a few minutes. | Vuelva a intentarlo con la misma tarjeta: los errores temporales suelen resolverse en pocos minutos. |
| `DonationFailed.errors.commonTips.tipUseAnotherCard` | Try a different card or payment method. | Pruebe con otra tarjeta u otro método de pago. |
| `DonationFailed.errors.commonTips.tipUseTransfer` | Use the bank transfer option below  it always works. | Utilice la opción de transferencia bancaria indicada abajo: siempre funciona. |
| `DonationFailed.errors.currencyNotSupported.fix` | Switch the currency from the top-right of the site, or use a card that supports international payments. | Cambie la moneda desde la esquina superior derecha del sitio o use una tarjeta que admita pagos internacionales. |
| `DonationFailed.errors.currencyNotSupported.reason` | Your card can't process payments in the donation currency. | Su tarjeta no puede procesar pagos en la moneda de la donación. |
| `DonationFailed.errors.currencyNotSupported.title` | Currency not supported by your card | Su tarjeta no admite esta moneda |
| `DonationFailed.errors.doNotHonor.fix` | Call the number on the back of your card and ask them to approve this charity donation, then retry. | Llame al número que figura en el reverso de su tarjeta, pida que autoricen esta donación benéfica y vuelva a intentarlo. |
| `DonationFailed.errors.doNotHonor.reason` | Your bank refused the transaction without telling us exactly why. This is often a fraud-prevention block on cross-border donations. | Su banco rechazó la transacción sin indicarnos el motivo exacto. Suele tratarse de un bloqueo antifraude en donaciones internacionales. |
| `DonationFailed.errors.doNotHonor.title` | Generic decline by your bank | Rechazo genérico de su banco |
| `DonationFailed.errors.expiredCard.fix` | Switch to a valid card. Your bank can issue a replacement if needed. | Utilice una tarjeta válida. Su banco puede emitirle una nueva si es necesario. |
| `DonationFailed.errors.expiredCard.reason` | The card you used is past its expiry date. Banks won't process payments on expired cards. | La tarjeta que utilizó ha superado su fecha de caducidad. Los bancos no procesan pagos con tarjetas caducadas. |
| `DonationFailed.errors.expiredCard.title` | The card has expired | La tarjeta ha caducado |
| `DonationFailed.errors.fraudSuspected.fix` | Call the number on the back of your card, confirm it's really you, and ask them to whitelist this merchant. | Llame al número que figura en el reverso de su tarjeta, confirme que es usted y pida que autoricen a este comercio. |
| `DonationFailed.errors.fraudSuspected.reason` | Your bank's fraud system flagged the donation. Charity donations from a new merchant can trigger this  it's a false positive most of the time. | El sistema antifraude de su banco marcó la donación. Las donaciones benéficas a un comercio nuevo pueden provocarlo; la mayoría de las veces es un falso positivo. |
| `DonationFailed.errors.fraudSuspected.title` | Blocked as suspected fraud | Bloqueado por sospecha de fraude |
| `DonationFailed.errors.generic.fix` | Try again, switch to a different card, or use the bank transfer option below. | Vuelva a intentarlo, use otra tarjeta o elija la opción de transferencia bancaria indicada abajo. |
| `DonationFailed.errors.generic.reason` | Something stopped the payment from completing. We weren't given a specific reason. | Algo impidió que el pago se completara. No recibimos un motivo concreto. |
| `DonationFailed.errors.generic.title` | Payment didn't go through | El pago no se completó |
| `DonationFailed.errors.incorrectNumber.fix` | Re-enter the 16-digit card number carefully and try again. | Vuelva a introducir con cuidado el número de tarjeta de 16 dígitos e inténtelo de nuevo. |
| `DonationFailed.errors.incorrectNumber.reason` | The card number we sent didn't match a valid card at your bank. | El número de tarjeta enviado no corresponde a una tarjeta válida de su banco. |
| `DonationFailed.errors.incorrectNumber.title` | The card number looks wrong | El número de tarjeta parece incorrecto |
| `DonationFailed.errors.insufficientFunds.fix` | Top up your card, lower the donation amount, or try a different card. | Recargue su tarjeta, reduzca el importe de la donación o pruebe con otra tarjeta. |
| `DonationFailed.errors.insufficientFunds.reason` | Your bank reported that the card doesn't have enough balance to complete this donation. | Su banco informó de que la tarjeta no tiene saldo suficiente para completar esta donación. |
| `DonationFailed.errors.insufficientFunds.title` | Insufficient funds | Fondos insuficientes |
| `DonationFailed.errors.invalidCvc.fix` | Double-check the security code on the back of your card and try again. | Compruebe el código de seguridad en el reverso de su tarjeta e inténtelo de nuevo. |
| `DonationFailed.errors.invalidCvc.reason` | The 3- or 4-digit CVV/CVC didn't match what your bank has on file. | El CVV/CVC de 3 o 4 dígitos no coincide con el que tiene registrado su banco. |
| `DonationFailed.errors.invalidCvc.title` | The security code (CVV) was wrong | El código de seguridad (CVV) es incorrecto |
| `DonationFailed.errors.issuerUnavailable.fix` | Wait a few minutes and try again, or use a different card from another bank. | Espere unos minutos y vuelva a intentarlo, o use una tarjeta de otro banco. |
| `DonationFailed.errors.issuerUnavailable.reason` | Your card issuer's payment system is temporarily down or unreachable. | El sistema de pagos del emisor de su tarjeta está caído o inaccesible temporalmente. |
| `DonationFailed.errors.issuerUnavailable.title` | Your bank's system is unavailable | El sistema de su banco no está disponible |
| `DonationFailed.errors.limitExceeded.fix` | Lower the donation amount, wait until tomorrow, or try a different card. | Reduzca el importe de la donación, espere hasta mañana o pruebe con otra tarjeta. |
| `DonationFailed.errors.limitExceeded.reason` | Your card's daily spend limit or transaction count for the month has been exceeded. | Se ha superado el límite de gasto diario de su tarjeta o el número de transacciones del mes. |
| `DonationFailed.errors.limitExceeded.title` | Daily or monthly limit reached | Límite diario o mensual alcanzado |
| `DonationFailed.errors.lostOrStolen.fix` | Contact your bank for a replacement, then try a different card here. | Contacte con su banco para obtener una nueva y, mientras tanto, pruebe aquí con otra tarjeta. |
| `DonationFailed.errors.lostOrStolen.reason` | Your bank flagged this card as lost or stolen and won't allow new payments on it. | Su banco ha marcado esta tarjeta como perdida o robada y no permite nuevos pagos con ella. |
| `DonationFailed.errors.lostOrStolen.title` | Card reported lost or stolen | Tarjeta declarada perdida o robada |
| `DonationFailed.errors.networkError.fix` | Check your internet connection, then retry. The exact same card will most likely succeed. | Compruebe su conexión a internet y vuelva a intentarlo. Lo más probable es que la misma tarjeta funcione. |
| `DonationFailed.errors.networkError.reason` | We couldn't reach the bank to process the payment. This is almost always a transient network issue. | No pudimos conectar con el banco para procesar el pago. Casi siempre se trata de un problema de red pasajero. |
| `DonationFailed.errors.networkError.title` | Connection problem | Problema de conexión |
| `DonationFailed.errors.processingError.fix` | Wait a minute and retry. Most processing errors clear by themselves. | Espere un minuto y vuelva a intentarlo. La mayoría de los errores de procesamiento se resuelven solos. |
| `DonationFailed.errors.processingError.reason` | The payment didn't go through, but it's not a problem with your card  something on the bank's side glitched. | El pago no se completó, pero no es un problema de su tarjeta: hubo un fallo en el lado del banco. |
| `DonationFailed.errors.processingError.title` | Temporary processing error | Error temporal de procesamiento |
| `DonationFailed.howToFixTitle` | How to fix it | Cómo solucionarlo |
| `DonationFailed.loading` | Looking up your donation… | Buscando su donación… |
| `DonationFailed.noDonation.cta` | Browse projects | Ver proyectos |
| `DonationFailed.noDonation.description` | We couldn't find the failed donation. You can start a new donation from any of our projects. | No encontramos la donación fallida. Puede iniciar una nueva donación desde cualquiera de nuestros proyectos. |
| `DonationFailed.noDonation.title` | Pick a project to support | Elija un proyecto para apoyar |
| `DonationFailed.rawCodeLabel` | Code | Código |
| `DonationFailed.rawMessageToggle` | Technical details from the bank | Detalles técnicos del banco |
| `DonationFailed.reassurance` | You haven't been charged for the attempt. Let's get this fixed. | No se le ha cobrado nada por este intento. Vamos a solucionarlo. |
| `DonationFailed.retry.amountLabel` | Amount | Importe |
| `DonationFailed.retry.cta` | Retry donation now | Reintentar donación ahora |
| `DonationFailed.retry.ctaMonthly` | Continue to monthly checkout | Continuar al pago mensual |
| `DonationFailed.retry.description` | One tap retries the exact same donation through our secure checkout  no need to re-enter the details. | Con un toque se reintenta exactamente la misma donación a través de nuestro pago seguro, sin volver a introducir los datos. |
| `DonationFailed.retry.failed` | We couldn't restart your donation. Please try again or use the bank transfer below. | No pudimos reiniciar su donación. Inténtelo de nuevo o utilice la transferencia bancaria indicada abajo. |
| `DonationFailed.retry.monthly` | Monthly | Mensual |
| `DonationFailed.retry.moreItems` | +{count} more project(s) | +{count} proyecto(s) más |
| `DonationFailed.retry.oneTime` | One-time | Única vez |
| `DonationFailed.retry.payforHint` | Please re-enter your card on the campaign page to complete the donation. | Vuelva a introducir su tarjeta en la página de la campaña para completar la donación. |
| `DonationFailed.retry.perMonth` | / month | / mes |
| `DonationFailed.retry.securedBy` | Secure checkout powered by Stripe. | Pago seguro con tecnología de Stripe. |
| `DonationFailed.retry.title` | Try this donation again | Intente esta donación de nuevo |
| `DonationFailed.severityHard` | Bank declined | Rechazado por el banco |
| `DonationFailed.severitySoft` | Card issue | Problema con la tarjeta |
| `Gift.emailOpenCta` | Open your gift | Abra su regalo |
| `Profile.account.addressTitle` | Address | Dirección |
| `Profile.account.namePlaceholder` | Your name | Su nombre |
| `Profile.avatar.change` | Change photo | Cambiar foto |
| `Profile.avatar.failed` | Could not update your photo | No se pudo actualizar su foto |
| `Profile.avatar.notImage` | Please pick an image file | Elija un archivo de imagen |
| `Profile.avatar.remove` | Remove photo | Eliminar foto |
| `Profile.avatar.removed` | Profile photo removed | Foto de perfil eliminada |
| `Profile.avatar.tooLarge` | Image must be smaller than 2 MB | La imagen debe pesar menos de 2 MB |
| `Profile.avatar.updated` | Profile photo updated | Foto de perfil actualizada |
| `Profile.countryPicker.noResults` | No countries match your search | Ningún país coincide con su búsqueda |
| `Profile.countryPicker.none` | Not specified | Sin especificar |
| `Profile.countryPicker.search` | Search countries… | Buscar países… |
| `Profile.countryPicker.title` | Choose your country | Elija su país |
| `Profile.donations.referenceShort` | Ref. | Ref. |
| `Profile.donations.total` | Total | Total |
| `Profile.impact.acrossDonations` | across {count} donation(s) | en {count} donación(es) |
| `Profile.impact.acrossSubs` | across {count} subscription(s) | en {count} suscripción(es) |
| `Profile.impact.badgesEarned` | {count} badge(s) earned | {count} insignia(s) obtenida(s) |
| `Profile.impact.badgesHint` | View your badges on the homepage donor board | Vea sus insignias en el tablero de donantes de la página de inicio |
| `Profile.impact.distinctCampaigns` | Distinct projects you've supported | Proyectos distintos que ha apoyado |
| `Profile.impact.lastDonation` | Last donation | Última donación |
| `Profile.impact.monthlyMrr` | Monthly giving | Donación mensual |
| `Profile.impact.monthsStreak` | {count} month(s) in a row | {count} mes(es) seguido(s) |
| `Profile.impact.noStreak` | Start a streak | Inicie una racha |
| `Profile.impact.streak` | Streak | Racha |
| `Profile.impact.supportedCampaigns` | Supported projects | Proyectos apoyados |
| `Profile.impact.totalGiven` | Total given | Total donado |
| `Profile.nav.settingsDesc` | Security, password and notification preferences | Seguridad, contraseña y preferencias de notificaciones |
| `Profile.password.cancel` | Cancel | Cancelar |
| `Profile.password.change` | Change password | Cambiar contraseña |
| `Profile.password.confirmLabel` | Confirm new password | Confirmar nueva contraseña |
| `Profile.password.currentLabel` | Current password | Contraseña actual |
| `Profile.password.descSet` | Your account is protected with a password. You can change it any time. | Su cuenta está protegida con contraseña. Puede cambiarla en cualquier momento. |
| `Profile.password.descUnset` | You signed in with a social provider. Set a password to also sign in with email. | Inició sesión con una red social. Establezca una contraseña para poder iniciar sesión también con su correo electrónico. |
| `Profile.password.errorMinLength` | Password must be at least 8 characters | La contraseña debe tener al menos 8 caracteres |
| `Profile.password.errorMismatch` | New passwords do not match | Las nuevas contraseñas no coinciden |
| `Profile.password.failed` | Could not update your password | No se pudo actualizar su contraseña |
| `Profile.password.hide` | Hide password | Ocultar contraseña |
| `Profile.password.hint` | At least 8 characters. Mix letters, numbers and a symbol for a strong password. | Al menos 8 caracteres. Combine letras, números y un símbolo para una contraseña segura. |
| `Profile.password.label` | Password | Contraseña |
| `Profile.password.newLabel` | New password | Nueva contraseña |
| `Profile.password.save` | Save password | Guardar contraseña |
| `Profile.password.set` | Set a password | Establecer contraseña |
| `Profile.password.show` | Show password | Mostrar contraseña |
| `Profile.password.strengthStrong` | Strong | Fuerte |
| `Profile.password.strengthWeak` | Weak | Débil |
| `Profile.password.success` | Password updated | Contraseña actualizada |
| `Profile.settings.securityTitle` | Security & password | Seguridad y contraseña |
| `Profile.support.bodyHint` | {remaining} characters remaining | Quedan {remaining} caracteres |
| `Profile.support.bodyLabel` | Your message | Su mensaje |
| `Profile.support.bodyPlaceholder` | Tell us what's going on… | Cuéntenos qué ocurre… |
| `Profile.support.errorMin` | Message must be at least 3 characters | El mensaje debe tener al menos 3 caracteres |
| `Profile.support.failed` | Could not send your message | No se pudo enviar su mensaje |
| `Profile.support.historyEmpty` | You haven't sent any support messages yet. | Aún no ha enviado ningún mensaje de asistencia. |
| `Profile.support.historySubtitle` | The last 50 messages you've sent through this form. | Los últimos 50 mensajes que ha enviado mediante este formulario. |
| `Profile.support.historyTitle` | Your previous requests | Sus solicitudes anteriores |
| `Profile.support.newSubtitle` | Our team will get back to you by email. | Nuestro equipo le responderá por correo electrónico. |
| `Profile.support.newTitle` | Open a support request | Abrir una solicitud de asistencia |
| `Profile.support.sent` | Your message was sent | Su mensaje se ha enviado |
| `Profile.support.subjectLabel` | Topic | Tema |
| `Profile.support.subjects.CAMPAIGN_SUPPORT` | Project / campaign question | Consulta sobre un proyecto o campaña |
| `Profile.support.subjects.COMPLAINT` | Complaint | Queja |
| `Profile.support.subjects.DONATION_ISSUE` | Donation issue | Problema con una donación |
| `Profile.support.subjects.GENERAL` | General | General |
| `Profile.support.subjects.PARTNERSHIP` | Partnership | Colaboración |
| `Profile.support.subjects.VOLUNTEERING` | Volunteering | Voluntariado |
| `Profile.support.submit` | Send request | Enviar solicitud |
| `Profile.toast.notificationsUpdated` | Notification preferences saved | Preferencias de notificaciones guardadas |
| `ProjectShares.countWithUnit` | {count} {unit} | {count} {unit} |
| `SharePopup.twitter` | Twitter | Twitter |
| `achievements.programsKpi1` | Meals and parcels delivered | Comidas y paquetes entregados |
| `achievements.programsKpi2` | Litres of water and distribution points | Litros de agua y puntos de distribución |
| `achievements.programsKpi3` | Families equipped | Familias equipadas |
| `achievements.programsKpi4` | Students continuing their education | Estudiantes que continúan su educación |
| `achievements.programsKpi5` | Homes restored and families still in place | Viviendas restauradas y familias que permanecen en ellas |
| `achievements.programsKpi6` | Medical cases supported | Casos médicos atendidos |
| `achievements.secSocial` | Social | Social |
| `achievements.secWaqf` | Awqaf | Awqaf |
| `achievements.v1Who` | Umm Muhammad | Umm Muhammad |
| `achievements.v2Who` | Abu Ahmad | Abu Ahmad |
| `achievements.v3Where` | Gaza | Gaza |
| `achievements.v4Where` | Al-Quds · Silwan | Al-Quds · Silwan |
| `achievements.v4Who` | Abu Laith | Abu Laith |
| `blog.cta.dhulhijjah.eyebrow` | Qurbani | Qurbani |
| `blog.cta.dhulhijjah.secondary` | Zakat | Zakat |
| `cart.cardOnBankPage` | You will enter your card details securely on the bank’s own payment page after you continue. | Introducirá los datos de su tarjeta de forma segura en la página de pago del propio banco después de continuar. |
| `cart.cardUnavailable` | Card payment is temporarily unavailable. Please use bank transfer or PayPal. | El pago con tarjeta no está disponible temporalmente. Utilice la transferencia bancaria o PayPal. |
| `cart.total` | Total | Total |
| `cart.totalForCurrency` | Total · {currency} | Total · {currency} |
| `cart.typeWaqf` | Waqf | Waqf |
| `cart.typeZakat` | Zakat | Zakat |
| `common.addToCart` | Add to cart | Añadir al carrito |
| `common.bookletFormatPdf` | Booklet · PDF | Folleto · PDF |
| `common.bookletIsharatSummary` | A reading of the Qur'anic signs concerning the Children of Israel and the qualities of those raised against them, in a plain, foundational style. | Una lectura de los signos coránicos sobre los Hijos de Israel y las cualidades de quienes se alzan contra ellos, en un estilo sencillo y fundamental. |
| `common.bookletLanguageArabic` | In Arabic | En árabe |
| `common.bookletTagFoundation` | Association Publication | Publicación de la Asociación |
| `common.donateNow` | Donate now | Donar ahora |
| `common.oneTime` | One-time | Única vez |
| `common.qurbani` | Qurbani | Qurbani |
| `common.raised` | raised | recaudado |
| `common.readBooklet` | Read the Booklet | Leer el folleto |
| `common.regionGeneral` | General | General |
| `common.regionYemen` | Yemen | Yemen |
| `common.total` | Total | Total |
| `email.waqf.eyebrow` | Waqf | Waqf |
| `email.zakat.eyebrow` | Zakat | Zakat |
| `giftPage.aboutGift` | About this gift | Sobre este regalo |
| `giftPage.addRecipient` | + Gift another person with the same card | + Regalar a otra persona con la misma tarjeta |
| `giftPage.allGifts` | Gifts | Regalos |
| `giftPage.andOthers` | {name} and {n} others | {name} y {n} más |
| `giftPage.anonymous` | Gift as "A well-wisher" | Regalar como "Un benefactor" |
| `giftPage.anonymousName` | A well-wisher | Un benefactor |
| `giftPage.anonymousNote` | Your name and signature are not shown | No se mostrarán su nombre ni su firma |
| `giftPage.back` | Back | Atrás |
| `giftPage.backNote` | It reaches its purpose in full; they receive a message and a gift certificate in their name. | Llega íntegramente a su destino; el destinatario recibe un mensaje y un certificado de regalo a su nombre. |
| `giftPage.backNoteWaqf` | A waqf in their name in Jerusalem, its reward continuing for them; they receive the waqf certificate in their name. | Un waqf a su nombre en Jerusalén, cuya recompensa continúa para él; recibe el certificado de waqf a su nombre. |
| `giftPage.backNumber` | The gift number is issued once it is complete | El número del regalo se emite una vez completado |
| `giftPage.backSide` | Back | Reverso |
| `giftPage.badge` | Gifts | Regalos |
| `giftPage.badgeGift` | Gift certificate | Certificado de regalo |
| `giftPage.badgeWaqf` | Waqf certificate | Certificado de waqf |
| `giftPage.cardFrom` | From: | De: |
| `giftPage.cardTitle` | Design the card | Diseñe la tarjeta |
| `giftPage.cardWishes` | With sincere prayers | Con sinceras súplicas |
| `giftPage.channelsLabel` | Delivery methods | Métodos de entrega |
| `giftPage.chooseChannels` | Choose one way or both | Elija una vía o ambas |
| `giftPage.color` | Colour | Color |
| `giftPage.colorN` | Colour {n} | Color {n} |
| `giftPage.date` | Date | Fecha |
| `giftPage.emailNote` | With the card and the certificate | Con la tarjeta y el certificado |
| `giftPage.errors.amount` | Choose the gift's value | Elija el valor del regalo |
| `giftPage.errors.channel` | Choose WhatsApp, email or both | Elija WhatsApp, correo electrónico o ambos |
| `giftPage.errors.date` | Choose a time at least 5 minutes from now and within a year | Elija una hora al menos 5 minutos posterior a la actual y dentro del próximo año |
| `giftPage.errors.email` | {name}'s email address is not valid | La dirección de correo electrónico de {name} no es válida |
| `giftPage.errors.generic` | The gift could not be added to the basket. Check the details and try again. | No se pudo añadir el regalo al carrito. Revise los datos e inténtelo de nuevo. |
| `giftPage.errors.gift` | Choose the gift | Elija el regalo |
| `giftPage.errors.name` | Write the recipient's name | Escriba el nombre del destinatario |
| `giftPage.errors.phone` | {name}'s WhatsApp number is not valid; include the country code | El número de WhatsApp de {name} no es válido; incluya el prefijo de país |
| `giftPage.font` | Font | Fuente |
| `giftPage.fonts.modern` | Modern | Moderna |
| `giftPage.fonts.naskh` | Naskh | Naskh |
| `giftPage.fonts.ruqaa` | Ruqaa | Ruqaa |
| `giftPage.front` | Front | Anverso |
| `giftPage.giftTitle` | Choose the gift | Elija el regalo |
| `giftPage.giftValue` | Gift value | Valor del regalo |
| `giftPage.headlineOwn` | My own headline | Mi propio título |
| `giftPage.headlinePlaceholder` | e.g. To my dear mother | p. ej., A mi querida madre |
| `giftPage.headlineTitle` | Headline | Título |
| `giftPage.heroSub` | For a joy, a prayer for recovery, or an ongoing charity for a loved one who passed: choose the intention and value, we suggest the right gift, then you design its card and it reaches them with a message and a certificate in their name. | Por una alegría, por una súplica de curación o como sadaqa continua por un ser querido fallecido: elija la intención y el valor, le sugerimos el regalo adecuado y, después, usted diseña su tarjeta, que le llegará con un mensaje y un certificado a su nombre. |
| `giftPage.heroTitle` | A donation in their name, and a card that lasts | Una donación en su nombre y una tarjeta que perdura |
| `giftPage.intentionSub` | Choose your intention and the gift's value; we then suggest the right gift. | Elija su intención y el valor del regalo; después le sugerimos el regalo adecuado. |
| `giftPage.intentionTitle` | What is your intention? | ¿Cuál es su intención? |
| `giftPage.layout` | Layout | Disposición |
| `giftPage.layouts.center` | Centred | Centrada |
| `giftPage.layouts.classic` | Classic | Clásica |
| `giftPage.layouts.minimal` | Simple | Sencilla |
| `giftPage.memoryKicker` | To Allah we belong and to Him we return | A Allah pertenecemos y a Él volveremos |
| `giftPage.metaDescription` | A donation in the name of someone you love, with the intention you choose and a designed card sent by WhatsApp or email, with a certificate in their name. | Una donación en nombre de un ser querido, con la intención que usted elija y una tarjeta diseñada enviada por WhatsApp o correo electrónico, con un certificado a su nombre. |
| `giftPage.metaTitle` | Gift a charity to someone you love | Regale una sadaqa a un ser querido |
| `giftPage.namePlaceholder` | Name | Nombre |
| `giftPage.next` | Next | Siguiente |
| `giftPage.notConfigured` | The page's gifts are not set yet. Add them in the dashboard → Gift page settings. | Aún no se han configurado los regalos de la página. Añádalos en el panel → Ajustes de la página de regalos. |
| `giftPage.occasions.baby.head` | Congratulations on the baby | Enhorabuena por el bebé |
| `giftPage.occasions.baby.label` | New baby | Nuevo bebé |
| `giftPage.occasions.baby.msg1` | May you be blessed in the gift you were given, thank the Giver, and see the child grow in goodness. | Que seas bendecido en el regalo que se te ha concedido, que agradezcas al Dador y que veas al niño crecer en el bien. |
| `giftPage.occasions.baby.msg2` | May Allah make the child the joy of your eyes and raise them well. | Que Allah haga del niño la alegría de tus ojos y lo eduque bien. |
| `giftPage.occasions.eid.head` | Eid Mubarak | Eid Mubarak |
| `giftPage.occasions.eid.label` | Eid | Eid |
| `giftPage.occasions.eid.msg1` | Eid Mubarak! I gave a charity for you this Eid; may all your days be joyful. | ¡Eid Mubarak! He dado una sadaqa por ti en este Eid; que todos tus días sean alegres. |
| `giftPage.occasions.eid.msg2` | May Allah accept from us and from you, and bring it back with blessings. | Que Allah acepte de nosotros y de ti, y que vuelva a traerlo con bendiciones. |
| `giftPage.occasions.hajj.head` | May Allah accept it | Que Allah lo acepte |
| `giftPage.occasions.hajj.label` | Hajj & Umrah | Hajj y Umrah |
| `giftPage.occasions.hajj.msg1` | May your Hajj be accepted, your efforts rewarded and your sins forgiven. | Que tu Hajj sea aceptado, tu esfuerzo recompensado y tus pecados perdonados. |
| `giftPage.occasions.hajj.msg2` | May Allah accept your worship and bring you back safely. | Que Allah acepte tu adoración y te traiga de vuelta sano y salvo. |
| `giftPage.occasions.memory.head` | Ongoing charity | Sadaqa continua |
| `giftPage.occasions.memory.label` | For a loved one who passed | Por un ser querido fallecido |
| `giftPage.occasions.memory.msg1` | O Allah, forgive and have mercy on them, and make this charity a light for them. | Oh Allah, perdónalo y ten misericordia de él, y haz de esta sadaqa una luz para él. |
| `giftPage.occasions.memory.msg2` | O Allah, make their grave a garden of Paradise and grant them the reward of this charity. | Oh Allah, haz de su tumba un jardín del Paraíso y concédele la recompensa de esta sadaqa. |
| `giftPage.occasions.none.head` | A gift of goodness | Un regalo de bien |
| `giftPage.occasions.none.label` | With love and appreciation | Con cariño y aprecio |
| `giftPage.occasions.none.msg1` | I wanted to gift you the reward of this charity; may Allah accept it from us both. | Quise regalarte la recompensa de esta sadaqa; que Allah la acepte de ambos. |
| `giftPage.occasions.none.msg2` | Because you are dear to me, I gave a charity whose reward lasts. | Porque eres muy querido para mí, he dado una sadaqa cuya recompensa perdura. |
| `giftPage.occasions.ramadan.head` | Ramadan Kareem | Ramadán Kareem |
| `giftPage.occasions.ramadan.label` | Ramadan | Ramadán |
| `giftPage.occasions.ramadan.msg1` | I gave this charity for you this Ramadan. May Allah accept our good deeds. | He dado esta sadaqa por ti en este Ramadán. Que Allah acepte nuestras buenas obras. |
| `giftPage.occasions.ramadan.msg2` | May Allah fill your Ramadan with light and accept your fasting and prayers. | Que Allah llene tu Ramadán de luz y acepte tu ayuno y tus oraciones. |
| `giftPage.occasions.recovery.head` | Get well soon | Que te mejores pronto |
| `giftPage.occasions.recovery.label` | For recovery | Por la curación |
| `giftPage.occasions.recovery.msg1` | No harm, a purification, God willing. I gave a charity for your quick recovery. | No es nada, es una purificación, si Dios quiere. He dado una sadaqa por tu pronta recuperación. |
| `giftPage.occasions.recovery.msg2` | I ask Allah the Almighty, Lord of the Mighty Throne, to cure you. | Pido a Allah, el Todopoderoso, Señor del Trono Inmenso, que te cure. |
| `giftPage.occasions.success.head` | Congratulations | Enhorabuena |
| `giftPage.occasions.success.label` | Success | Éxito |
| `giftPage.occasions.success.msg1` | Congratulations on your success! I gave a charity in thanks to Allah, and to greater successes. | ¡Enhorabuena por tu éxito! He dado una sadaqa en agradecimiento a Allah, y por éxitos aún mayores. |
| `giftPage.occasions.success.msg2` | May Allah grant you success and make your knowledge of benefit to you and to others. | Que Allah te conceda el éxito y haga que tu conocimiento te beneficie a ti y a los demás. |
| `giftPage.occasions.wedding.head` | Barakallahu lakuma | Barakallahu lakuma |
| `giftPage.occasions.wedding.label` | Wedding | Boda |
| `giftPage.occasions.wedding.msg1` | May Allah bless you both and unite you in goodness. | Que Allah os bendiga a ambos y os una en el bien. |
| `giftPage.occasions.wedding.msg2` | May Allah fill your home with love and mercy. | Que Allah llene vuestro hogar de amor y misericordia. |
| `giftPage.openButton` | Open the gift | Abrir el regalo |
| `giftPage.openCert` | Your gift certificate | Su certificado de regalo |
| `giftPage.openCertWaqf` | Your waqf certificate | Su certificado de waqf |
| `giftPage.openGiftBack` | Give a gift too | Regale usted también |
| `giftPage.openHello` | {name}, you have a gift | {name}, tiene un regalo |
| `giftPage.openName` | A donation at the value you choose | Una donación del valor que usted elija |
| `giftPage.openNotYet` | Your gift is on its way and will reach you on time. | Su regalo está en camino y le llegará a tiempo. |
| `giftPage.openNote` | Spent where the need is greatest | Destinada a donde la necesidad es mayor |
| `giftPage.openProject` | See its impact | Vea su impacto |
| `giftPage.openShort` | A donation in their name | Una donación en su nombre |
| `giftPage.otherGifts` | Other gifts | Otros regalos |
| `giftPage.otherValue` | Other value (USD) | Otro valor (USD) |
| `giftPage.pattern` | Background pattern | Motivo de fondo |
| `giftPage.payAndSend` | Continue to payment | Continuar al pago |
| `giftPage.perMeter` | metre | metro |
| `giftPage.perShare` | share | participación |
| `giftPage.pickGift` | Choose the gift | Elija el regalo |
| `giftPage.preview` | Admin preview: the page is hidden from visitors until it is enabled in the dashboard. | Vista previa de administrador: la página está oculta a los visitantes hasta que se active en el panel. |
| `giftPage.readyMessage` | A ready message for the intention | Un mensaje listo para la intención |
| `giftPage.recipientFallback` | Recipient's name | Nombre del destinatario |
| `giftPage.recipientN` | Recipient {n} | Destinatario {n} |
| `giftPage.remove` | Remove | Quitar |
| `giftPage.review.delivery` | Delivery | Entrega |
| `giftPage.review.each` | Per person | Por persona |
| `giftPage.review.gift` | Gift | Regalo |
| `giftPage.review.intention` | Intention | Intención |
| `giftPage.sendTitle` | How and when should it arrive? | ¿Cómo y cuándo debe llegar? |
| `giftPage.showAmount` | Show the gift's value on the back of the card and in the message | Mostrar el valor del regalo en el reverso de la tarjeta y en el mensaje |
| `giftPage.sidesLabel` | Card sides | Caras de la tarjeta |
| `giftPage.signature` | Signature | Firma |
| `giftPage.signaturePlaceholder` | e.g. your son Ahmad | p. ej., tu hijo Ahmad |
| `giftPage.size` | Size | Tamaño |
| `giftPage.sizes.l` | Large | Grande |
| `giftPage.sizes.m` | Medium | Mediano |
| `giftPage.sizes.s` | Small | Pequeño |
| `giftPage.stepOf` | Step {n} of 4 · {name} | Paso {n} de 4 · {name} |
| `giftPage.steps.card` | Card | Tarjeta |
| `giftPage.steps.gift` | Gift | Regalo |
| `giftPage.steps.intention` | Intention | Intención |
| `giftPage.steps.send` | Delivery | Entrega |
| `giftPage.stepsLabel` | Gift steps | Pasos del regalo |
| `giftPage.suggestedFor` | Best for {intention} | Ideal para {intention} |
| `giftPage.tabs.design` | Design | Diseño |
| `giftPage.tabs.names` | Names | Nombres |
| `giftPage.tabs.text` | Text | Texto |
| `giftPage.tabsLabel` | Customisation | Personalización |
| `giftPage.themes.arabesque` | Arabesque | Arabesco |
| `giftPage.themes.calm` | Calm | Sereno |
| `giftPage.themes.dome` | Dome | Cúpula |
| `giftPage.themes.floral` | Floral | Floral |
| `giftPage.themes.ivory` | Ivory | Marfil |
| `giftPage.themes.night` | Crescent | Media luna |
| `giftPage.themesLabel` | Card design | Diseño de la tarjeta |
| `giftPage.time` | Time | Hora |
| `giftPage.title` | Gift a charity to someone you love | Regale una sadaqa a un ser querido |
| `giftPage.toWhom` | To whom? | ¿Para quién? |
| `giftPage.totalFor` | Total for {n} people | Total para {n} personas |
| `giftPage.valueLine` | Value: {amount} | Valor: {amount} |
| `giftPage.valueTitle` | Gift value | Valor del regalo |
| `giftPage.waqfAdjusted` | Waqf comes in shares and metres: your {value} becomes {total} ({count} {unit}), and the certificate is issued for that number. | El waqf se ofrece en participaciones y metros: su {value} se convierte en {total} ({count} {unit}), y el certificado se emite por esa cantidad. |
| `giftPage.waqfMeter` | Waqf metre | Metro de waqf |
| `giftPage.waqfMeterNote` | A full metre in an endowment in Jerusalem | Un metro completo en un waqf de Jerusalén |
| `giftPage.waqfShare` | Waqf share | Participación de waqf |
| `giftPage.waqfShareNote` | In the endowments of Jerusalem; its reward continues as long as the waqf | En los waqfs de Jerusalén; su recompensa continúa mientras dure el waqf |
| `giftPage.whatsappNote` | A message with a link to the card | Un mensaje con un enlace a la tarjeta |
| `giftPage.whatsappNumber` | WhatsApp number with country code | Número de WhatsApp con prefijo de país |
| `giftPage.whenDate` | On a date and time I choose | En la fecha y hora que yo elija |
| `giftPage.whenLabel` | Delivery time | Momento de entrega |
| `giftPage.whenNote` | In your own time ({zone}) | En su hora local ({zone}) |
| `giftPage.whenNow` | As soon as I pay | En cuanto pague |
| `giftPage.whenTitle` | When should it arrive? | ¿Cuándo debe llegar? |
| `giftPage.writeMessage` | Or write your own | O escriba el suyo |
| `homepage.heroTitleAccent` | Al-Quds | Al-Quds |
| `homepage.orgDescription` | Mercy for humanity. Lasting humanitarian work in the spirit of waqf. | Misericordia para la humanidad. Labor humanitaria duradera con el espíritu del waqf. |
| `homepage.progIbadan` | Ibadan Lana | Ibadan Lana |
| `homepage.regionAqsa` | Al-Aqsa | Al-Aqsa |
| `homepage.regionGaza` | Gaza | Gaza |
| `homepage.regionQuds` | Al-Quds | Al-Quds |
| `homepage.storyGaza` | Gaza | Gaza |
| `homepage.verseCitation` | Al-Isrā 1 | Al-Isrā 1 |
| `legal.privCookiesH` | 3. Cookies | 3. Cookies |
| `navigation.about` | About | Quiénes somos |
| `navigation.account` | My account | Mi cuenta |
| `navigation.bankAccounts` | Bank accounts | Cuentas bancarias |
| `navigation.cart` | Cart | Carrito |
| `navigation.contact` | Contact us | Contacto |
| `navigation.cookies` | Cookies | Cookies |
| `navigation.groupDonate` | Giving | Donar |
| `navigation.groupFoundation` | Foundation | La Fundación |
| `navigation.ibadanProject` | ‘Ibādan Lanā | ‘Ibādan Lanā |
| `navigation.legal` | Legal | Legal |
| `navigation.menu` | Menu | Menú |
| `navigation.news` | Activities | Actividades |
| `navigation.privacy` | Privacy policy | Política de privacidad |
| `navigation.projects` | Projects | Proyectos |
| `navigation.waqf` | Waqf | Waqf |
| `navigation.zakat` | Zakat | Zakat |
| `projects.allProjects` | All projects | Todos los proyectos |
| `projects.catQurbani` | Qurbani | Qurbani |
| `projects.catalogueNavigation.gaza` | Gaza | Gaza |
| `projects.catalogueNavigation.ibadan` | Ibadan Lana | Ibadan Lana |
| `ramadan.amountTitle` | Daily amount | Importe diario |
| `ramadan.back` | Back | Atrás |
| `ramadan.barCaption` | {count, plural, one {# day} other {# days}} · total | {count, plural, one {# día} other {# días}} · total |
| `ramadan.calendarHint` | Tap any day to add or remove it, or to set its own amount. | Toque cualquier día para añadirlo o quitarlo, o para fijar su propio importe. |
| `ramadan.calendarTitle` | Ramadan {year} calendar | Calendario de Ramadán {year} |
| `ramadan.cancel` | Cancel | Cancelar |
| `ramadan.cardHint` | Your bank will confirm the card with a code by text message. Nothing is charged now; charges start on your first chosen day. | Su banco confirmará la tarjeta con un código por SMS. No se cobra nada ahora; los cargos empiezan el primer día que haya elegido. |
| `ramadan.cardTitle` | Donation card | Tarjeta de donación |
| `ramadan.clearAll` | Clear all | Borrar todo |
| `ramadan.close` | Close | Cerrar |
| `ramadan.completeCardHint` | Enter the card details and CVC and accept the terms to confirm | Introduzca los datos de la tarjeta y el CVC y acepte las condiciones para confirmar |
| `ramadan.confirm` | Confirm schedule | Confirmar programación |
| `ramadan.consent` | I agree to a $1 charge now to verify my card, then to my scheduled donations ({count} days, {total} in total) being charged to this card on their days. | Acepto un cargo de 1 $ ahora para verificar mi tarjeta y, después, que mis donaciones programadas ({count} días, {total} en total) se carguen a esta tarjeta en sus respectivos días. |
| `ramadan.datesConfirmed` | Dates confirmed by the moon sighting | Fechas confirmadas por el avistamiento de la luna |
| `ramadan.datesEstimated` | Dates are estimated and adjust automatically when the moon is sighted | Las fechas son estimadas y se ajustan automáticamente cuando se aviste la luna |
| `ramadan.dayAria` | Ramadan {day}, {date}, {amount} | Ramadán {day}, {date}, {amount} |
| `ramadan.dayTitle` | Ramadan {day} | Ramadán {day} |
| `ramadan.daysCount` | {count, plural, one {# day} other {# days}} | {count, plural, one {# día} other {# días}} |
| `ramadan.daysHint` | You can combine plans, such as Fridays and the last ten nights | Puede combinar planes, como los viernes y las diez últimas noches |
| `ramadan.daysTitle` | Giving days | Días de donación |
| `ramadan.dollarNotice` | To verify your card we charge only $1 now, counted as a donation to the same projects. Your scheduled donations start in Ramadan as you chose. | Para verificar su tarjeta, ahora solo cobramos 1 $, que se contabiliza como donación a los mismos proyectos. Sus donaciones programadas comienzan en Ramadán, según lo que eligió. |
| `ramadan.doubleHint` | Twice the daily amount from 21 to 30 Ramadan | El doble del importe diario del 21 al 30 de Ramadán |
| `ramadan.doubleTitle` | Double it in the last ten nights | Duplicarlo en las diez últimas noches |
| `ramadan.edit` | Edit | Editar |
| `ramadan.errorGeneric` | We could not complete the schedule. Check the card details and try again. | No pudimos completar la programación. Revise los datos de la tarjeta e inténtelo de nuevo. |
| `ramadan.errorProjects` | One of the chosen projects is no longer available. Please review your projects. | Uno de los proyectos elegidos ya no está disponible. Revise sus proyectos. |
| `ramadan.failedBody` | The bank did not confirm the card and nothing was charged. You can try again. | El banco no confirmó la tarjeta y no se cobró nada. Puede intentarlo de nuevo. |
| `ramadan.failedCta` | Try again | Intentar de nuevo |
| `ramadan.failedTitle` | The schedule was not completed | La programación no se completó |
| `ramadan.firstCharge` | First donation | Primera donación |
| `ramadan.friday` | Friday | Viernes |
| `ramadan.hadithRef` | Bukhari and Muslim | Bujari y Muslim |
| `ramadan.hint27` | Laylat al-Qadr is sought in the odd nights of the last ten; many donors give more on the 27th night. | La Laylat al-Qadr se busca en las noches impares de las diez últimas; muchos donantes dan más en la noche 27. |
| `ramadan.homeBadge` | Ramadan {year} · starts in {days, plural, one {# day} other {# days}} | Ramadán {year} · empieza en {days, plural, one {# día} other {# días}} |
| `ramadan.homeBadgeNow` | Ramadan {year} | Ramadán {year} |
| `ramadan.homeBannerAccent` | now | desde ahora |
| `ramadan.homeBannerText` | Choose the days and the amount once; your donation goes out automatically every day after Fajr or before Maghrib. | Elija los días y el importe una sola vez; su donación se realizará automáticamente cada día después del Fajr o antes del Maghrib. |
| `ramadan.homeBannerTitle` | Schedule your giving for all of Ramadan | Programe sus donaciones para todo Ramadán |
| `ramadan.homeHow` | How it works | Cómo funciona |
| `ramadan.homePoint1` | Choose your days | Elija sus días |
| `ramadan.homePoint1Desc` | All of Ramadan, Fridays, the last ten nights or chosen days | Todo Ramadán, los viernes, las diez últimas noches o los días que elija |
| `ramadan.homePoint2` | Make it yours | Personalícelo |
| `ramadan.homePoint2Desc` | Give more on the 27th night or on Fridays | Done más en la noche 27 o los viernes |
| `ramadan.homePoint3` | Given automatically | Donado automáticamente |
| `ramadan.homePoint3Desc` | After Fajr or before Maghrib in your city, for the projects you choose | Después del Fajr o antes del Maghrib en su ciudad, para los proyectos que elija |
| `ramadan.homeSectionAccent` | scheduled ahead | programadas con antelación |
| `ramadan.homeSectionBadge` | New · Ramadan {year} | Nuevo · Ramadán {year} |
| `ramadan.homeSectionCta` | Schedule your giving | Programe sus donaciones |
| `ramadan.homeSectionText` | Plan the whole month's giving in two minutes, and we make each donation on its day. | Planifique las donaciones de todo el mes en dos minutos y nosotros realizaremos cada una en su día. |
| `ramadan.homeSectionTitle` | Ramadan giving, | Donaciones de Ramadán, |
| `ramadan.homeStart` | Start scheduling | Empezar a programar |
| `ramadan.homeStartsOn` | Ramadan is expected to start on {date} | Se prevé que Ramadán comience el {date} |
| `ramadan.intentTitle` | Intention | Intención |
| `ramadan.intent_other` | For someone else | Por otra persona |
| `ramadan.intent_parents` | For my parents | Por mis padres |
| `ramadan.intent_self` | For myself | Por mí |
| `ramadan.introBody` | Set your donations for the whole of Ramadan in advance. They are made automatically on the days and at the times you choose, for the projects you select. | Configure con antelación sus donaciones para todo Ramadán. Se realizan automáticamente los días y a las horas que elija, para los proyectos que seleccione. |
| `ramadan.introTitle` | Ramadan giving schedule | Programación de donaciones de Ramadán |
| `ramadan.lastCharge` | Last donation | Última donación |
| `ramadan.mapAria` | Donations scheduled on {count} of 30 days | Donaciones programadas en {count} de 30 días |
| `ramadan.mapTitle` | Donations across the month | Donaciones a lo largo del mes |
| `ramadan.metaDescription` | Set your Ramadan donations for the whole month in advance; they go out automatically on the days and at the times you choose. | Configure con antelación sus donaciones de Ramadán para todo el mes; se realizarán automáticamente los días y a las horas que elija. |
| `ramadan.metaTitle` | Schedule your Ramadan giving | Programe sus donaciones de Ramadán |
| `ramadan.next` | Next | Siguiente |
| `ramadan.notScheduled` | not scheduled | no programado |
| `ramadan.onBehalfLabel` | Their name (shown in the confirmation messages) | Su nombre (se muestra en los mensajes de confirmación) |
| `ramadan.otherAmount` | Other amount (USD) | Otro importe (USD) |
| `ramadan.plan_all` | All of Ramadan | Todo Ramadán |
| `ramadan.plan_all_desc` | A donation every day of the month | Una donación cada día del mes |
| `ramadan.plan_custom` | Choose the days myself on the calendar | Elegir yo mismo los días en el calendario |
| `ramadan.plan_fridays` | Ramadan Fridays | Viernes de Ramadán |
| `ramadan.plan_fridays_desc` | Every Friday of the month | Todos los viernes del mes |
| `ramadan.plan_last10` | The last ten nights | Las diez últimas noches |
| `ramadan.plan_last10_desc` | From the 21st to the 30th | Del 21 al 30 |
| `ramadan.plan_witr` | The odd nights | Las noches impares |
| `ramadan.plan_witr_desc` | Nights 21, 23, 25, 27, 29 | Noches 21, 23, 25, 27 y 29 |
| `ramadan.previewBadge` | Team preview · not published | Vista previa del equipo · no publicado |
| `ramadan.projectsTitle` | Projects and intention | Proyectos e intención |
| `ramadan.rDaily` | Daily amount | Importe diario |
| `ramadan.rDays` | Days | Días |
| `ramadan.rProject` | Project | Proyecto |
| `ramadan.rProjects` | Projects | Proyectos |
| `ramadan.remindHint` | A confirmation for each donation and a final report at the end of the month | Una confirmación por cada donación y un informe final al terminar el mes |
| `ramadan.remindTitle` | WhatsApp message with each donation | Mensaje de WhatsApp con cada donación |
| `ramadan.removeDay` | Remove day | Quitar día |
| `ramadan.reviewTitle` | Review your schedule | Revise su programación |
| `ramadan.saveDay` | Save day | Guardar día |
| `ramadan.signInToConfirm` | Sign in to confirm the schedule | Inicie sesión para confirmar la programación |
| `ramadan.slot_fajr` | After Fajr | Después del Fajr |
| `ramadan.slot_maghrib` | Before Maghrib | Antes del Maghrib |
| `ramadan.splitNote` | The daily amount is shared equally between {count} projects | El importe diario se reparte a partes iguales entre {count} proyectos |
| `ramadan.stepCalendar` | Calendar | Calendario |
| `ramadan.stepDays` | Days | Días |
| `ramadan.stepOf` | Step {step} of {total} · {name} | Paso {step} de {total} · {name} |
| `ramadan.stepProjects` | Projects | Proyectos |
| `ramadan.stepReview` | Review | Revisión |
| `ramadan.stepsLabel` | Scheduling steps | Pasos de la programación |
| `ramadan.successBody` | Your card was confirmed without any charge. Your donations will go out on their dates; you will find the schedule in your account. | Su tarjeta se confirmó sin ningún cargo. Sus donaciones se realizarán en sus fechas; encontrará la programación en su cuenta. |
| `ramadan.successCta` | View my schedule | Ver mi programación |
| `ramadan.successTitle` | Your Ramadan giving is scheduled | Sus donaciones de Ramadán están programadas |
| `ramadan.summaryTitle` | Schedule summary | Resumen de la programación |
| `ramadan.timeNote` | In your city's local time ({city}); Fajr and Maghrib are calculated each day | En la hora local de su ciudad ({city}); el Fajr y el Maghrib se calculan cada día |
| `ramadan.timeTitle` | Daily donation time | Hora de la donación diaria |
| `ramadan.title` | Ramadan giving schedule | Programación de donaciones de Ramadán |
| `ramadan.totalLabel` | Total scheduled donations | Total de donaciones programadas |
| `ramadan.verseRef` | Al-Baqarah 2:185 | Al-Baqarah 2:185 |
| `ramadan.witrNight` | Odd night | Noche impar |
| `recurring.prayerAsr` | Asr | Asr |
| `recurring.prayerIsha` | Isha | Isha |
| `volunteer.bioLabel` | About Your Experience | Sobre su experiencia |
| `volunteer.countryLabel` | Country | País |
| `volunteer.errorValidation` | Check your name and email address before sending. | Revise su nombre y su correo electrónico antes de enviar. |
| `volunteer.formTitle` | Volunteering Form | Formulario de voluntariado |
| `volunteer.heroSubtitle` | Our field team in Al-Quds and Gaza depends on trusted volunteers. Choose your area and share your time and expertise with us. | Nuestro equipo sobre el terreno en Al-Quds y Gaza depende de voluntarios de confianza. Elija su área y comparta con nosotros su tiempo y su experiencia. |
| `volunteer.heroTitle` | Volunteer With Us | Sea voluntario con nosotros |
| `volunteer.receivedNote` | The "{field}" team will review your application and contact you by email shortly. | El equipo de "{field}" revisará su solicitud y se pondrá en contacto con usted por correo electrónico en breve. |
| `volunteer.track1Text` | Translating content and reports between Arabic, Turkish and English. | Traducción de contenidos e informes entre árabe, turco e inglés. |
| `volunteer.track1Title` | Translation | Traducción |
| `volunteer.track2Text` | Photography, writing, and running the social media accounts. | Fotografía, redacción y gestión de las redes sociales. |
| `volunteer.track2Title` | Media and Content | Medios y contenidos |
| `volunteer.track3Text` | Technical support and development for the website and internal systems. | Soporte técnico y desarrollo del sitio web y de los sistemas internos. |
| `volunteer.track3Title` | Technology | Tecnología |
| `volunteer.track4Text` | Administrative and technical work done from anywhere in the world. | Trabajo administrativo y técnico realizado desde cualquier parte del mundo. |
| `volunteer.track4Title` | Remote Support | Apoyo a distancia |
| `volunteer.track5Text` | Representing the association officially in your country and following up its activities and donors there. | Representar oficialmente a la Asociación en su país y dar seguimiento a sus actividades y donantes allí. |
| `volunteer.track5Title` | Association Representative in Your Country | Representante de la Asociación en su país |
| `zakat.masarifAyahRef` | At-Tawbah: 60 | At-Tawbah: 60 |

</details>

## id — Indonesian (512)

- "share" = «saham»; «bagian» avoids the stock-market sense.
- Anonymous donor = «Hamba Allah».
- `giftPage.occasions.eid.label` = «Idulfitri / Iduladha» because the English "Eid" is ambiguous.
- `navigation.legal` kept as «Legal» (alternative «Hukum»); `Profile.impact.streak` «Rangkaian» reads oddly on its own.

<details><summary>All 512 strings</summary>

| Key | English | Indonesian |
|---|---|---|
| `Campaign.edit` | Edit | Ubah |
| `Campaign.info` | Info | Info |
| `CampaignsPage.filter` | Filter | Filter |
| `CampaignsPage.minAmount` | Minimum ($) | Minimum ($) |
| `CardGive.hadithSource` | Hadith · Bukhari & Muslim | Hadis · Bukhari & Muslim |
| `CartSheet.item` | item | item |
| `CartSheet.subtotal` | Subtotal | Subtotal |
| `CartSheet.total` | Total | Total |
| `Concierge.cmd_field_status` | Status | Status |
| `Concierge.zakat_title` | Zakat | Zakat |
| `ContactUs.phonePlaceholder` | +90 XXX XXX XX XX | +90 XXX XXX XX XX |
| `DonationDialog.securityCodePlaceholder` | CVV | CVV |
| `DonationDialog.total` | Total | Total |
| `DonationFailed.errors.authenticationFailed.fix` | Make sure your phone is reachable, then retry. Have the bank's 3DS app ready before you tap retry. | Pastikan ponsel Anda dapat dihubungi, lalu coba lagi. Siapkan aplikasi 3DS bank Anda sebelum mengetuk coba lagi. |
| `DonationFailed.errors.authenticationFailed.reason` | Your bank's 3-D Secure verification didn't go through. This usually means the SMS/app code was wrong or timed out. | Verifikasi 3-D Secure dari bank Anda tidak berhasil. Biasanya ini berarti kode SMS/aplikasi salah atau sudah kedaluwarsa. |
| `DonationFailed.errors.authenticationFailed.title` | 3-D Secure check failed | Verifikasi 3-D Secure gagal |
| `DonationFailed.errors.cardDeclined.fix` | Try another card, or contact your bank to find out why it was blocked. | Coba kartu lain, atau hubungi bank Anda untuk mengetahui alasan pemblokirannya. |
| `DonationFailed.errors.cardDeclined.reason` | Your card issuer refused this transaction. This is the bank's call, not ours  they don't always share the exact reason. | Penerbit kartu Anda menolak transaksi ini. Ini keputusan bank, bukan kami, dan bank tidak selalu memberi tahu alasan pastinya. |
| `DonationFailed.errors.cardDeclined.title` | Your bank declined the card | Bank Anda menolak kartu |
| `DonationFailed.errors.commonTips.tipCheckBalance` | Make sure your card has enough balance for the donation amount. | Pastikan saldo kartu Anda cukup untuk jumlah donasi. |
| `DonationFailed.errors.commonTips.tipContactBank` | Call your bank to ask why the payment was blocked. | Hubungi bank Anda untuk menanyakan alasan pembayaran diblokir. |
| `DonationFailed.errors.commonTips.tipRetry` | Try the same card again  temporary errors usually clear within a few minutes. | Coba lagi dengan kartu yang sama. Kesalahan sementara biasanya hilang dalam beberapa menit. |
| `DonationFailed.errors.commonTips.tipUseAnotherCard` | Try a different card or payment method. | Coba kartu atau metode pembayaran lain. |
| `DonationFailed.errors.commonTips.tipUseTransfer` | Use the bank transfer option below  it always works. | Gunakan opsi transfer bank di bawah. Cara ini selalu berhasil. |
| `DonationFailed.errors.currencyNotSupported.fix` | Switch the currency from the top-right of the site, or use a card that supports international payments. | Ganti mata uang dari kanan atas situs, atau gunakan kartu yang mendukung pembayaran internasional. |
| `DonationFailed.errors.currencyNotSupported.reason` | Your card can't process payments in the donation currency. | Kartu Anda tidak dapat memproses pembayaran dalam mata uang donasi. |
| `DonationFailed.errors.currencyNotSupported.title` | Currency not supported by your card | Mata uang tidak didukung kartu Anda |
| `DonationFailed.errors.doNotHonor.fix` | Call the number on the back of your card and ask them to approve this charity donation, then retry. | Hubungi nomor di bagian belakang kartu Anda dan minta mereka menyetujui donasi amal ini, lalu coba lagi. |
| `DonationFailed.errors.doNotHonor.reason` | Your bank refused the transaction without telling us exactly why. This is often a fraud-prevention block on cross-border donations. | Bank Anda menolak transaksi tanpa memberi tahu alasan pastinya. Ini sering kali merupakan pemblokiran pencegahan penipuan untuk donasi lintas negara. |
| `DonationFailed.errors.doNotHonor.title` | Generic decline by your bank | Penolakan umum oleh bank Anda |
| `DonationFailed.errors.expiredCard.fix` | Switch to a valid card. Your bank can issue a replacement if needed. | Gunakan kartu yang masih berlaku. Bank Anda dapat menerbitkan kartu pengganti jika perlu. |
| `DonationFailed.errors.expiredCard.reason` | The card you used is past its expiry date. Banks won't process payments on expired cards. | Kartu yang Anda gunakan telah melewati tanggal kedaluwarsa. Bank tidak memproses pembayaran dengan kartu kedaluwarsa. |
| `DonationFailed.errors.expiredCard.title` | The card has expired | Kartu sudah kedaluwarsa |
| `DonationFailed.errors.fraudSuspected.fix` | Call the number on the back of your card, confirm it's really you, and ask them to whitelist this merchant. | Hubungi nomor di bagian belakang kartu Anda, konfirmasi bahwa itu memang Anda, dan minta mereka memasukkan merchant ini ke daftar tepercaya. |
| `DonationFailed.errors.fraudSuspected.reason` | Your bank's fraud system flagged the donation. Charity donations from a new merchant can trigger this  it's a false positive most of the time. | Sistem antipenipuan bank Anda menandai donasi ini. Donasi amal ke merchant baru dapat memicu hal ini, dan sering kali merupakan peringatan keliru. |
| `DonationFailed.errors.fraudSuspected.title` | Blocked as suspected fraud | Diblokir karena dugaan penipuan |
| `DonationFailed.errors.generic.fix` | Try again, switch to a different card, or use the bank transfer option below. | Coba lagi, gunakan kartu lain, atau pilih opsi transfer bank di bawah. |
| `DonationFailed.errors.generic.reason` | Something stopped the payment from completing. We weren't given a specific reason. | Ada sesuatu yang menghentikan pembayaran. Kami tidak menerima alasan spesifiknya. |
| `DonationFailed.errors.generic.title` | Payment didn't go through | Pembayaran tidak berhasil |
| `DonationFailed.errors.incorrectNumber.fix` | Re-enter the 16-digit card number carefully and try again. | Masukkan kembali 16 digit nomor kartu dengan teliti, lalu coba lagi. |
| `DonationFailed.errors.incorrectNumber.reason` | The card number we sent didn't match a valid card at your bank. | Nomor kartu yang kami kirim tidak cocok dengan kartu yang valid di bank Anda. |
| `DonationFailed.errors.incorrectNumber.title` | The card number looks wrong | Nomor kartu tampaknya salah |
| `DonationFailed.errors.insufficientFunds.fix` | Top up your card, lower the donation amount, or try a different card. | Isi saldo kartu Anda, kurangi jumlah donasi, atau coba kartu lain. |
| `DonationFailed.errors.insufficientFunds.reason` | Your bank reported that the card doesn't have enough balance to complete this donation. | Bank Anda melaporkan bahwa saldo kartu tidak cukup untuk menyelesaikan donasi ini. |
| `DonationFailed.errors.insufficientFunds.title` | Insufficient funds | Saldo tidak mencukupi |
| `DonationFailed.errors.invalidCvc.fix` | Double-check the security code on the back of your card and try again. | Periksa kembali kode keamanan di bagian belakang kartu Anda, lalu coba lagi. |
| `DonationFailed.errors.invalidCvc.reason` | The 3- or 4-digit CVV/CVC didn't match what your bank has on file. | CVV/CVC 3 atau 4 digit tidak cocok dengan data di bank Anda. |
| `DonationFailed.errors.invalidCvc.title` | The security code (CVV) was wrong | Kode keamanan (CVV) salah |
| `DonationFailed.errors.issuerUnavailable.fix` | Wait a few minutes and try again, or use a different card from another bank. | Tunggu beberapa menit lalu coba lagi, atau gunakan kartu dari bank lain. |
| `DonationFailed.errors.issuerUnavailable.reason` | Your card issuer's payment system is temporarily down or unreachable. | Sistem pembayaran penerbit kartu Anda sedang tidak aktif atau tidak dapat dijangkau untuk sementara. |
| `DonationFailed.errors.issuerUnavailable.title` | Your bank's system is unavailable | Sistem bank Anda tidak tersedia |
| `DonationFailed.errors.limitExceeded.fix` | Lower the donation amount, wait until tomorrow, or try a different card. | Kurangi jumlah donasi, tunggu hingga besok, atau coba kartu lain. |
| `DonationFailed.errors.limitExceeded.reason` | Your card's daily spend limit or transaction count for the month has been exceeded. | Batas belanja harian atau jumlah transaksi bulanan kartu Anda telah terlampaui. |
| `DonationFailed.errors.limitExceeded.title` | Daily or monthly limit reached | Batas harian atau bulanan tercapai |
| `DonationFailed.errors.lostOrStolen.fix` | Contact your bank for a replacement, then try a different card here. | Hubungi bank Anda untuk kartu pengganti, lalu coba kartu lain di sini. |
| `DonationFailed.errors.lostOrStolen.reason` | Your bank flagged this card as lost or stolen and won't allow new payments on it. | Bank Anda menandai kartu ini sebagai hilang atau dicuri dan tidak mengizinkan pembayaran baru dengannya. |
| `DonationFailed.errors.lostOrStolen.title` | Card reported lost or stolen | Kartu dilaporkan hilang atau dicuri |
| `DonationFailed.errors.networkError.fix` | Check your internet connection, then retry. The exact same card will most likely succeed. | Periksa koneksi internet Anda, lalu coba lagi. Kartu yang sama kemungkinan besar akan berhasil. |
| `DonationFailed.errors.networkError.reason` | We couldn't reach the bank to process the payment. This is almost always a transient network issue. | Kami tidak dapat terhubung ke bank untuk memproses pembayaran. Ini hampir selalu masalah jaringan sementara. |
| `DonationFailed.errors.networkError.title` | Connection problem | Masalah koneksi |
| `DonationFailed.errors.processingError.fix` | Wait a minute and retry. Most processing errors clear by themselves. | Tunggu sebentar lalu coba lagi. Sebagian besar kesalahan pemrosesan hilang dengan sendirinya. |
| `DonationFailed.errors.processingError.reason` | The payment didn't go through, but it's not a problem with your card  something on the bank's side glitched. | Pembayaran tidak berhasil, tetapi bukan karena masalah pada kartu Anda. Ada gangguan di sisi bank. |
| `DonationFailed.errors.processingError.title` | Temporary processing error | Kesalahan pemrosesan sementara |
| `DonationFailed.howToFixTitle` | How to fix it | Cara mengatasinya |
| `DonationFailed.loading` | Looking up your donation… | Mencari donasi Anda… |
| `DonationFailed.noDonation.cta` | Browse projects | Jelajahi proyek |
| `DonationFailed.noDonation.description` | We couldn't find the failed donation. You can start a new donation from any of our projects. | Kami tidak dapat menemukan donasi yang gagal. Anda dapat memulai donasi baru dari proyek mana pun. |
| `DonationFailed.noDonation.title` | Pick a project to support | Pilih proyek untuk didukung |
| `DonationFailed.rawCodeLabel` | Code | Kode |
| `DonationFailed.rawMessageToggle` | Technical details from the bank | Detail teknis dari bank |
| `DonationFailed.reassurance` | You haven't been charged for the attempt. Let's get this fixed. | Anda tidak dikenai biaya untuk percobaan ini. Mari kita selesaikan masalahnya. |
| `DonationFailed.retry.amountLabel` | Amount | Jumlah |
| `DonationFailed.retry.cta` | Retry donation now | Coba donasi lagi sekarang |
| `DonationFailed.retry.ctaMonthly` | Continue to monthly checkout | Lanjut ke pembayaran bulanan |
| `DonationFailed.retry.description` | One tap retries the exact same donation through our secure checkout  no need to re-enter the details. | Satu ketukan untuk mencoba ulang donasi yang sama persis melalui pembayaran aman kami, tanpa perlu memasukkan detail lagi. |
| `DonationFailed.retry.failed` | We couldn't restart your donation. Please try again or use the bank transfer below. | Kami tidak dapat memulai ulang donasi Anda. Silakan coba lagi atau gunakan transfer bank di bawah. |
| `DonationFailed.retry.monthly` | Monthly | Bulanan |
| `DonationFailed.retry.moreItems` | +{count} more project(s) | +{count} proyek lainnya |
| `DonationFailed.retry.oneTime` | One-time | Sekali |
| `DonationFailed.retry.payforHint` | Please re-enter your card on the campaign page to complete the donation. | Silakan masukkan kembali kartu Anda di halaman kampanye untuk menyelesaikan donasi. |
| `DonationFailed.retry.perMonth` | / month | / bulan |
| `DonationFailed.retry.securedBy` | Secure checkout powered by Stripe. | Pembayaran aman didukung oleh Stripe. |
| `DonationFailed.retry.title` | Try this donation again | Coba lagi donasi ini |
| `DonationFailed.severityHard` | Bank declined | Ditolak bank |
| `DonationFailed.severitySoft` | Card issue | Masalah kartu |
| `Gift.emailOpenCta` | Open your gift | Buka hadiah Anda |
| `Profile.account.addressTitle` | Address | Alamat |
| `Profile.account.namePlaceholder` | Your name | Nama Anda |
| `Profile.avatar.change` | Change photo | Ganti foto |
| `Profile.avatar.failed` | Could not update your photo | Foto Anda tidak dapat diperbarui |
| `Profile.avatar.notImage` | Please pick an image file | Silakan pilih file gambar |
| `Profile.avatar.remove` | Remove photo | Hapus foto |
| `Profile.avatar.removed` | Profile photo removed | Foto profil dihapus |
| `Profile.avatar.tooLarge` | Image must be smaller than 2 MB | Ukuran gambar harus kurang dari 2 MB |
| `Profile.avatar.updated` | Profile photo updated | Foto profil diperbarui |
| `Profile.countryPicker.noResults` | No countries match your search | Tidak ada negara yang cocok dengan pencarian Anda |
| `Profile.countryPicker.none` | Not specified | Tidak ditentukan |
| `Profile.countryPicker.search` | Search countries… | Cari negara… |
| `Profile.countryPicker.title` | Choose your country | Pilih negara Anda |
| `Profile.donations.referenceShort` | Ref. | Ref. |
| `Profile.donations.status` | Status | Status |
| `Profile.donations.total` | Total | Total |
| `Profile.editDialog.editTitle` | Edit {title} | Ubah {title} |
| `Profile.impact.acrossDonations` | across {count} donation(s) | dari {count} donasi |
| `Profile.impact.acrossSubs` | across {count} subscription(s) | dari {count} langganan |
| `Profile.impact.badgesEarned` | {count} badge(s) earned | {count} lencana diraih |
| `Profile.impact.badgesHint` | View your badges on the homepage donor board | Lihat lencana Anda di papan donatur di beranda |
| `Profile.impact.distinctCampaigns` | Distinct projects you've supported | Jumlah proyek berbeda yang telah Anda dukung |
| `Profile.impact.lastDonation` | Last donation | Donasi terakhir |
| `Profile.impact.monthlyMrr` | Monthly giving | Donasi bulanan |
| `Profile.impact.monthsStreak` | {count} month(s) in a row | {count} bulan berturut-turut |
| `Profile.impact.noStreak` | Start a streak | Mulai rangkaian Anda |
| `Profile.impact.streak` | Streak | Rangkaian |
| `Profile.impact.supportedCampaigns` | Supported projects | Proyek yang didukung |
| `Profile.impact.totalGiven` | Total given | Total donasi |
| `Profile.nav.settingsDesc` | Security, password and notification preferences | Keamanan, kata sandi, dan preferensi notifikasi |
| `Profile.password.cancel` | Cancel | Batal |
| `Profile.password.change` | Change password | Ubah kata sandi |
| `Profile.password.confirmLabel` | Confirm new password | Konfirmasi kata sandi baru |
| `Profile.password.currentLabel` | Current password | Kata sandi saat ini |
| `Profile.password.descSet` | Your account is protected with a password. You can change it any time. | Akun Anda dilindungi kata sandi. Anda dapat mengubahnya kapan saja. |
| `Profile.password.descUnset` | You signed in with a social provider. Set a password to also sign in with email. | Anda masuk dengan akun media sosial. Buat kata sandi agar dapat masuk juga dengan email. |
| `Profile.password.errorMinLength` | Password must be at least 8 characters | Kata sandi minimal 8 karakter |
| `Profile.password.errorMismatch` | New passwords do not match | Kata sandi baru tidak cocok |
| `Profile.password.failed` | Could not update your password | Kata sandi Anda tidak dapat diperbarui |
| `Profile.password.hide` | Hide password | Sembunyikan kata sandi |
| `Profile.password.hint` | At least 8 characters. Mix letters, numbers and a symbol for a strong password. | Minimal 8 karakter. Gabungkan huruf, angka, dan simbol untuk kata sandi yang kuat. |
| `Profile.password.label` | Password | Kata sandi |
| `Profile.password.newLabel` | New password | Kata sandi baru |
| `Profile.password.save` | Save password | Simpan kata sandi |
| `Profile.password.set` | Set a password | Buat kata sandi |
| `Profile.password.show` | Show password | Tampilkan kata sandi |
| `Profile.password.strengthStrong` | Strong | Kuat |
| `Profile.password.strengthWeak` | Weak | Lemah |
| `Profile.password.success` | Password updated | Kata sandi diperbarui |
| `Profile.settings.securityTitle` | Security & password | Keamanan & kata sandi |
| `Profile.support.bodyHint` | {remaining} characters remaining | {remaining} karakter tersisa |
| `Profile.support.bodyLabel` | Your message | Pesan Anda |
| `Profile.support.bodyPlaceholder` | Tell us what's going on… | Ceritakan apa yang terjadi… |
| `Profile.support.errorMin` | Message must be at least 3 characters | Pesan minimal 3 karakter |
| `Profile.support.failed` | Could not send your message | Pesan Anda tidak dapat dikirim |
| `Profile.support.historyEmpty` | You haven't sent any support messages yet. | Anda belum mengirim pesan bantuan apa pun. |
| `Profile.support.historySubtitle` | The last 50 messages you've sent through this form. | 50 pesan terakhir yang Anda kirim melalui formulir ini. |
| `Profile.support.historyTitle` | Your previous requests | Permintaan Anda sebelumnya |
| `Profile.support.newSubtitle` | Our team will get back to you by email. | Tim kami akan menghubungi Anda melalui email. |
| `Profile.support.newTitle` | Open a support request | Ajukan permintaan bantuan |
| `Profile.support.sent` | Your message was sent | Pesan Anda telah terkirim |
| `Profile.support.subjectLabel` | Topic | Topik |
| `Profile.support.subjects.CAMPAIGN_SUPPORT` | Project / campaign question | Pertanyaan proyek / kampanye |
| `Profile.support.subjects.COMPLAINT` | Complaint | Keluhan |
| `Profile.support.subjects.DONATION_ISSUE` | Donation issue | Masalah donasi |
| `Profile.support.subjects.GENERAL` | General | Umum |
| `Profile.support.subjects.PARTNERSHIP` | Partnership | Kemitraan |
| `Profile.support.subjects.VOLUNTEERING` | Volunteering | Relawan |
| `Profile.support.submit` | Send request | Kirim permintaan |
| `Profile.toast.notificationsUpdated` | Notification preferences saved | Preferensi notifikasi disimpan |
| `ProjectShares.countWithUnit` | {count} {unit} | {count} {unit} |
| `ProjectShares.pricePer` | {price} per {unit} | {price} per {unit} |
| `SharePopup.twitter` | Twitter | Twitter |
| `SignInPage.logoAlt` | Logo | Logo |
| `achievements.programsKpi1` | Meals and parcels delivered | Makanan dan paket yang disalurkan |
| `achievements.programsKpi2` | Litres of water and distribution points | Liter air dan titik distribusi |
| `achievements.programsKpi3` | Families equipped | Keluarga yang dibekali |
| `achievements.programsKpi4` | Students continuing their education | Pelajar yang melanjutkan pendidikan |
| `achievements.programsKpi5` | Homes restored and families still in place | Rumah yang dipugar dan keluarga yang tetap bertahan |
| `achievements.programsKpi6` | Medical cases supported | Kasus medis yang dibantu |
| `achievements.v1Who` | Umm Muhammad | Umm Muhammad |
| `achievements.v2Who` | Abu Ahmad | Abu Ahmad |
| `achievements.v3Where` | Gaza | Gaza |
| `achievements.v4Where` | Al-Quds · Silwan | Al-Quds · Silwan |
| `achievements.v4Who` | Abu Laith | Abu Laith |
| `blog.cta.dhulhijjah.secondary` | Zakat | Zakat |
| `cart.bank` | Bank | Bank |
| `cart.bankSubAccountLabel` | Sub No. | No. Sub |
| `cart.cardOnBankPage` | You will enter your card details securely on the bank’s own payment page after you continue. | Anda akan memasukkan detail kartu dengan aman di halaman pembayaran milik bank setelah melanjutkan. |
| `cart.cardUnavailable` | Card payment is temporarily unavailable. Please use bank transfer or PayPal. | Pembayaran kartu sedang tidak tersedia untuk sementara. Silakan gunakan transfer bank atau PayPal. |
| `cart.total` | Total | Total |
| `cart.totalForCurrency` | Total · {currency} | Total · {currency} |
| `cart.typeZakat` | Zakat | Zakat |
| `common.addToCart` | Add to cart | Tambah ke Keranjang |
| `common.bookletFormatPdf` | Booklet · PDF | Buklet · PDF |
| `common.bookletIsharatSummary` | A reading of the Qur'anic signs concerning the Children of Israel and the qualities of those raised against them, in a plain, foundational style. | Kajian atas isyarat-isyarat Al-Qur'an tentang Bani Israil dan sifat-sifat mereka yang dibangkitkan untuk menghadapinya, dengan gaya yang sederhana dan mendasar. |
| `common.bookletLanguageArabic` | In Arabic | Dalam bahasa Arab |
| `common.bookletTagFoundation` | Association Publication | Terbitan Lembaga |
| `common.donateNow` | Donate now | Donasi Sekarang |
| `common.oneTime` | One-time | Sekali |
| `common.raised` | raised | terkumpul |
| `common.readBooklet` | Read the Booklet | Baca Buklet |
| `common.regionSudan` | Sudan | Sudan |
| `common.total` | Total | Total |
| `common.videoTitle` | Video | Video |
| `email.zakat.eyebrow` | Zakat | Zakat |
| `giftPage.aboutGift` | About this gift | Tentang hadiah ini |
| `giftPage.addRecipient` | + Gift another person with the same card | + Hadiahkan untuk orang lain dengan kartu yang sama |
| `giftPage.allGifts` | Gifts | Hadiah |
| `giftPage.andOthers` | {name} and {n} others | {name} dan {n} lainnya |
| `giftPage.anonymous` | Gift as "A well-wisher" | Hadiahkan sebagai "Hamba Allah" |
| `giftPage.anonymousName` | A well-wisher | Hamba Allah |
| `giftPage.anonymousNote` | Your name and signature are not shown | Nama dan tanda tangan Anda tidak ditampilkan |
| `giftPage.back` | Back | Kembali |
| `giftPage.backNote` | It reaches its purpose in full; they receive a message and a gift certificate in their name. | Hadiah ini tersalurkan sepenuhnya; penerima mendapat pesan dan sertifikat hadiah atas namanya. |
| `giftPage.backNoteWaqf` | A waqf in their name in Jerusalem, its reward continuing for them; they receive the waqf certificate in their name. | Wakaf atas namanya di Yerusalem, pahalanya terus mengalir untuknya; penerima mendapat sertifikat wakaf atas namanya. |
| `giftPage.backNumber` | The gift number is issued once it is complete | Nomor hadiah diterbitkan setelah selesai |
| `giftPage.backSide` | Back | Belakang |
| `giftPage.badge` | Gifts | Hadiah |
| `giftPage.badgeGift` | Gift certificate | Sertifikat hadiah |
| `giftPage.badgeWaqf` | Waqf certificate | Sertifikat wakaf |
| `giftPage.cardFrom` | From: | Dari: |
| `giftPage.cardTitle` | Design the card | Desain kartu |
| `giftPage.cardWishes` | With sincere prayers | Dengan doa yang tulus |
| `giftPage.channelsLabel` | Delivery methods | Metode pengiriman |
| `giftPage.chooseChannels` | Choose one way or both | Pilih satu cara atau keduanya |
| `giftPage.color` | Colour | Warna |
| `giftPage.colorN` | Colour {n} | Warna {n} |
| `giftPage.date` | Date | Tanggal |
| `giftPage.emailNote` | With the card and the certificate | Beserta kartu dan sertifikat |
| `giftPage.errors.amount` | Choose the gift's value | Pilih nilai hadiah |
| `giftPage.errors.channel` | Choose WhatsApp, email or both | Pilih WhatsApp, email, atau keduanya |
| `giftPage.errors.date` | Choose a time at least 5 minutes from now and within a year | Pilih waktu minimal 5 menit dari sekarang dan dalam waktu satu tahun |
| `giftPage.errors.email` | {name}'s email address is not valid | Alamat email {name} tidak valid |
| `giftPage.errors.generic` | The gift could not be added to the basket. Check the details and try again. | Hadiah tidak dapat ditambahkan ke keranjang. Periksa detailnya dan coba lagi. |
| `giftPage.errors.gift` | Choose the gift | Pilih hadiah |
| `giftPage.errors.name` | Write the recipient's name | Tulis nama penerima |
| `giftPage.errors.phone` | {name}'s WhatsApp number is not valid; include the country code | Nomor WhatsApp {name} tidak valid; sertakan kode negara |
| `giftPage.font` | Font | Font |
| `giftPage.fonts.modern` | Modern | Modern |
| `giftPage.fonts.naskh` | Naskh | Naskh |
| `giftPage.fonts.ruqaa` | Ruqaa | Ruqaa |
| `giftPage.front` | Front | Depan |
| `giftPage.giftTitle` | Choose the gift | Pilih hadiah |
| `giftPage.giftValue` | Gift value | Nilai hadiah |
| `giftPage.headlineOwn` | My own headline | Judul saya sendiri |
| `giftPage.headlinePlaceholder` | e.g. To my dear mother | mis. Untuk ibuku tercinta |
| `giftPage.headlineTitle` | Headline | Judul |
| `giftPage.heroSub` | For a joy, a prayer for recovery, or an ongoing charity for a loved one who passed: choose the intention and value, we suggest the right gift, then you design its card and it reaches them with a message and a certificate in their name. | Untuk kebahagiaan, doa kesembuhan, atau sedekah jariyah bagi orang tercinta yang telah tiada: pilih niat dan nilainya, kami sarankan hadiah yang tepat, lalu Anda mendesain kartunya dan hadiah itu sampai kepadanya bersama pesan dan sertifikat atas namanya. |
| `giftPage.heroTitle` | A donation in their name, and a card that lasts | Donasi atas namanya, dan kartu yang abadi |
| `giftPage.intentionSub` | Choose your intention and the gift's value; we then suggest the right gift. | Pilih niat dan nilai hadiah Anda; kemudian kami sarankan hadiah yang tepat. |
| `giftPage.intentionTitle` | What is your intention? | Apa niat Anda? |
| `giftPage.layout` | Layout | Tata letak |
| `giftPage.layouts.center` | Centred | Rata tengah |
| `giftPage.layouts.classic` | Classic | Klasik |
| `giftPage.layouts.minimal` | Simple | Sederhana |
| `giftPage.memoryKicker` | To Allah we belong and to Him we return | Sesungguhnya kami milik Allah dan kepada-Nya kami kembali |
| `giftPage.metaDescription` | A donation in the name of someone you love, with the intention you choose and a designed card sent by WhatsApp or email, with a certificate in their name. | Donasi atas nama orang yang Anda cintai, dengan niat pilihan Anda dan kartu berdesain yang dikirim lewat WhatsApp atau email, disertai sertifikat atas namanya. |
| `giftPage.metaTitle` | Gift a charity to someone you love | Hadiahkan sedekah untuk orang yang Anda cintai |
| `giftPage.namePlaceholder` | Name | Nama |
| `giftPage.next` | Next | Berikutnya |
| `giftPage.notConfigured` | The page's gifts are not set yet. Add them in the dashboard → Gift page settings. | Hadiah di halaman ini belum diatur. Tambahkan di dasbor → Pengaturan halaman hadiah. |
| `giftPage.occasions.baby.head` | Congratulations on the baby | Selamat atas kelahiran buah hati |
| `giftPage.occasions.baby.label` | New baby | Kelahiran bayi |
| `giftPage.occasions.baby.msg1` | May you be blessed in the gift you were given, thank the Giver, and see the child grow in goodness. | Semoga Anda diberkahi dalam karunia yang diberikan, bersyukur kepada Sang Pemberi, dan melihat anak Anda tumbuh dalam kebaikan. |
| `giftPage.occasions.baby.msg2` | May Allah make the child the joy of your eyes and raise them well. | Semoga Allah menjadikan sang anak penyejuk mata Anda dan menumbuhkannya dengan baik. |
| `giftPage.occasions.eid.head` | Eid Mubarak | Selamat Hari Raya |
| `giftPage.occasions.eid.label` | Eid | Idulfitri / Iduladha |
| `giftPage.occasions.eid.msg1` | Eid Mubarak! I gave a charity for you this Eid; may all your days be joyful. | Selamat Hari Raya! Saya bersedekah untuk Anda di hari raya ini; semoga semua hari Anda penuh kebahagiaan. |
| `giftPage.occasions.eid.msg2` | May Allah accept from us and from you, and bring it back with blessings. | Taqabbalallahu minna wa minkum, semoga kita dipertemukan kembali dengan penuh keberkahan. |
| `giftPage.occasions.hajj.head` | May Allah accept it | Semoga Allah menerimanya |
| `giftPage.occasions.hajj.label` | Hajj & Umrah | Haji & Umrah |
| `giftPage.occasions.hajj.msg1` | May your Hajj be accepted, your efforts rewarded and your sins forgiven. | Semoga haji Anda mabrur, usaha Anda diterima, dan dosa Anda diampuni. |
| `giftPage.occasions.hajj.msg2` | May Allah accept your worship and bring you back safely. | Semoga Allah menerima ibadah Anda dan memulangkan Anda dengan selamat. |
| `giftPage.occasions.memory.head` | Ongoing charity | Sedekah jariyah |
| `giftPage.occasions.memory.label` | For a loved one who passed | Untuk orang tercinta yang telah tiada |
| `giftPage.occasions.memory.msg1` | O Allah, forgive and have mercy on them, and make this charity a light for them. | Ya Allah, ampunilah dan rahmatilah dia, dan jadikan sedekah ini cahaya baginya. |
| `giftPage.occasions.memory.msg2` | O Allah, make their grave a garden of Paradise and grant them the reward of this charity. | Ya Allah, jadikan kuburnya taman dari taman-taman surga dan anugerahkan kepadanya pahala sedekah ini. |
| `giftPage.occasions.none.head` | A gift of goodness | Hadiah kebaikan |
| `giftPage.occasions.none.label` | With love and appreciation | Dengan cinta dan penghargaan |
| `giftPage.occasions.none.msg1` | I wanted to gift you the reward of this charity; may Allah accept it from us both. | Saya ingin menghadiahkan pahala sedekah ini untuk Anda; semoga Allah menerimanya dari kita berdua. |
| `giftPage.occasions.none.msg2` | Because you are dear to me, I gave a charity whose reward lasts. | Karena Anda berarti bagi saya, saya memberikan sedekah yang pahalanya terus mengalir. |
| `giftPage.occasions.ramadan.head` | Ramadan Kareem | Ramadan Kareem |
| `giftPage.occasions.ramadan.label` | Ramadan | Ramadan |
| `giftPage.occasions.ramadan.msg1` | I gave this charity for you this Ramadan. May Allah accept our good deeds. | Saya bersedekah untuk Anda di bulan Ramadan ini. Semoga Allah menerima amal kebaikan kita. |
| `giftPage.occasions.ramadan.msg2` | May Allah fill your Ramadan with light and accept your fasting and prayers. | Semoga Allah memenuhi Ramadan Anda dengan cahaya serta menerima puasa dan salat Anda. |
| `giftPage.occasions.recovery.head` | Get well soon | Semoga lekas sembuh |
| `giftPage.occasions.recovery.label` | For recovery | Untuk kesembuhan |
| `giftPage.occasions.recovery.msg1` | No harm, a purification, God willing. I gave a charity for your quick recovery. | Tidak apa-apa, semoga menjadi penghapus dosa, insyaallah. Saya bersedekah untuk kesembuhan Anda yang segera. |
| `giftPage.occasions.recovery.msg2` | I ask Allah the Almighty, Lord of the Mighty Throne, to cure you. | Aku memohon kepada Allah Yang Mahaagung, Tuhan pemilik Arasy yang agung, agar menyembuhkan Anda. |
| `giftPage.occasions.success.head` | Congratulations | Selamat |
| `giftPage.occasions.success.label` | Success | Keberhasilan |
| `giftPage.occasions.success.msg1` | Congratulations on your success! I gave a charity in thanks to Allah, and to greater successes. | Selamat atas keberhasilan Anda! Saya bersedekah sebagai tanda syukur kepada Allah, semoga meraih keberhasilan yang lebih besar. |
| `giftPage.occasions.success.msg2` | May Allah grant you success and make your knowledge of benefit to you and to others. | Semoga Allah memberi Anda kesuksesan dan menjadikan ilmu Anda bermanfaat bagi Anda dan orang lain. |
| `giftPage.occasions.wedding.head` | Barakallahu lakuma | Barakallahu lakuma |
| `giftPage.occasions.wedding.label` | Wedding | Pernikahan |
| `giftPage.occasions.wedding.msg1` | May Allah bless you both and unite you in goodness. | Semoga Allah memberkahi kalian berdua dan menyatukan kalian dalam kebaikan. |
| `giftPage.occasions.wedding.msg2` | May Allah fill your home with love and mercy. | Semoga Allah memenuhi rumah tangga kalian dengan cinta dan kasih sayang. |
| `giftPage.openButton` | Open the gift | Buka hadiah |
| `giftPage.openCert` | Your gift certificate | Sertifikat hadiah Anda |
| `giftPage.openCertWaqf` | Your waqf certificate | Sertifikat wakaf Anda |
| `giftPage.openGiftBack` | Give a gift too | Beri hadiah juga |
| `giftPage.openHello` | {name}, you have a gift | {name}, Anda mendapat hadiah |
| `giftPage.openName` | A donation at the value you choose | Donasi dengan nilai pilihan Anda |
| `giftPage.openNotYet` | Your gift is on its way and will reach you on time. | Hadiah Anda sedang dalam perjalanan dan akan tiba tepat waktu. |
| `giftPage.openNote` | Spent where the need is greatest | Disalurkan ke tempat yang paling membutuhkan |
| `giftPage.openProject` | See its impact | Lihat dampaknya |
| `giftPage.openShort` | A donation in their name | Donasi atas namanya |
| `giftPage.otherGifts` | Other gifts | Hadiah lainnya |
| `giftPage.otherValue` | Other value (USD) | Nilai lain (USD) |
| `giftPage.pattern` | Background pattern | Pola latar |
| `giftPage.payAndSend` | Continue to payment | Lanjut ke pembayaran |
| `giftPage.perMeter` | metre | meter |
| `giftPage.perShare` | share | saham |
| `giftPage.pickGift` | Choose the gift | Pilih hadiah |
| `giftPage.preview` | Admin preview: the page is hidden from visitors until it is enabled in the dashboard. | Pratinjau admin: halaman ini disembunyikan dari pengunjung sampai diaktifkan di dasbor. |
| `giftPage.readyMessage` | A ready message for the intention | Pesan siap pakai sesuai niat |
| `giftPage.recipientFallback` | Recipient's name | Nama penerima |
| `giftPage.recipientN` | Recipient {n} | Penerima {n} |
| `giftPage.remove` | Remove | Hapus |
| `giftPage.review.delivery` | Delivery | Pengiriman |
| `giftPage.review.each` | Per person | Per orang |
| `giftPage.review.gift` | Gift | Hadiah |
| `giftPage.review.intention` | Intention | Niat |
| `giftPage.sendTitle` | How and when should it arrive? | Bagaimana dan kapan hadiah ini sampai? |
| `giftPage.showAmount` | Show the gift's value on the back of the card and in the message | Tampilkan nilai hadiah di belakang kartu dan di pesan |
| `giftPage.sidesLabel` | Card sides | Sisi kartu |
| `giftPage.signature` | Signature | Tanda tangan |
| `giftPage.signaturePlaceholder` | e.g. your son Ahmad | mis. putramu Ahmad |
| `giftPage.size` | Size | Ukuran |
| `giftPage.sizes.l` | Large | Besar |
| `giftPage.sizes.m` | Medium | Sedang |
| `giftPage.sizes.s` | Small | Kecil |
| `giftPage.stepOf` | Step {n} of 4 · {name} | Langkah {n} dari 4 · {name} |
| `giftPage.steps.card` | Card | Kartu |
| `giftPage.steps.gift` | Gift | Hadiah |
| `giftPage.steps.intention` | Intention | Niat |
| `giftPage.steps.send` | Delivery | Pengiriman |
| `giftPage.stepsLabel` | Gift steps | Langkah hadiah |
| `giftPage.suggestedFor` | Best for {intention} | Paling cocok untuk {intention} |
| `giftPage.tabs.design` | Design | Desain |
| `giftPage.tabs.names` | Names | Nama |
| `giftPage.tabs.text` | Text | Teks |
| `giftPage.tabsLabel` | Customisation | Kustomisasi |
| `giftPage.themes.arabesque` | Arabesque | Arabeska |
| `giftPage.themes.calm` | Calm | Tenang |
| `giftPage.themes.dome` | Dome | Kubah |
| `giftPage.themes.floral` | Floral | Bunga |
| `giftPage.themes.ivory` | Ivory | Gading |
| `giftPage.themes.night` | Crescent | Bulan Sabit |
| `giftPage.themesLabel` | Card design | Desain kartu |
| `giftPage.time` | Time | Waktu |
| `giftPage.title` | Gift a charity to someone you love | Hadiahkan sedekah untuk orang yang Anda cintai |
| `giftPage.toWhom` | To whom? | Untuk siapa? |
| `giftPage.totalFor` | Total for {n} people | Total untuk {n} orang |
| `giftPage.valueLine` | Value: {amount} | Nilai: {amount} |
| `giftPage.valueTitle` | Gift value | Nilai hadiah |
| `giftPage.waqfAdjusted` | Waqf comes in shares and metres: your {value} becomes {total} ({count} {unit}), and the certificate is issued for that number. | Wakaf dihitung per saham dan meter: nilai {value} Anda menjadi {total} ({count} {unit}), dan sertifikat diterbitkan untuk jumlah tersebut. |
| `giftPage.waqfMeter` | Waqf metre | Meter wakaf |
| `giftPage.waqfMeterNote` | A full metre in an endowment in Jerusalem | Satu meter penuh dalam wakaf di Yerusalem |
| `giftPage.waqfShare` | Waqf share | Saham wakaf |
| `giftPage.waqfShareNote` | In the endowments of Jerusalem; its reward continues as long as the waqf | Dalam wakaf-wakaf di Yerusalem; pahalanya terus mengalir selama wakaf itu ada |
| `giftPage.whatsappNote` | A message with a link to the card | Pesan berisi tautan ke kartu |
| `giftPage.whatsappNumber` | WhatsApp number with country code | Nomor WhatsApp dengan kode negara |
| `giftPage.whenDate` | On a date and time I choose | Pada tanggal dan waktu yang saya pilih |
| `giftPage.whenLabel` | Delivery time | Waktu pengiriman |
| `giftPage.whenNote` | In your own time ({zone}) | Menurut waktu Anda ({zone}) |
| `giftPage.whenNow` | As soon as I pay | Segera setelah saya membayar |
| `giftPage.whenTitle` | When should it arrive? | Kapan hadiah ini sampai? |
| `giftPage.writeMessage` | Or write your own | Atau tulis pesan Anda sendiri |
| `homepage.bus` | Bus | Bus |
| `homepage.heroTitleAccent` | Al-Quds | Al-Quds |
| `homepage.kindSeminar` | Seminar | Seminar |
| `homepage.orgDescription` | Mercy for humanity. Lasting humanitarian work in the spirit of waqf. | Rahmat bagi kemanusiaan. Kerja kemanusiaan yang berkelanjutan dalam semangat wakaf. |
| `homepage.progIbadan` | Ibadan Lana | Ibadan Lana |
| `homepage.regionAqsa` | Al-Aqsa | Al-Aqsa |
| `homepage.regionGaza` | Gaza | Gaza |
| `homepage.regionQuds` | Al-Quds | Al-Quds |
| `homepage.storyGaza` | Gaza | Gaza |
| `homepage.verseCitation` | Al-Isrā 1 | Al-Isrā 1 |
| `navigation.about` | About | Tentang Kami |
| `navigation.account` | My account | Akun Saya |
| `navigation.bankAccounts` | Bank accounts | Rekening Bank |
| `navigation.cart` | Cart | Keranjang |
| `navigation.contact` | Contact us | Hubungi Kami |
| `navigation.groupDonate` | Giving | Berbagi |
| `navigation.groupFoundation` | Foundation | Yayasan |
| `navigation.ibadanProject` | ‘Ibādan Lanā | ‘Ibādan Lanā |
| `navigation.legal` | Legal | Legal |
| `navigation.menu` | Menu | Menu |
| `navigation.news` | Activities | Kegiatan |
| `navigation.privacy` | Privacy policy | Kebijakan Privasi |
| `navigation.projects` | Projects | Proyek |
| `navigation.waqf` | Waqf | Wakaf |
| `navigation.zakat` | Zakat | Zakat |
| `projects.allProjects` | All projects | Semua Proyek |
| `projects.catRamadan` | Ramadan | Ramadan |
| `projects.catalogueNavigation.gaza` | Gaza | Gaza |
| `projects.catalogueNavigation.ibadan` | Ibadan Lana | Ibadan Lana |
| `ramadan.amountTitle` | Daily amount | Jumlah harian |
| `ramadan.back` | Back | Kembali |
| `ramadan.barCaption` | {count, plural, one {# day} other {# days}} · total | {count, plural, one {# hari} other {# hari}} · total |
| `ramadan.calendarHint` | Tap any day to add or remove it, or to set its own amount. | Ketuk hari mana pun untuk menambah atau menghapusnya, atau untuk mengatur jumlahnya sendiri. |
| `ramadan.calendarTitle` | Ramadan {year} calendar | Kalender Ramadan {year} |
| `ramadan.cancel` | Cancel | Batal |
| `ramadan.cardHint` | Your bank will confirm the card with a code by text message. Nothing is charged now; charges start on your first chosen day. | Bank Anda akan mengonfirmasi kartu dengan kode melalui SMS. Tidak ada tagihan sekarang; penarikan dimulai pada hari pertama yang Anda pilih. |
| `ramadan.cardTitle` | Donation card | Kartu donasi |
| `ramadan.clearAll` | Clear all | Hapus semua |
| `ramadan.close` | Close | Tutup |
| `ramadan.completeCardHint` | Enter the card details and CVC and accept the terms to confirm | Masukkan detail kartu dan CVC, lalu setujui ketentuan untuk mengonfirmasi |
| `ramadan.confirm` | Confirm schedule | Konfirmasi jadwal |
| `ramadan.consent` | I agree to a $1 charge now to verify my card, then to my scheduled donations ({count} days, {total} in total) being charged to this card on their days. | Saya setuju ditarik $1 sekarang untuk verifikasi kartu, lalu donasi terjadwal saya ({count} hari, total {total}) ditarik dari kartu ini pada harinya masing-masing. |
| `ramadan.datesConfirmed` | Dates confirmed by the moon sighting | Tanggal telah dikonfirmasi melalui rukyat hilal |
| `ramadan.datesEstimated` | Dates are estimated and adjust automatically when the moon is sighted | Tanggal masih perkiraan dan akan disesuaikan otomatis saat hilal terlihat |
| `ramadan.dayAria` | Ramadan {day}, {date}, {amount} | Ramadan {day}, {date}, {amount} |
| `ramadan.dayTitle` | Ramadan {day} | Ramadan {day} |
| `ramadan.daysCount` | {count, plural, one {# day} other {# days}} | {count, plural, one {# hari} other {# hari}} |
| `ramadan.daysHint` | You can combine plans, such as Fridays and the last ten nights | Anda dapat menggabungkan beberapa rencana, misalnya hari Jumat dan sepuluh malam terakhir |
| `ramadan.daysTitle` | Giving days | Hari berdonasi |
| `ramadan.dollarNotice` | To verify your card we charge only $1 now, counted as a donation to the same projects. Your scheduled donations start in Ramadan as you chose. | Untuk memverifikasi kartu Anda, kami hanya menarik $1 sekarang, yang dihitung sebagai donasi untuk proyek yang sama. Donasi terjadwal Anda dimulai pada bulan Ramadan sesuai pilihan Anda. |
| `ramadan.doubleHint` | Twice the daily amount from 21 to 30 Ramadan | Dua kali jumlah harian dari 21 hingga 30 Ramadan |
| `ramadan.doubleTitle` | Double it in the last ten nights | Lipat gandakan di sepuluh malam terakhir |
| `ramadan.edit` | Edit | Ubah |
| `ramadan.errorGeneric` | We could not complete the schedule. Check the card details and try again. | Kami tidak dapat menyelesaikan penjadwalan. Periksa detail kartu dan coba lagi. |
| `ramadan.errorProjects` | One of the chosen projects is no longer available. Please review your projects. | Salah satu proyek yang dipilih sudah tidak tersedia. Silakan tinjau pilihan proyek Anda. |
| `ramadan.failedBody` | The bank did not confirm the card and nothing was charged. You can try again. | Bank tidak mengonfirmasi kartu dan tidak ada yang ditarik. Anda dapat mencoba lagi. |
| `ramadan.failedCta` | Try again | Coba lagi |
| `ramadan.failedTitle` | The schedule was not completed | Penjadwalan tidak selesai |
| `ramadan.firstCharge` | First donation | Donasi pertama |
| `ramadan.friday` | Friday | Jumat |
| `ramadan.hadithRef` | Bukhari and Muslim | Bukhari dan Muslim |
| `ramadan.hint27` | Laylat al-Qadr is sought in the odd nights of the last ten; many donors give more on the 27th night. | Lailatulqadar dicari pada malam-malam ganjil di sepuluh malam terakhir; banyak donatur memberi lebih pada malam ke-27. |
| `ramadan.homeBadge` | Ramadan {year} · starts in {days, plural, one {# day} other {# days}} | Ramadan {year} · dimulai dalam {days, plural, one {# hari} other {# hari}} |
| `ramadan.homeBadgeNow` | Ramadan {year} | Ramadan {year} |
| `ramadan.homeBannerAccent` | now | sekarang |
| `ramadan.homeBannerText` | Choose the days and the amount once; your donation goes out automatically every day after Fajr or before Maghrib. | Pilih hari dan jumlahnya sekali saja; donasi Anda tersalurkan otomatis setiap hari setelah Subuh atau sebelum Magrib. |
| `ramadan.homeBannerTitle` | Schedule your giving for all of Ramadan | Jadwalkan sedekah Anda untuk sepanjang Ramadan |
| `ramadan.homeHow` | How it works | Cara kerjanya |
| `ramadan.homePoint1` | Choose your days | Pilih hari Anda |
| `ramadan.homePoint1Desc` | All of Ramadan, Fridays, the last ten nights or chosen days | Sepanjang Ramadan, hari Jumat, sepuluh malam terakhir, atau hari pilihan |
| `ramadan.homePoint2` | Make it yours | Sesuaikan sendiri |
| `ramadan.homePoint2Desc` | Give more on the 27th night or on Fridays | Berikan lebih banyak pada malam ke-27 atau hari Jumat |
| `ramadan.homePoint3` | Given automatically | Tersalurkan otomatis |
| `ramadan.homePoint3Desc` | After Fajr or before Maghrib in your city, for the projects you choose | Setelah Subuh atau sebelum Magrib di kota Anda, untuk proyek pilihan Anda |
| `ramadan.homeSectionAccent` | scheduled ahead | terjadwal sejak awal |
| `ramadan.homeSectionBadge` | New · Ramadan {year} | Baru · Ramadan {year} |
| `ramadan.homeSectionCta` | Schedule your giving | Jadwalkan sedekah Anda |
| `ramadan.homeSectionText` | Plan the whole month's giving in two minutes, and we make each donation on its day. | Rencanakan sedekah sebulan penuh dalam dua menit, dan kami salurkan setiap donasi pada harinya. |
| `ramadan.homeSectionTitle` | Ramadan giving, | Sedekah Ramadan, |
| `ramadan.homeStart` | Start scheduling | Mulai menjadwalkan |
| `ramadan.homeStartsOn` | Ramadan is expected to start on {date} | Ramadan diperkirakan dimulai pada {date} |
| `ramadan.intentTitle` | Intention | Niat |
| `ramadan.intent_other` | For someone else | Untuk orang lain |
| `ramadan.intent_parents` | For my parents | Untuk orang tua saya |
| `ramadan.intent_self` | For myself | Untuk diri saya |
| `ramadan.introBody` | Set your donations for the whole of Ramadan in advance. They are made automatically on the days and at the times you choose, for the projects you select. | Atur donasi Anda untuk sepanjang Ramadan sejak awal. Donasi dilakukan otomatis pada hari dan waktu yang Anda pilih, untuk proyek yang Anda tentukan. |
| `ramadan.introTitle` | Ramadan giving schedule | Jadwal sedekah Ramadan |
| `ramadan.lastCharge` | Last donation | Donasi terakhir |
| `ramadan.mapAria` | Donations scheduled on {count} of 30 days | Donasi dijadwalkan pada {count} dari 30 hari |
| `ramadan.mapTitle` | Donations across the month | Donasi sepanjang bulan |
| `ramadan.metaDescription` | Set your Ramadan donations for the whole month in advance; they go out automatically on the days and at the times you choose. | Atur donasi Ramadan Anda untuk sebulan penuh sejak awal; donasi tersalurkan otomatis pada hari dan waktu yang Anda pilih. |
| `ramadan.metaTitle` | Schedule your Ramadan giving | Jadwalkan sedekah Ramadan Anda |
| `ramadan.next` | Next | Berikutnya |
| `ramadan.notScheduled` | not scheduled | tidak dijadwalkan |
| `ramadan.onBehalfLabel` | Their name (shown in the confirmation messages) | Nama mereka (ditampilkan di pesan konfirmasi) |
| `ramadan.otherAmount` | Other amount (USD) | Jumlah lain (USD) |
| `ramadan.plan_all` | All of Ramadan | Sepanjang Ramadan |
| `ramadan.plan_all_desc` | A donation every day of the month | Donasi setiap hari sepanjang bulan |
| `ramadan.plan_custom` | Choose the days myself on the calendar | Saya pilih sendiri harinya di kalender |
| `ramadan.plan_fridays` | Ramadan Fridays | Jumat di bulan Ramadan |
| `ramadan.plan_fridays_desc` | Every Friday of the month | Setiap hari Jumat dalam bulan ini |
| `ramadan.plan_last10` | The last ten nights | Sepuluh malam terakhir |
| `ramadan.plan_last10_desc` | From the 21st to the 30th | Dari tanggal 21 hingga 30 |
| `ramadan.plan_witr` | The odd nights | Malam-malam ganjil |
| `ramadan.plan_witr_desc` | Nights 21, 23, 25, 27, 29 | Malam ke-21, 23, 25, 27, 29 |
| `ramadan.previewBadge` | Team preview · not published | Pratinjau tim · belum dipublikasikan |
| `ramadan.projectsTitle` | Projects and intention | Proyek dan niat |
| `ramadan.rDaily` | Daily amount | Jumlah harian |
| `ramadan.rDays` | Days | Hari |
| `ramadan.rProject` | Project | Proyek |
| `ramadan.rProjects` | Projects | Proyek |
| `ramadan.remindHint` | A confirmation for each donation and a final report at the end of the month | Konfirmasi untuk setiap donasi dan laporan akhir di penghujung bulan |
| `ramadan.remindTitle` | WhatsApp message with each donation | Pesan WhatsApp untuk setiap donasi |
| `ramadan.removeDay` | Remove day | Hapus hari |
| `ramadan.reviewTitle` | Review your schedule | Tinjau jadwal Anda |
| `ramadan.saveDay` | Save day | Simpan hari |
| `ramadan.signInToConfirm` | Sign in to confirm the schedule | Masuk untuk mengonfirmasi jadwal |
| `ramadan.slot_fajr` | After Fajr | Setelah Subuh |
| `ramadan.slot_maghrib` | Before Maghrib | Sebelum Magrib |
| `ramadan.splitNote` | The daily amount is shared equally between {count} projects | Jumlah harian dibagi rata ke {count} proyek |
| `ramadan.stepCalendar` | Calendar | Kalender |
| `ramadan.stepDays` | Days | Hari |
| `ramadan.stepOf` | Step {step} of {total} · {name} | Langkah {step} dari {total} · {name} |
| `ramadan.stepProjects` | Projects | Proyek |
| `ramadan.stepReview` | Review | Tinjau |
| `ramadan.stepsLabel` | Scheduling steps | Langkah penjadwalan |
| `ramadan.successBody` | Your card was confirmed without any charge. Your donations will go out on their dates; you will find the schedule in your account. | Kartu Anda telah dikonfirmasi tanpa biaya. Donasi Anda akan tersalurkan pada tanggalnya; jadwalnya dapat Anda lihat di akun Anda. |
| `ramadan.successCta` | View my schedule | Lihat jadwal saya |
| `ramadan.successTitle` | Your Ramadan giving is scheduled | Sedekah Ramadan Anda telah dijadwalkan |
| `ramadan.summaryTitle` | Schedule summary | Ringkasan jadwal |
| `ramadan.timeNote` | In your city's local time ({city}); Fajr and Maghrib are calculated each day | Menurut waktu setempat kota Anda ({city}); waktu Subuh dan Magrib dihitung setiap hari |
| `ramadan.timeTitle` | Daily donation time | Waktu donasi harian |
| `ramadan.title` | Ramadan giving schedule | Jadwal sedekah Ramadan |
| `ramadan.totalLabel` | Total scheduled donations | Total donasi terjadwal |
| `ramadan.verseRef` | Al-Baqarah 2:185 | Al-Baqarah 2:185 |
| `ramadan.witrNight` | Odd night | Malam ganjil |
| `transferReceipt.bank` | Bank | Bank |
| `transferReceipt.stepTransfer` | Transfer | Transfer |
| `volunteer.bioLabel` | About Your Experience | Tentang Pengalaman Anda |
| `volunteer.countryLabel` | Country | Negara |
| `volunteer.errorValidation` | Check your name and email address before sending. | Periksa nama dan alamat email Anda sebelum mengirim. |
| `volunteer.formTitle` | Volunteering Form | Formulir Relawan |
| `volunteer.heroSubtitle` | Our field team in Al-Quds and Gaza depends on trusted volunteers. Choose your area and share your time and expertise with us. | Tim lapangan kami di Al-Quds dan Gaza bergantung pada relawan tepercaya. Pilih bidang Anda dan bagikan waktu serta keahlian Anda bersama kami. |
| `volunteer.heroTitle` | Volunteer With Us | Jadi Relawan Bersama Kami |
| `volunteer.receivedNote` | The "{field}" team will review your application and contact you by email shortly. | Tim "{field}" akan meninjau lamaran Anda dan segera menghubungi Anda melalui email. |
| `volunteer.track1Text` | Translating content and reports between Arabic, Turkish and English. | Menerjemahkan konten dan laporan antara bahasa Arab, Turki, dan Inggris. |
| `volunteer.track1Title` | Translation | Penerjemahan |
| `volunteer.track2Text` | Photography, writing, and running the social media accounts. | Fotografi, penulisan, dan pengelolaan akun media sosial. |
| `volunteer.track2Title` | Media and Content | Media dan Konten |
| `volunteer.track3Text` | Technical support and development for the website and internal systems. | Dukungan teknis dan pengembangan untuk situs web dan sistem internal. |
| `volunteer.track3Title` | Technology | Teknologi |
| `volunteer.track4Text` | Administrative and technical work done from anywhere in the world. | Pekerjaan administratif dan teknis yang dikerjakan dari mana saja di dunia. |
| `volunteer.track4Title` | Remote Support | Dukungan Jarak Jauh |
| `volunteer.track5Text` | Representing the association officially in your country and following up its activities and donors there. | Mewakili lembaga secara resmi di negara Anda serta menindaklanjuti kegiatan dan donaturnya di sana. |
| `volunteer.track5Title` | Association Representative in Your Country | Perwakilan Lembaga di Negara Anda |

</details>

## pt — Portuguese (Brazil) (510)

- Brazilian Portuguese: existing European-Portuguese strings for navigation/common keys were converted ("Minha conta", "Fale conosco"); the rest of the bundle may still be European Portuguese — align it.
- `common.bookletTagFoundation`, `volunteer.track5*` use «Fundação» (the English says "association").
- `giftPage.occasions.memory.*` prayers use the masculine form.
- "$1" written «US$ 1»; `giftPage.andOthers` reorders the number («{name} e mais {n}»).

<details><summary>All 510 strings</summary>

| Key | English | Portuguese (Brazil) |
|---|---|---|
| `CardGive.hadithSource` | Hadith · Bukhari & Muslim | Hadith · Bukhari e Muslim |
| `CartSheet.item` | item | item |
| `CartSheet.subtotal` | Subtotal | Subtotal |
| `CartSheet.total` | Total | Total |
| `Concierge.waqf_title` | Waqf | Waqf |
| `Concierge.zakat_title` | Zakat | Zakat |
| `ContactUs.phonePlaceholder` | +90 XXX XXX XX XX | +90 XXX XXX XX XX |
| `DonationDialog.securityCodePlaceholder` | CVV | CVV |
| `DonationDialog.total` | Total | Total |
| `DonationFailed.errors.authenticationFailed.fix` | Make sure your phone is reachable, then retry. Have the bank's 3DS app ready before you tap retry. | Verifique se o seu celular está acessível e tente novamente. Deixe o aplicativo 3DS do banco à mão antes de tocar em tentar novamente. |
| `DonationFailed.errors.authenticationFailed.reason` | Your bank's 3-D Secure verification didn't go through. This usually means the SMS/app code was wrong or timed out. | A verificação 3-D Secure do seu banco não foi concluída. Geralmente isso significa que o código do SMS/aplicativo estava errado ou expirou. |
| `DonationFailed.errors.authenticationFailed.title` | 3-D Secure check failed | Falha na verificação 3-D Secure |
| `DonationFailed.errors.cardDeclined.fix` | Try another card, or contact your bank to find out why it was blocked. | Tente outro cartão ou entre em contato com o seu banco para saber por que ele foi bloqueado. |
| `DonationFailed.errors.cardDeclined.reason` | Your card issuer refused this transaction. This is the bank's call, not ours  they don't always share the exact reason. | O emissor do seu cartão recusou esta transação. A decisão é do banco, não nossa, e nem sempre ele informa o motivo exato. |
| `DonationFailed.errors.cardDeclined.title` | Your bank declined the card | Seu banco recusou o cartão |
| `DonationFailed.errors.commonTips.tipCheckBalance` | Make sure your card has enough balance for the donation amount. | Verifique se o seu cartão tem saldo suficiente para o valor da doação. |
| `DonationFailed.errors.commonTips.tipContactBank` | Call your bank to ask why the payment was blocked. | Ligue para o seu banco e pergunte por que o pagamento foi bloqueado. |
| `DonationFailed.errors.commonTips.tipRetry` | Try the same card again  temporary errors usually clear within a few minutes. | Tente o mesmo cartão novamente: erros temporários costumam se resolver em poucos minutos. |
| `DonationFailed.errors.commonTips.tipUseAnotherCard` | Try a different card or payment method. | Tente outro cartão ou outra forma de pagamento. |
| `DonationFailed.errors.commonTips.tipUseTransfer` | Use the bank transfer option below  it always works. | Use a opção de transferência bancária abaixo: ela sempre funciona. |
| `DonationFailed.errors.currencyNotSupported.fix` | Switch the currency from the top-right of the site, or use a card that supports international payments. | Altere a moeda no canto superior direito do site ou use um cartão que aceite pagamentos internacionais. |
| `DonationFailed.errors.currencyNotSupported.reason` | Your card can't process payments in the donation currency. | Seu cartão não consegue processar pagamentos na moeda da doação. |
| `DonationFailed.errors.currencyNotSupported.title` | Currency not supported by your card | Moeda não aceita pelo seu cartão |
| `DonationFailed.errors.doNotHonor.fix` | Call the number on the back of your card and ask them to approve this charity donation, then retry. | Ligue para o número no verso do seu cartão, peça que aprovem esta doação beneficente e tente novamente. |
| `DonationFailed.errors.doNotHonor.reason` | Your bank refused the transaction without telling us exactly why. This is often a fraud-prevention block on cross-border donations. | Seu banco recusou a transação sem nos dizer exatamente o motivo. Muitas vezes é um bloqueio antifraude para doações internacionais. |
| `DonationFailed.errors.doNotHonor.title` | Generic decline by your bank | Recusa genérica do seu banco |
| `DonationFailed.errors.expiredCard.fix` | Switch to a valid card. Your bank can issue a replacement if needed. | Use um cartão válido. Seu banco pode emitir um novo, se necessário. |
| `DonationFailed.errors.expiredCard.reason` | The card you used is past its expiry date. Banks won't process payments on expired cards. | O cartão usado já passou da data de validade. Os bancos não processam pagamentos com cartões vencidos. |
| `DonationFailed.errors.expiredCard.title` | The card has expired | O cartão está vencido |
| `DonationFailed.errors.fraudSuspected.fix` | Call the number on the back of your card, confirm it's really you, and ask them to whitelist this merchant. | Ligue para o número no verso do seu cartão, confirme que é você mesmo e peça que liberem este estabelecimento. |
| `DonationFailed.errors.fraudSuspected.reason` | Your bank's fraud system flagged the donation. Charity donations from a new merchant can trigger this  it's a false positive most of the time. | O sistema antifraude do seu banco sinalizou a doação. Doações a um novo estabelecimento beneficente podem causar isso; na maioria das vezes é um falso positivo. |
| `DonationFailed.errors.fraudSuspected.title` | Blocked as suspected fraud | Bloqueado por suspeita de fraude |
| `DonationFailed.errors.generic.fix` | Try again, switch to a different card, or use the bank transfer option below. | Tente novamente, use outro cartão ou escolha a opção de transferência bancária abaixo. |
| `DonationFailed.errors.generic.reason` | Something stopped the payment from completing. We weren't given a specific reason. | Algo impediu a conclusão do pagamento. Não recebemos um motivo específico. |
| `DonationFailed.errors.generic.title` | Payment didn't go through | O pagamento não foi concluído |
| `DonationFailed.errors.incorrectNumber.fix` | Re-enter the 16-digit card number carefully and try again. | Digite novamente com atenção o número de 16 dígitos do cartão e tente outra vez. |
| `DonationFailed.errors.incorrectNumber.reason` | The card number we sent didn't match a valid card at your bank. | O número de cartão enviado não corresponde a um cartão válido no seu banco. |
| `DonationFailed.errors.incorrectNumber.title` | The card number looks wrong | O número do cartão parece incorreto |
| `DonationFailed.errors.insufficientFunds.fix` | Top up your card, lower the donation amount, or try a different card. | Recarregue seu cartão, reduza o valor da doação ou tente outro cartão. |
| `DonationFailed.errors.insufficientFunds.reason` | Your bank reported that the card doesn't have enough balance to complete this donation. | Seu banco informou que o cartão não tem saldo suficiente para concluir esta doação. |
| `DonationFailed.errors.insufficientFunds.title` | Insufficient funds | Saldo insuficiente |
| `DonationFailed.errors.invalidCvc.fix` | Double-check the security code on the back of your card and try again. | Confira o código de segurança no verso do seu cartão e tente novamente. |
| `DonationFailed.errors.invalidCvc.reason` | The 3- or 4-digit CVV/CVC didn't match what your bank has on file. | O CVV/CVC de 3 ou 4 dígitos não corresponde ao registrado pelo seu banco. |
| `DonationFailed.errors.invalidCvc.title` | The security code (CVV) was wrong | O código de segurança (CVV) está incorreto |
| `DonationFailed.errors.issuerUnavailable.fix` | Wait a few minutes and try again, or use a different card from another bank. | Aguarde alguns minutos e tente novamente, ou use um cartão de outro banco. |
| `DonationFailed.errors.issuerUnavailable.reason` | Your card issuer's payment system is temporarily down or unreachable. | O sistema de pagamentos do emissor do seu cartão está temporariamente fora do ar ou inacessível. |
| `DonationFailed.errors.issuerUnavailable.title` | Your bank's system is unavailable | O sistema do seu banco está indisponível |
| `DonationFailed.errors.limitExceeded.fix` | Lower the donation amount, wait until tomorrow, or try a different card. | Reduza o valor da doação, espere até amanhã ou tente outro cartão. |
| `DonationFailed.errors.limitExceeded.reason` | Your card's daily spend limit or transaction count for the month has been exceeded. | O limite diário de gastos do seu cartão ou o número de transações do mês foi excedido. |
| `DonationFailed.errors.limitExceeded.title` | Daily or monthly limit reached | Limite diário ou mensal atingido |
| `DonationFailed.errors.lostOrStolen.fix` | Contact your bank for a replacement, then try a different card here. | Peça um novo cartão ao seu banco e, enquanto isso, tente outro cartão aqui. |
| `DonationFailed.errors.lostOrStolen.reason` | Your bank flagged this card as lost or stolen and won't allow new payments on it. | Seu banco marcou este cartão como perdido ou roubado e não permite novos pagamentos com ele. |
| `DonationFailed.errors.lostOrStolen.title` | Card reported lost or stolen | Cartão informado como perdido ou roubado |
| `DonationFailed.errors.networkError.fix` | Check your internet connection, then retry. The exact same card will most likely succeed. | Verifique sua conexão com a internet e tente novamente. É muito provável que o mesmo cartão funcione. |
| `DonationFailed.errors.networkError.reason` | We couldn't reach the bank to process the payment. This is almost always a transient network issue. | Não conseguimos contatar o banco para processar o pagamento. Quase sempre é uma falha de rede passageira. |
| `DonationFailed.errors.networkError.title` | Connection problem | Problema de conexão |
| `DonationFailed.errors.processingError.fix` | Wait a minute and retry. Most processing errors clear by themselves. | Aguarde um minuto e tente novamente. A maioria dos erros de processamento se resolve sozinha. |
| `DonationFailed.errors.processingError.reason` | The payment didn't go through, but it's not a problem with your card  something on the bank's side glitched. | O pagamento não foi concluído, mas o problema não é o seu cartão: houve uma falha do lado do banco. |
| `DonationFailed.errors.processingError.title` | Temporary processing error | Erro temporário de processamento |
| `DonationFailed.howToFixTitle` | How to fix it | Como resolver |
| `DonationFailed.loading` | Looking up your donation… | Buscando sua doação… |
| `DonationFailed.noDonation.cta` | Browse projects | Ver projetos |
| `DonationFailed.noDonation.description` | We couldn't find the failed donation. You can start a new donation from any of our projects. | Não encontramos a doação que falhou. Você pode iniciar uma nova doação em qualquer um dos nossos projetos. |
| `DonationFailed.noDonation.title` | Pick a project to support | Escolha um projeto para apoiar |
| `DonationFailed.rawCodeLabel` | Code | Código |
| `DonationFailed.rawMessageToggle` | Technical details from the bank | Detalhes técnicos do banco |
| `DonationFailed.reassurance` | You haven't been charged for the attempt. Let's get this fixed. | Você não foi cobrado por esta tentativa. Vamos resolver isso. |
| `DonationFailed.retry.amountLabel` | Amount | Valor |
| `DonationFailed.retry.cta` | Retry donation now | Tentar a doação agora |
| `DonationFailed.retry.ctaMonthly` | Continue to monthly checkout | Continuar para o checkout mensal |
| `DonationFailed.retry.description` | One tap retries the exact same donation through our secure checkout  no need to re-enter the details. | Com um toque, repetimos exatamente a mesma doação pelo nosso checkout seguro, sem precisar digitar os dados de novo. |
| `DonationFailed.retry.failed` | We couldn't restart your donation. Please try again or use the bank transfer below. | Não foi possível reiniciar sua doação. Tente novamente ou use a transferência bancária abaixo. |
| `DonationFailed.retry.monthly` | Monthly | Mensal |
| `DonationFailed.retry.moreItems` | +{count} more project(s) | +{count} projeto(s) a mais |
| `DonationFailed.retry.oneTime` | One-time | Única |
| `DonationFailed.retry.payforHint` | Please re-enter your card on the campaign page to complete the donation. | Digite novamente os dados do seu cartão na página da campanha para concluir a doação. |
| `DonationFailed.retry.perMonth` | / month | / mês |
| `DonationFailed.retry.securedBy` | Secure checkout powered by Stripe. | Checkout seguro com tecnologia Stripe. |
| `DonationFailed.retry.title` | Try this donation again | Tente esta doação novamente |
| `DonationFailed.severityHard` | Bank declined | Recusado pelo banco |
| `DonationFailed.severitySoft` | Card issue | Problema no cartão |
| `Gift.emailOpenCta` | Open your gift | Abra seu presente |
| `Profile.account.addressTitle` | Address | Endereço |
| `Profile.account.namePlaceholder` | Your name | Seu nome |
| `Profile.avatar.change` | Change photo | Alterar foto |
| `Profile.avatar.failed` | Could not update your photo | Não foi possível atualizar sua foto |
| `Profile.avatar.notImage` | Please pick an image file | Escolha um arquivo de imagem |
| `Profile.avatar.remove` | Remove photo | Remover foto |
| `Profile.avatar.removed` | Profile photo removed | Foto de perfil removida |
| `Profile.avatar.tooLarge` | Image must be smaller than 2 MB | A imagem deve ter menos de 2 MB |
| `Profile.avatar.updated` | Profile photo updated | Foto de perfil atualizada |
| `Profile.countryPicker.noResults` | No countries match your search | Nenhum país corresponde à sua busca |
| `Profile.countryPicker.none` | Not specified | Não informado |
| `Profile.countryPicker.search` | Search countries… | Buscar países… |
| `Profile.countryPicker.title` | Choose your country | Escolha seu país |
| `Profile.donations.referenceShort` | Ref. | Ref. |
| `Profile.donations.status` | Status | Status |
| `Profile.donations.total` | Total | Total |
| `Profile.impact.acrossDonations` | across {count} donation(s) | em {count} doação(ões) |
| `Profile.impact.acrossSubs` | across {count} subscription(s) | em {count} assinatura(s) |
| `Profile.impact.badgesEarned` | {count} badge(s) earned | {count} selo(s) conquistado(s) |
| `Profile.impact.badgesHint` | View your badges on the homepage donor board | Veja seus selos no painel de doadores da página inicial |
| `Profile.impact.distinctCampaigns` | Distinct projects you've supported | Projetos diferentes que você apoiou |
| `Profile.impact.lastDonation` | Last donation | Última doação |
| `Profile.impact.monthlyMrr` | Monthly giving | Doação mensal |
| `Profile.impact.monthsStreak` | {count} month(s) in a row | {count} mês(es) seguido(s) |
| `Profile.impact.noStreak` | Start a streak | Comece uma sequência |
| `Profile.impact.streak` | Streak | Sequência |
| `Profile.impact.supportedCampaigns` | Supported projects | Projetos apoiados |
| `Profile.impact.totalGiven` | Total given | Total doado |
| `Profile.nav.settingsDesc` | Security, password and notification preferences | Segurança, senha e preferências de notificação |
| `Profile.password.cancel` | Cancel | Cancelar |
| `Profile.password.change` | Change password | Alterar senha |
| `Profile.password.confirmLabel` | Confirm new password | Confirme a nova senha |
| `Profile.password.currentLabel` | Current password | Senha atual |
| `Profile.password.descSet` | Your account is protected with a password. You can change it any time. | Sua conta está protegida por senha. Você pode alterá-la a qualquer momento. |
| `Profile.password.descUnset` | You signed in with a social provider. Set a password to also sign in with email. | Você entrou com uma rede social. Defina uma senha para também entrar com e-mail. |
| `Profile.password.errorMinLength` | Password must be at least 8 characters | A senha deve ter pelo menos 8 caracteres |
| `Profile.password.errorMismatch` | New passwords do not match | As novas senhas não coincidem |
| `Profile.password.failed` | Could not update your password | Não foi possível atualizar sua senha |
| `Profile.password.hide` | Hide password | Ocultar senha |
| `Profile.password.hint` | At least 8 characters. Mix letters, numbers and a symbol for a strong password. | Pelo menos 8 caracteres. Combine letras, números e um símbolo para uma senha forte. |
| `Profile.password.label` | Password | Senha |
| `Profile.password.newLabel` | New password | Nova senha |
| `Profile.password.save` | Save password | Salvar senha |
| `Profile.password.set` | Set a password | Definir senha |
| `Profile.password.show` | Show password | Mostrar senha |
| `Profile.password.strengthStrong` | Strong | Forte |
| `Profile.password.strengthWeak` | Weak | Fraca |
| `Profile.password.success` | Password updated | Senha atualizada |
| `Profile.settings.securityTitle` | Security & password | Segurança e senha |
| `Profile.support.bodyHint` | {remaining} characters remaining | {remaining} caracteres restantes |
| `Profile.support.bodyLabel` | Your message | Sua mensagem |
| `Profile.support.bodyPlaceholder` | Tell us what's going on… | Conte-nos o que está acontecendo… |
| `Profile.support.errorMin` | Message must be at least 3 characters | A mensagem deve ter pelo menos 3 caracteres |
| `Profile.support.failed` | Could not send your message | Não foi possível enviar sua mensagem |
| `Profile.support.historyEmpty` | You haven't sent any support messages yet. | Você ainda não enviou nenhuma mensagem de suporte. |
| `Profile.support.historySubtitle` | The last 50 messages you've sent through this form. | As últimas 50 mensagens que você enviou por este formulário. |
| `Profile.support.historyTitle` | Your previous requests | Suas solicitações anteriores |
| `Profile.support.newSubtitle` | Our team will get back to you by email. | Nossa equipe responderá por e-mail. |
| `Profile.support.newTitle` | Open a support request | Abrir uma solicitação de suporte |
| `Profile.support.sent` | Your message was sent | Sua mensagem foi enviada |
| `Profile.support.subjectLabel` | Topic | Assunto |
| `Profile.support.subjects.CAMPAIGN_SUPPORT` | Project / campaign question | Dúvida sobre projeto / campanha |
| `Profile.support.subjects.COMPLAINT` | Complaint | Reclamação |
| `Profile.support.subjects.DONATION_ISSUE` | Donation issue | Problema com doação |
| `Profile.support.subjects.GENERAL` | General | Geral |
| `Profile.support.subjects.PARTNERSHIP` | Partnership | Parceria |
| `Profile.support.subjects.VOLUNTEERING` | Volunteering | Voluntariado |
| `Profile.support.submit` | Send request | Enviar solicitação |
| `Profile.toast.notificationsUpdated` | Notification preferences saved | Preferências de notificação salvas |
| `ProjectShares.countWithUnit` | {count} {unit} | {count} {unit} |
| `SharePopup.twitter` | Twitter | Twitter |
| `achievements.programsKpi1` | Meals and parcels delivered | Refeições e cestas entregues |
| `achievements.programsKpi2` | Litres of water and distribution points | Litros de água e pontos de distribuição |
| `achievements.programsKpi3` | Families equipped | Famílias equipadas |
| `achievements.programsKpi4` | Students continuing their education | Estudantes que continuam seus estudos |
| `achievements.programsKpi5` | Homes restored and families still in place | Casas restauradas e famílias que permanecem em suas terras |
| `achievements.programsKpi6` | Medical cases supported | Casos médicos apoiados |
| `achievements.secSocial` | Social | Social |
| `achievements.secWaqf` | Awqaf | Awqaf |
| `achievements.v1Who` | Umm Muhammad | Umm Muhammad |
| `achievements.v2Who` | Abu Ahmad | Abu Ahmad |
| `achievements.v3Where` | Gaza | Gaza |
| `achievements.v4Where` | Al-Quds · Silwan | Al-Quds · Silwan |
| `achievements.v4Who` | Abu Laith | Abu Laith |
| `blog.cta.dhulhijjah.eyebrow` | Qurbani | Qurbani |
| `blog.cta.dhulhijjah.secondary` | Zakat | Zakat |
| `cart.cardOnBankPage` | You will enter your card details securely on the bank’s own payment page after you continue. | Depois de continuar, você digitará os dados do seu cartão com segurança na própria página de pagamento do banco. |
| `cart.cardUnavailable` | Card payment is temporarily unavailable. Please use bank transfer or PayPal. | O pagamento com cartão está temporariamente indisponível. Use transferência bancária ou PayPal. |
| `cart.total` | Total | Total |
| `cart.totalForCurrency` | Total · {currency} | Total · {currency} |
| `cart.typeWaqf` | Waqf | Waqf |
| `cart.typeZakat` | Zakat | Zakat |
| `certificates.rcpColItem` | Item | Item |
| `common.addToCart` | Add to cart | Adicionar ao carrinho |
| `common.bookletFormatPdf` | Booklet · PDF | Livreto · PDF |
| `common.bookletIsharatSummary` | A reading of the Qur'anic signs concerning the Children of Israel and the qualities of those raised against them, in a plain, foundational style. | Uma leitura dos sinais corânicos sobre os Filhos de Israel e as qualidades daqueles que se levantarão contra eles, em estilo simples e introdutório. |
| `common.bookletLanguageArabic` | In Arabic | Em árabe |
| `common.bookletTagFoundation` | Association Publication | Publicação da Fundação |
| `common.donateNow` | Donate now | Doe agora |
| `common.oneTime` | One-time | Única |
| `common.qurbani` | Qurbani | Qurbani |
| `common.raised` | raised | arrecadado |
| `common.readBooklet` | Read the Booklet | Ler o livreto |
| `common.total` | Total | Total |
| `email.waqf.eyebrow` | Waqf | Waqf |
| `email.zakat.eyebrow` | Zakat | Zakat |
| `giftPage.aboutGift` | About this gift | Sobre este presente |
| `giftPage.addRecipient` | + Gift another person with the same card | + Presentear outra pessoa com o mesmo cartão |
| `giftPage.allGifts` | Gifts | Presentes |
| `giftPage.andOthers` | {name} and {n} others | {name} e mais {n} |
| `giftPage.anonymous` | Gift as "A well-wisher" | Presentear como "Um benfeitor" |
| `giftPage.anonymousName` | A well-wisher | Um benfeitor |
| `giftPage.anonymousNote` | Your name and signature are not shown | Seu nome e sua assinatura não serão exibidos |
| `giftPage.back` | Back | Voltar |
| `giftPage.backNote` | It reaches its purpose in full; they receive a message and a gift certificate in their name. | Chega integralmente ao seu destino; a pessoa recebe uma mensagem e um certificado de presente em seu nome. |
| `giftPage.backNoteWaqf` | A waqf in their name in Jerusalem, its reward continuing for them; they receive the waqf certificate in their name. | Um waqf em nome da pessoa em Jerusalém, cuja recompensa continua para ela; ela recebe o certificado de waqf em seu nome. |
| `giftPage.backNumber` | The gift number is issued once it is complete | O número do presente é emitido quando ele for concluído |
| `giftPage.backSide` | Back | Verso |
| `giftPage.badge` | Gifts | Presentes |
| `giftPage.badgeGift` | Gift certificate | Certificado de presente |
| `giftPage.badgeWaqf` | Waqf certificate | Certificado de waqf |
| `giftPage.cardFrom` | From: | De: |
| `giftPage.cardTitle` | Design the card | Crie o cartão |
| `giftPage.cardWishes` | With sincere prayers | Com sinceras preces |
| `giftPage.channelsLabel` | Delivery methods | Formas de entrega |
| `giftPage.chooseChannels` | Choose one way or both | Escolha uma forma ou as duas |
| `giftPage.color` | Colour | Cor |
| `giftPage.colorN` | Colour {n} | Cor {n} |
| `giftPage.date` | Date | Data |
| `giftPage.emailNote` | With the card and the certificate | Com o cartão e o certificado |
| `giftPage.errors.amount` | Choose the gift's value | Escolha o valor do presente |
| `giftPage.errors.channel` | Choose WhatsApp, email or both | Escolha WhatsApp, e-mail ou ambos |
| `giftPage.errors.date` | Choose a time at least 5 minutes from now and within a year | Escolha um horário com pelo menos 5 minutos a partir de agora e dentro de um ano |
| `giftPage.errors.email` | {name}'s email address is not valid | O endereço de e-mail de {name} não é válido |
| `giftPage.errors.generic` | The gift could not be added to the basket. Check the details and try again. | Não foi possível adicionar o presente ao carrinho. Confira os dados e tente novamente. |
| `giftPage.errors.gift` | Choose the gift | Escolha o presente |
| `giftPage.errors.name` | Write the recipient's name | Escreva o nome do destinatário |
| `giftPage.errors.phone` | {name}'s WhatsApp number is not valid; include the country code | O número de WhatsApp de {name} não é válido; inclua o código do país |
| `giftPage.font` | Font | Fonte |
| `giftPage.fonts.modern` | Modern | Moderna |
| `giftPage.fonts.naskh` | Naskh | Naskh |
| `giftPage.fonts.ruqaa` | Ruqaa | Ruqaa |
| `giftPage.front` | Front | Frente |
| `giftPage.giftTitle` | Choose the gift | Escolha o presente |
| `giftPage.giftValue` | Gift value | Valor do presente |
| `giftPage.headlineOwn` | My own headline | Meu próprio título |
| `giftPage.headlinePlaceholder` | e.g. To my dear mother | ex.: Para minha querida mãe |
| `giftPage.headlineTitle` | Headline | Título |
| `giftPage.heroSub` | For a joy, a prayer for recovery, or an ongoing charity for a loved one who passed: choose the intention and value, we suggest the right gift, then you design its card and it reaches them with a message and a certificate in their name. | Por uma alegria, uma prece pela cura ou uma caridade contínua por um ente querido que partiu: escolha a intenção e o valor, nós sugerimos o presente ideal, e você cria o cartão, que chega com uma mensagem e um certificado em nome da pessoa. |
| `giftPage.heroTitle` | A donation in their name, and a card that lasts | Uma doação em nome dela e um cartão que fica para sempre |
| `giftPage.intentionSub` | Choose your intention and the gift's value; we then suggest the right gift. | Escolha sua intenção e o valor do presente; depois sugerimos o presente ideal. |
| `giftPage.intentionTitle` | What is your intention? | Qual é a sua intenção? |
| `giftPage.layout` | Layout | Layout |
| `giftPage.layouts.center` | Centred | Centralizado |
| `giftPage.layouts.classic` | Classic | Clássico |
| `giftPage.layouts.minimal` | Simple | Simples |
| `giftPage.memoryKicker` | To Allah we belong and to Him we return | A Allah pertencemos e a Ele retornaremos |
| `giftPage.metaDescription` | A donation in the name of someone you love, with the intention you choose and a designed card sent by WhatsApp or email, with a certificate in their name. | Uma doação em nome de alguém que você ama, com a intenção que você escolher e um cartão personalizado enviado por WhatsApp ou e-mail, com um certificado em nome da pessoa. |
| `giftPage.metaTitle` | Gift a charity to someone you love | Presenteie com uma caridade alguém que você ama |
| `giftPage.namePlaceholder` | Name | Nome |
| `giftPage.next` | Next | Próximo |
| `giftPage.notConfigured` | The page's gifts are not set yet. Add them in the dashboard → Gift page settings. | Os presentes da página ainda não foram definidos. Adicione-os em painel → Configurações da página de presentes. |
| `giftPage.occasions.baby.head` | Congratulations on the baby | Parabéns pelo bebê |
| `giftPage.occasions.baby.label` | New baby | Bebê recém-nascido |
| `giftPage.occasions.baby.msg1` | May you be blessed in the gift you were given, thank the Giver, and see the child grow in goodness. | Que você seja abençoado no presente que recebeu, agradeça ao Doador e veja a criança crescer no bem. |
| `giftPage.occasions.baby.msg2` | May Allah make the child the joy of your eyes and raise them well. | Que Allah faça da criança a alegria dos seus olhos e a crie bem. |
| `giftPage.occasions.eid.head` | Eid Mubarak | Eid Mubarak |
| `giftPage.occasions.eid.label` | Eid | Eid |
| `giftPage.occasions.eid.msg1` | Eid Mubarak! I gave a charity for you this Eid; may all your days be joyful. | Eid Mubarak! Fiz uma caridade por você neste Eid; que todos os seus dias sejam de alegria. |
| `giftPage.occasions.eid.msg2` | May Allah accept from us and from you, and bring it back with blessings. | Que Allah aceite de nós e de você, e que este dia volte cheio de bênçãos. |
| `giftPage.occasions.hajj.head` | May Allah accept it | Que Allah aceite |
| `giftPage.occasions.hajj.label` | Hajj & Umrah | Hajj e Umrah |
| `giftPage.occasions.hajj.msg1` | May your Hajj be accepted, your efforts rewarded and your sins forgiven. | Que seu Hajj seja aceito, seu esforço recompensado e seus pecados perdoados. |
| `giftPage.occasions.hajj.msg2` | May Allah accept your worship and bring you back safely. | Que Allah aceite sua adoração e traga você de volta em segurança. |
| `giftPage.occasions.memory.head` | Ongoing charity | Caridade contínua |
| `giftPage.occasions.memory.label` | For a loved one who passed | Por um ente querido que partiu |
| `giftPage.occasions.memory.msg1` | O Allah, forgive and have mercy on them, and make this charity a light for them. | Ó Allah, perdoa-o e tem misericórdia dele, e faz desta caridade uma luz para ele. |
| `giftPage.occasions.memory.msg2` | O Allah, make their grave a garden of Paradise and grant them the reward of this charity. | Ó Allah, faz de seu túmulo um jardim do Paraíso e concede-lhe a recompensa desta caridade. |
| `giftPage.occasions.none.head` | A gift of goodness | Um presente de bondade |
| `giftPage.occasions.none.label` | With love and appreciation | Com amor e gratidão |
| `giftPage.occasions.none.msg1` | I wanted to gift you the reward of this charity; may Allah accept it from us both. | Quis presentear você com a recompensa desta caridade; que Allah a aceite de nós dois. |
| `giftPage.occasions.none.msg2` | Because you are dear to me, I gave a charity whose reward lasts. | Porque você é querido para mim, fiz uma caridade cuja recompensa permanece. |
| `giftPage.occasions.ramadan.head` | Ramadan Kareem | Ramadan Kareem |
| `giftPage.occasions.ramadan.label` | Ramadan | Ramadã |
| `giftPage.occasions.ramadan.msg1` | I gave this charity for you this Ramadan. May Allah accept our good deeds. | Fiz esta caridade por você neste Ramadã. Que Allah aceite nossas boas ações. |
| `giftPage.occasions.ramadan.msg2` | May Allah fill your Ramadan with light and accept your fasting and prayers. | Que Allah encha seu Ramadã de luz e aceite seu jejum e suas orações. |
| `giftPage.occasions.recovery.head` | Get well soon | Melhoras |
| `giftPage.occasions.recovery.label` | For recovery | Pela cura |
| `giftPage.occasions.recovery.msg1` | No harm, a purification, God willing. I gave a charity for your quick recovery. | Não é nada; é uma purificação, se Deus quiser. Fiz uma caridade pela sua rápida recuperação. |
| `giftPage.occasions.recovery.msg2` | I ask Allah the Almighty, Lord of the Mighty Throne, to cure you. | Peço a Allah, o Grandioso, Senhor do Trono Grandioso, que lhe conceda a cura. |
| `giftPage.occasions.success.head` | Congratulations | Parabéns |
| `giftPage.occasions.success.label` | Success | Conquista |
| `giftPage.occasions.success.msg1` | Congratulations on your success! I gave a charity in thanks to Allah, and to greater successes. | Parabéns pela sua conquista! Fiz uma caridade em agradecimento a Allah, e que venham conquistas ainda maiores. |
| `giftPage.occasions.success.msg2` | May Allah grant you success and make your knowledge of benefit to you and to others. | Que Allah lhe conceda sucesso e torne seu conhecimento útil para você e para os outros. |
| `giftPage.occasions.wedding.head` | Barakallahu lakuma | Barakallahu lakuma |
| `giftPage.occasions.wedding.label` | Wedding | Casamento |
| `giftPage.occasions.wedding.msg1` | May Allah bless you both and unite you in goodness. | Que Allah abençoe vocês dois e os una no bem. |
| `giftPage.occasions.wedding.msg2` | May Allah fill your home with love and mercy. | Que Allah encha o lar de vocês de amor e misericórdia. |
| `giftPage.openButton` | Open the gift | Abrir o presente |
| `giftPage.openCert` | Your gift certificate | Seu certificado de presente |
| `giftPage.openCertWaqf` | Your waqf certificate | Seu certificado de waqf |
| `giftPage.openGiftBack` | Give a gift too | Presenteie também |
| `giftPage.openHello` | {name}, you have a gift | {name}, você recebeu um presente |
| `giftPage.openName` | A donation at the value you choose | Uma doação no valor que você escolher |
| `giftPage.openNotYet` | Your gift is on its way and will reach you on time. | Seu presente está a caminho e chegará na hora certa. |
| `giftPage.openNote` | Spent where the need is greatest | Destinada onde a necessidade for maior |
| `giftPage.openProject` | See its impact | Veja o impacto |
| `giftPage.openShort` | A donation in their name | Uma doação em nome da pessoa |
| `giftPage.otherGifts` | Other gifts | Outros presentes |
| `giftPage.otherValue` | Other value (USD) | Outro valor (USD) |
| `giftPage.pattern` | Background pattern | Padrão de fundo |
| `giftPage.payAndSend` | Continue to payment | Continuar para o pagamento |
| `giftPage.perMeter` | metre | metro |
| `giftPage.perShare` | share | cota |
| `giftPage.pickGift` | Choose the gift | Escolha o presente |
| `giftPage.preview` | Admin preview: the page is hidden from visitors until it is enabled in the dashboard. | Prévia do administrador: a página fica oculta para os visitantes até ser ativada no painel. |
| `giftPage.readyMessage` | A ready message for the intention | Uma mensagem pronta para a intenção |
| `giftPage.recipientFallback` | Recipient's name | Nome do destinatário |
| `giftPage.recipientN` | Recipient {n} | Destinatário {n} |
| `giftPage.remove` | Remove | Remover |
| `giftPage.review.delivery` | Delivery | Entrega |
| `giftPage.review.each` | Per person | Por pessoa |
| `giftPage.review.gift` | Gift | Presente |
| `giftPage.review.intention` | Intention | Intenção |
| `giftPage.sendTitle` | How and when should it arrive? | Como e quando deve chegar? |
| `giftPage.showAmount` | Show the gift's value on the back of the card and in the message | Mostrar o valor do presente no verso do cartão e na mensagem |
| `giftPage.sidesLabel` | Card sides | Lados do cartão |
| `giftPage.signature` | Signature | Assinatura |
| `giftPage.signaturePlaceholder` | e.g. your son Ahmad | ex.: seu filho Ahmad |
| `giftPage.size` | Size | Tamanho |
| `giftPage.sizes.l` | Large | Grande |
| `giftPage.sizes.m` | Medium | Médio |
| `giftPage.sizes.s` | Small | Pequeno |
| `giftPage.stepOf` | Step {n} of 4 · {name} | Etapa {n} de 4 · {name} |
| `giftPage.steps.card` | Card | Cartão |
| `giftPage.steps.gift` | Gift | Presente |
| `giftPage.steps.intention` | Intention | Intenção |
| `giftPage.steps.send` | Delivery | Entrega |
| `giftPage.stepsLabel` | Gift steps | Etapas do presente |
| `giftPage.suggestedFor` | Best for {intention} | Ideal para {intention} |
| `giftPage.tabs.design` | Design | Design |
| `giftPage.tabs.names` | Names | Nomes |
| `giftPage.tabs.text` | Text | Texto |
| `giftPage.tabsLabel` | Customisation | Personalização |
| `giftPage.themes.arabesque` | Arabesque | Arabesco |
| `giftPage.themes.calm` | Calm | Sereno |
| `giftPage.themes.dome` | Dome | Cúpula |
| `giftPage.themes.floral` | Floral | Floral |
| `giftPage.themes.ivory` | Ivory | Marfim |
| `giftPage.themes.night` | Crescent | Crescente |
| `giftPage.themesLabel` | Card design | Design do cartão |
| `giftPage.time` | Time | Horário |
| `giftPage.title` | Gift a charity to someone you love | Presenteie com uma caridade alguém que você ama |
| `giftPage.toWhom` | To whom? | Para quem? |
| `giftPage.totalFor` | Total for {n} people | Total para {n} pessoas |
| `giftPage.valueLine` | Value: {amount} | Valor: {amount} |
| `giftPage.valueTitle` | Gift value | Valor do presente |
| `giftPage.waqfAdjusted` | Waqf comes in shares and metres: your {value} becomes {total} ({count} {unit}), and the certificate is issued for that number. | O waqf é dividido em cotas e metros: seus {value} passam a ser {total} ({count} {unit}), e o certificado é emitido para essa quantidade. |
| `giftPage.waqfMeter` | Waqf metre | Metro de waqf |
| `giftPage.waqfMeterNote` | A full metre in an endowment in Jerusalem | Um metro inteiro em um waqf em Jerusalém |
| `giftPage.waqfShare` | Waqf share | Cota de waqf |
| `giftPage.waqfShareNote` | In the endowments of Jerusalem; its reward continues as long as the waqf | Nos waqfs de Jerusalém; sua recompensa continua enquanto o waqf existir |
| `giftPage.whatsappNote` | A message with a link to the card | Uma mensagem com o link do cartão |
| `giftPage.whatsappNumber` | WhatsApp number with country code | Número de WhatsApp com código do país |
| `giftPage.whenDate` | On a date and time I choose | Em uma data e horário que eu escolher |
| `giftPage.whenLabel` | Delivery time | Horário de entrega |
| `giftPage.whenNote` | In your own time ({zone}) | No seu fuso horário ({zone}) |
| `giftPage.whenNow` | As soon as I pay | Assim que eu pagar |
| `giftPage.whenTitle` | When should it arrive? | Quando deve chegar? |
| `giftPage.writeMessage` | Or write your own | Ou escreva a sua |
| `homepage.heroTitleAccent` | Al-Quds | Al-Quds |
| `homepage.orgDescription` | Mercy for humanity. Lasting humanitarian work in the spirit of waqf. | Misericórdia para a humanidade. Trabalho humanitário duradouro no espírito do waqf. |
| `homepage.progIbadan` | Ibadan Lana | Ibadan Lana |
| `homepage.regionAqsa` | Al-Aqsa | Al-Aqsa |
| `homepage.regionGaza` | Gaza | Gaza |
| `homepage.regionQuds` | Al-Quds | Al-Quds |
| `homepage.storyGaza` | Gaza | Gaza |
| `homepage.verseCitation` | Al-Isrā 1 | Al-Isrā 1 |
| `legal.privCookiesH` | 3. Cookies | 3. Cookies |
| `navigation.about` | About | Sobre nós |
| `navigation.account` | My account | Minha conta |
| `navigation.bankAccounts` | Bank accounts | Contas bancárias |
| `navigation.cart` | Cart | Carrinho |
| `navigation.contact` | Contact us | Fale conosco |
| `navigation.cookies` | Cookies | Cookies |
| `navigation.groupDonate` | Giving | Doações |
| `navigation.groupFoundation` | Foundation | Fundação |
| `navigation.ibadanProject` | ‘Ibādan Lanā | ‘Ibādan Lanā |
| `navigation.menu` | Menu | Menu |
| `navigation.news` | Activities | Atividades |
| `navigation.privacy` | Privacy policy | Política de privacidade |
| `navigation.projects` | Projects | Projetos |
| `navigation.waqf` | Waqf | Waqf |
| `navigation.zakat` | Zakat | Zakat |
| `projects.allProjects` | All projects | Todos os projetos |
| `projects.catQurbani` | Qurbani | Qurbani |
| `projects.catalogueNavigation.gaza` | Gaza | Gaza |
| `projects.catalogueNavigation.ibadan` | Ibadan Lana | Ibadan Lana |
| `ramadan.amountTitle` | Daily amount | Valor diário |
| `ramadan.back` | Back | Voltar |
| `ramadan.barCaption` | {count, plural, one {# day} other {# days}} · total | {count, plural, one {# dia} other {# dias}} · total |
| `ramadan.calendarHint` | Tap any day to add or remove it, or to set its own amount. | Toque em qualquer dia para adicioná-lo ou removê-lo, ou para definir um valor próprio. |
| `ramadan.calendarTitle` | Ramadan {year} calendar | Calendário do Ramadã {year} |
| `ramadan.cancel` | Cancel | Cancelar |
| `ramadan.cardHint` | Your bank will confirm the card with a code by text message. Nothing is charged now; charges start on your first chosen day. | Seu banco confirmará o cartão com um código por SMS. Nada é cobrado agora; as cobranças começam no primeiro dia escolhido. |
| `ramadan.cardTitle` | Donation card | Cartão da doação |
| `ramadan.clearAll` | Clear all | Limpar tudo |
| `ramadan.close` | Close | Fechar |
| `ramadan.completeCardHint` | Enter the card details and CVC and accept the terms to confirm | Informe os dados do cartão e o CVC e aceite os termos para confirmar |
| `ramadan.confirm` | Confirm schedule | Confirmar agendamento |
| `ramadan.consent` | I agree to a $1 charge now to verify my card, then to my scheduled donations ({count} days, {total} in total) being charged to this card on their days. | Concordo com a cobrança de US$ 1 agora para verificar meu cartão e, depois, com a cobrança das minhas doações agendadas ({count} dias, {total} no total) neste cartão nos respectivos dias. |
| `ramadan.datesConfirmed` | Dates confirmed by the moon sighting | Datas confirmadas pelo avistamento da lua |
| `ramadan.datesEstimated` | Dates are estimated and adjust automatically when the moon is sighted | As datas são estimadas e se ajustam automaticamente quando a lua for avistada |
| `ramadan.dayAria` | Ramadan {day}, {date}, {amount} | Ramadã {day}, {date}, {amount} |
| `ramadan.dayTitle` | Ramadan {day} | Ramadã {day} |
| `ramadan.daysCount` | {count, plural, one {# day} other {# days}} | {count, plural, one {# dia} other {# dias}} |
| `ramadan.daysHint` | You can combine plans, such as Fridays and the last ten nights | Você pode combinar planos, como as sextas-feiras e as dez últimas noites |
| `ramadan.daysTitle` | Giving days | Dias de doação |
| `ramadan.dollarNotice` | To verify your card we charge only $1 now, counted as a donation to the same projects. Your scheduled donations start in Ramadan as you chose. | Para verificar seu cartão, cobramos agora apenas US$ 1, contabilizado como doação para os mesmos projetos. Suas doações agendadas começam no Ramadã, como você escolheu. |
| `ramadan.doubleHint` | Twice the daily amount from 21 to 30 Ramadan | O dobro do valor diário de 21 a 30 do Ramadã |
| `ramadan.doubleTitle` | Double it in the last ten nights | Dobre nas dez últimas noites |
| `ramadan.edit` | Edit | Editar |
| `ramadan.errorGeneric` | We could not complete the schedule. Check the card details and try again. | Não foi possível concluir o agendamento. Confira os dados do cartão e tente novamente. |
| `ramadan.errorProjects` | One of the chosen projects is no longer available. Please review your projects. | Um dos projetos escolhidos não está mais disponível. Revise seus projetos. |
| `ramadan.failedBody` | The bank did not confirm the card and nothing was charged. You can try again. | O banco não confirmou o cartão e nada foi cobrado. Você pode tentar novamente. |
| `ramadan.failedCta` | Try again | Tentar novamente |
| `ramadan.failedTitle` | The schedule was not completed | O agendamento não foi concluído |
| `ramadan.firstCharge` | First donation | Primeira doação |
| `ramadan.friday` | Friday | Sexta-feira |
| `ramadan.hadithRef` | Bukhari and Muslim | Bukhari e Muslim |
| `ramadan.hint27` | Laylat al-Qadr is sought in the odd nights of the last ten; many donors give more on the 27th night. | A Laylat al-Qadr é buscada nas noites ímpares das dez últimas; muitos doadores doam mais na 27ª noite. |
| `ramadan.homeBadge` | Ramadan {year} · starts in {days, plural, one {# day} other {# days}} | Ramadã {year} · começa em {days, plural, one {# dia} other {# dias}} |
| `ramadan.homeBadgeNow` | Ramadan {year} | Ramadã {year} |
| `ramadan.homeBannerAccent` | now | agora |
| `ramadan.homeBannerText` | Choose the days and the amount once; your donation goes out automatically every day after Fajr or before Maghrib. | Escolha os dias e o valor uma única vez; sua doação é feita automaticamente todos os dias, após o Fajr ou antes do Maghrib. |
| `ramadan.homeBannerTitle` | Schedule your giving for all of Ramadan | Agende suas doações para todo o Ramadã |
| `ramadan.homeHow` | How it works | Como funciona |
| `ramadan.homePoint1` | Choose your days | Escolha seus dias |
| `ramadan.homePoint1Desc` | All of Ramadan, Fridays, the last ten nights or chosen days | Todo o Ramadã, as sextas-feiras, as dez últimas noites ou dias escolhidos |
| `ramadan.homePoint2` | Make it yours | Do seu jeito |
| `ramadan.homePoint2Desc` | Give more on the 27th night or on Fridays | Doe mais na 27ª noite ou às sextas-feiras |
| `ramadan.homePoint3` | Given automatically | Doação automática |
| `ramadan.homePoint3Desc` | After Fajr or before Maghrib in your city, for the projects you choose | Após o Fajr ou antes do Maghrib na sua cidade, para os projetos que você escolher |
| `ramadan.homeSectionAccent` | scheduled ahead | agendadas com antecedência |
| `ramadan.homeSectionBadge` | New · Ramadan {year} | Novo · Ramadã {year} |
| `ramadan.homeSectionCta` | Schedule your giving | Agende suas doações |
| `ramadan.homeSectionText` | Plan the whole month's giving in two minutes, and we make each donation on its day. | Planeje as doações do mês inteiro em dois minutos, e nós fazemos cada doação no dia certo. |
| `ramadan.homeSectionTitle` | Ramadan giving, | Doações do Ramadã, |
| `ramadan.homeStart` | Start scheduling | Começar a agendar |
| `ramadan.homeStartsOn` | Ramadan is expected to start on {date} | A previsão é que o Ramadã comece em {date} |
| `ramadan.intentTitle` | Intention | Intenção |
| `ramadan.intent_other` | For someone else | Por outra pessoa |
| `ramadan.intent_parents` | For my parents | Pelos meus pais |
| `ramadan.intent_self` | For myself | Por mim |
| `ramadan.introBody` | Set your donations for the whole of Ramadan in advance. They are made automatically on the days and at the times you choose, for the projects you select. | Defina com antecedência suas doações para todo o Ramadã. Elas são feitas automaticamente nos dias e horários que você escolher, para os projetos que você selecionar. |
| `ramadan.introTitle` | Ramadan giving schedule | Agenda de doações do Ramadã |
| `ramadan.lastCharge` | Last donation | Última doação |
| `ramadan.mapAria` | Donations scheduled on {count} of 30 days | Doações agendadas em {count} de 30 dias |
| `ramadan.mapTitle` | Donations across the month | Doações ao longo do mês |
| `ramadan.metaDescription` | Set your Ramadan donations for the whole month in advance; they go out automatically on the days and at the times you choose. | Defina com antecedência suas doações para todo o mês do Ramadã; elas são feitas automaticamente nos dias e horários que você escolher. |
| `ramadan.metaTitle` | Schedule your Ramadan giving | Agende suas doações do Ramadã |
| `ramadan.next` | Next | Próximo |
| `ramadan.notScheduled` | not scheduled | não agendado |
| `ramadan.onBehalfLabel` | Their name (shown in the confirmation messages) | Nome da pessoa (aparece nas mensagens de confirmação) |
| `ramadan.otherAmount` | Other amount (USD) | Outro valor (USD) |
| `ramadan.plan_all` | All of Ramadan | Todo o Ramadã |
| `ramadan.plan_all_desc` | A donation every day of the month | Uma doação em cada dia do mês |
| `ramadan.plan_custom` | Choose the days myself on the calendar | Escolher os dias eu mesmo no calendário |
| `ramadan.plan_fridays` | Ramadan Fridays | Sextas-feiras do Ramadã |
| `ramadan.plan_fridays_desc` | Every Friday of the month | Todas as sextas-feiras do mês |
| `ramadan.plan_last10` | The last ten nights | As dez últimas noites |
| `ramadan.plan_last10_desc` | From the 21st to the 30th | Do dia 21 ao dia 30 |
| `ramadan.plan_witr` | The odd nights | As noites ímpares |
| `ramadan.plan_witr_desc` | Nights 21, 23, 25, 27, 29 | Noites 21, 23, 25, 27 e 29 |
| `ramadan.previewBadge` | Team preview · not published | Prévia da equipe · não publicada |
| `ramadan.projectsTitle` | Projects and intention | Projetos e intenção |
| `ramadan.rDaily` | Daily amount | Valor diário |
| `ramadan.rDays` | Days | Dias |
| `ramadan.rProject` | Project | Projeto |
| `ramadan.rProjects` | Projects | Projetos |
| `ramadan.remindHint` | A confirmation for each donation and a final report at the end of the month | Uma confirmação a cada doação e um relatório final no fim do mês |
| `ramadan.remindTitle` | WhatsApp message with each donation | Mensagem no WhatsApp a cada doação |
| `ramadan.removeDay` | Remove day | Remover dia |
| `ramadan.reviewTitle` | Review your schedule | Revise seu agendamento |
| `ramadan.saveDay` | Save day | Salvar dia |
| `ramadan.signInToConfirm` | Sign in to confirm the schedule | Entre para confirmar o agendamento |
| `ramadan.slot_fajr` | After Fajr | Após o Fajr |
| `ramadan.slot_maghrib` | Before Maghrib | Antes do Maghrib |
| `ramadan.splitNote` | The daily amount is shared equally between {count} projects | O valor diário é dividido igualmente entre {count} projetos |
| `ramadan.stepCalendar` | Calendar | Calendário |
| `ramadan.stepDays` | Days | Dias |
| `ramadan.stepOf` | Step {step} of {total} · {name} | Etapa {step} de {total} · {name} |
| `ramadan.stepProjects` | Projects | Projetos |
| `ramadan.stepReview` | Review | Revisão |
| `ramadan.stepsLabel` | Scheduling steps | Etapas do agendamento |
| `ramadan.successBody` | Your card was confirmed without any charge. Your donations will go out on their dates; you will find the schedule in your account. | Seu cartão foi confirmado sem nenhuma cobrança. Suas doações serão feitas nas datas definidas; você encontrará o agendamento na sua conta. |
| `ramadan.successCta` | View my schedule | Ver meu agendamento |
| `ramadan.successTitle` | Your Ramadan giving is scheduled | Suas doações do Ramadã estão agendadas |
| `ramadan.summaryTitle` | Schedule summary | Resumo do agendamento |
| `ramadan.timeNote` | In your city's local time ({city}); Fajr and Maghrib are calculated each day | No horário local da sua cidade ({city}); o Fajr e o Maghrib são calculados a cada dia |
| `ramadan.timeTitle` | Daily donation time | Horário da doação diária |
| `ramadan.title` | Ramadan giving schedule | Agenda de doações do Ramadã |
| `ramadan.totalLabel` | Total scheduled donations | Total de doações agendadas |
| `ramadan.verseRef` | Al-Baqarah 2:185 | Al-Baqarah 2:185 |
| `ramadan.witrNight` | Odd night | Noite ímpar |
| `recurring.prayerAsr` | Asr | Asr |
| `recurring.prayerDhuhr` | Dhuhr | Dhuhr |
| `recurring.prayerFajr` | Fajr | Fajr |
| `recurring.prayerIsha` | Isha | Isha |
| `recurring.prayerMaghrib` | Maghrib | Maghrib |
| `volunteer.bioLabel` | About Your Experience | Sobre sua experiência |
| `volunteer.countryLabel` | Country | País |
| `volunteer.errorValidation` | Check your name and email address before sending. | Confira seu nome e endereço de e-mail antes de enviar. |
| `volunteer.formTitle` | Volunteering Form | Formulário de voluntariado |
| `volunteer.heroSubtitle` | Our field team in Al-Quds and Gaza depends on trusted volunteers. Choose your area and share your time and expertise with us. | Nossa equipe de campo em Al-Quds e Gaza depende de voluntários de confiança. Escolha sua área e compartilhe conosco seu tempo e sua experiência. |
| `volunteer.heroTitle` | Volunteer With Us | Seja voluntário |
| `volunteer.receivedNote` | The "{field}" team will review your application and contact you by email shortly. | A equipe de "{field}" analisará sua inscrição e entrará em contato por e-mail em breve. |
| `volunteer.track1Text` | Translating content and reports between Arabic, Turkish and English. | Tradução de conteúdos e relatórios entre árabe, turco e inglês. |
| `volunteer.track1Title` | Translation | Tradução |
| `volunteer.track2Text` | Photography, writing, and running the social media accounts. | Fotografia, redação e gestão das redes sociais. |
| `volunteer.track2Title` | Media and Content | Mídia e conteúdo |
| `volunteer.track3Text` | Technical support and development for the website and internal systems. | Suporte técnico e desenvolvimento do site e dos sistemas internos. |
| `volunteer.track3Title` | Technology | Tecnologia |
| `volunteer.track4Text` | Administrative and technical work done from anywhere in the world. | Trabalho administrativo e técnico feito de qualquer lugar do mundo. |
| `volunteer.track4Title` | Remote Support | Apoio remoto |
| `volunteer.track5Text` | Representing the association officially in your country and following up its activities and donors there. | Representar oficialmente a Fundação no seu país e acompanhar suas atividades e doadores locais. |
| `volunteer.track5Title` | Association Representative in Your Country | Representante da Fundação no seu país |
| `zakat.masarifAyahRef` | At-Tawbah: 60 | At-Tawbah: 60 |

</details>

## tr — Turkish (1)

- Only `CampaignsPage.minAmount` was missing; the other strings identical to English are names/brands that are spelled the same in Turkish.

<details><summary>All 1 strings</summary>

| Key | English | Turkish |
|---|---|---|
| `CampaignsPage.minAmount` | Minimum ($) | Asgari tutar ($) |

</details>

## Pages rebuilt from the design (`sitePages.*`)

- **ar** is the design's copy, verbatim.
- **en, tr, fr, de, es, id, pt** were translated from it for this release and need a native check: every key under `sitePages` in each locale file.
- `sitePages.bank`, `sitePages.contact`, `sitePages.search`: added 2026-12-04.
- `sitePages.waqf`, `sitePages.qurbani`, `sitePages.sheIsTheSupport`, `sitePages.getInvolved`, `sitePages.about`, and the extra page entries in `sitePages.search`: added 2026-12-04. The hashtag #هي_السند is kept in Arabic in every locale.
- `homepage.slider` (home hero slider and trust strip): added 2026-12-13. ar, en and tr are the design's copy; fr, de, es, id and pt were translated and need a native check.

## Giving reminders (`reminders.*`, `navigation.getInvolved/qurbani/sheIsTheSupport`)

- Added 2026-12-14. **ar** and **en** were written for this release; **tr, fr, de, es, id, pt** were translated and need a native check: every key under `reminders`, plus the three new `navigation` keys.

## Newsletter, skip link, currency refusal (2026-12-14)

- `newsletter.*` (footer signup and its emails), `navigation.skipToContent`, `DonationFailed.retry.currencyRefused` / `continueInTry`. **ar** and **en** were written for this release; **tr, fr, de, es, id, pt** were translated and need a native check.
- `navigation.localeSuggestText` / `localeSuggestAction` / `localeSuggestDismiss` (language suggestion bar), 2026-12-14: each locale names itself; tr, fr, de, es, id, pt need a native check.

## Home page sections (`sitePages.home`, 2026-12-14)

- Trust strip, urgent appeal, campaigns, impact numbers, mini zakat calculator, map, gift, ambassadors, the three doors and the #هي_السند band. **ar**, **en** and **tr** follow the design's copy where it had one; the rest of tr and all of **fr, de, es, id, pt** were translated and need a native check. Country names on the map come from the standard Unicode (CLDR) country list, except Palestine (named in `components/site/home/HomeSiteSections.tsx`).
- `sitePages.videos` (videos page) and `sitePages.home.achievements`, 2026-12-14: ar and en written for this release; tr, fr, de, es, id, pt translated and need a native check.
- `sitePages.home.live` (live donations notice) and `sitePages.home.scene` ("ابنِ عطاءك بيدك"), 2026-12-14: ar and en written for this release; tr, fr, de, es, id, pt translated and need a native check.

## Projects and the project page (2026-12-14)

- `projects.donorsLine`, `projects.countdown.*` and `projects.list.*` (search and sort): ar and en written for this release; tr, fr, de, es, id, pt translated and need a native check.

## Currencies, checkout consents, failure page (2026-12-15)

- `DonationDialog.chargeLine`, `DonationDialog.chargeNote`, `cart.consents.*` and `DonationFailed.reference` / `referenceHint`: ar and en written for this release; tr, fr, de, es, id, pt translated and need a native check.

## Gift card, zakat, account, sitemap, dark mode (2026-12-15)

- `giftPage.occasions.thanks`, `giftPage.cardLang` / `cardLangNote` / `draftMark` / `qrNote` / `downloadPng` / `downloadPdf` / `downloadFailed`: ar and en written for this release; tr, fr, de, es, id, pt translated and need a native check. The card text in each language comes from that language's file, so a fix there changes the printed card too.
- `zakat.pricesDated`, `zakat.payZakat`, `zakat.spendNote`: same.
- `account.nav.*` (impact, gifts, favourites), `account.myGifts.*`, `account.myImpact.*`, `account.deleteAccount.*`, `account.favorites.*`, `ProjectExtras.saveFavorite` / `removeFavorite`: same. The delete-account wording has legal weight: have it read in every language.
- `SiteMap.*`, `navigation.siteMap`, `navigation.darkMode` / `lightMode`: same.

## Board and sectors pages (2026-12-15)

- `Board.*`, `navigation.board`, `sitePages.about.boardLink`: ar and en written for this release; tr, fr, de, es, id, pt translated and need a native check. "مجلس الأمناء" is rendered as the usual term for a foundation's governing board in each language (Mütevelli heyeti, Kuratorium, Patronato…): confirm the foundation's official names.

## Fundraising pages, emails and neutral texts (2026-12-16)

- `Fundraiser.*`, `account.nav.fundraisers`, `account.nav.fundraisersDesc`: ar and en written for this release; tr, fr, de, es, id, pt translated and need a native check.
- The three automatic emails in `prisma/seed-emails.ts` (thank-you and receipt, payment failed, welcome): ar and en written; the other six languages translated. After seeding, they can be edited in Dashboard → Communication → Email templates.
- Texts rewritten to remove Minber's Al-Aqsa/Jerusalem wording, in all 8 languages: `homepage.heroTitle`/`heroTitleAccent`/`heroSubtitle`/`heroLead`/`zakatBannerTitle`, `partner.metaDescription`/`trackOrgText`, `common.newsLead`/`programsLead`, `volunteer.heroSubtitle`, `zakat.teamHelp`/`faq_early_a`, `email.success.highlightNote`, `email.recurring.highlightNote`, `email.gift.subject`/`title`/`intro`, `email.waqf.preheader`, `giftPage.waqfShareNote`/`waqfMeterNote`/`backNoteWaqf`, `cart.upsell_waqf_share_quds`/`upsell_quran_quds`, `blog.cta.waqf.title`/`secondary`, `blog.cta.quran.eyebrow`, `blog.cta.trust.title`.

## Urdu (added 2026-12-16)

All of `i18n/messages/ur.json` and the Urdu lines in the code (emails, WhatsApp texts, receipts, certificates) were machine-translated from English, with the Arabic as reference. A native speaker should read them before go-live. Start with:

- **Qur'an** (`quran.*.t`): not machine-translated. Taken from the published translation by Muhammad Junagarhi (King Fahd Complex edition, via alquran.cloud); compare with a printed copy.
- **Hadith and religious phrases**, written from memory: `QuickDonate.hadithText`, `DonationDialog.hadithText`, `CardGive.hadithMeaning`, `CardGive.dailyDesc`, `CardGive.onceDesc`, `CardGive.fridayDesc`, `system.successHadith`, `zakat.expediteText`, `giftPage.memoryKicker`, `giftPage.occasions.recovery`, `sitePages.waqf.node3Text`, `sitePages.waqf.plaqueBasmala`.
- **Names:** Hürrem Sultan Foundation = حُرّم سلطان وقف, Nisa al-Ihsan = نساء الاحسان, "She is the Support" = وہی سہارا ہے.
- **Words on documents:** `certificates.*` (they wrap names and numbers).

Projects, slides, news and other texts kept in the database have no Urdu yet: they show in English until an Urdu version is written in the dashboard.
