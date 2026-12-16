import type { RecurringFrequency } from "./recurring-schedule";

// Checkout policy text travels with the versioned billing policy. Existing
// catalog keys still render the cadence and exact date in all 19 languages.
const copy = {
  ar: ["خصم واحد فقط في اليوم بحسب توقيتك؛ المحاولة المتأخرة الناجحة تُحتسب لليوم الذي نجحت فيه.", "بعد الدفعة الأولى، يكون الخصم وإعادة المحاولة أيام الجمعة فقط.", "أول تجديد بعد مرور شهر تقويمي على تاريخ الدفعة الأولى، في أول موعد يوافق اليوم الذي اخترته؛ راجع التاريخ أدناه."],
  en: ["Only one debit per local calendar day; a successful late retry counts for the day it succeeds.", "After the first payment, debits and retries take place on Fridays only.", "The first renewal is on the first chosen billing date on or after the calendar-month anniversary of the first payment. Check the date below."],
  tr: ["Yerel takvim gününde yalnızca bir tahsilat yapılır; başarılı gecikmiş deneme, başarılı olduğu güne sayılır.", "İlk ödemeden sonra tahsilatlar ve yeniden denemeler yalnızca cuma günleri yapılır.", "İlk yenileme, ilk ödemenin bir takvim ayı sonrasındaki tarihinden önce olmayacak şekilde, seçtiğiniz ilk ödeme gününde yapılır. Aşağıdaki tarihi kontrol edin."],
  de: ["Nur eine Abbuchung pro lokalem Kalendertag; ein erfolgreicher verspäteter Versuch zählt für den Tag seines Erfolgs.", "Nach der ersten Zahlung erfolgen Abbuchungen und erneute Versuche nur freitags.", "Die erste Verlängerung erfolgt am ersten gewählten Zahlungstermin, der mindestens einen Kalendermonat nach dem Datum der ersten Zahlung liegt. Prüfen Sie das Datum unten."],
  fr: ["Un seul débit par jour civil local ; une nouvelle tentative tardive réussie compte pour le jour où elle réussit.", "Après le premier paiement, les débits et nouvelles tentatives ont lieu uniquement le vendredi.", "Le premier renouvellement a lieu à la première date choisie située au moins un mois civil après la date du premier paiement. Vérifiez la date ci-dessous."],
  es: ["Solo un cargo por día natural local; un reintento tardío exitoso cuenta para el día en que se completa.", "Después del primer pago, los cargos y reintentos se realizan solo los viernes.", "La primera renovación se realiza en la primera fecha elegida que sea al menos un mes natural posterior a la fecha del primer pago. Revisa la fecha a continuación."],
  pt: ["Apenas um débito por dia civil local; uma tentativa tardia bem-sucedida conta para o dia em que é concluída.", "Após o primeiro pagamento, os débitos e novas tentativas ocorrem apenas às sextas-feiras.", "A primeira renovação ocorre na primeira data escolhida que seja pelo menos um mês civil após a data do primeiro pagamento. Confira a data abaixo."],
  id: ["Hanya satu pendebitan per hari kalender setempat; percobaan ulang terlambat yang berhasil dihitung untuk hari keberhasilannya.", "Setelah pembayaran pertama, pendebitan dan percobaan ulang hanya dilakukan pada hari Jumat.", "Perpanjangan pertama dilakukan pada tanggal penagihan pilihan pertama yang jatuh setidaknya satu bulan kalender setelah tanggal pembayaran pertama. Periksa tanggal di bawah."],
  ur: ["آپ کے مقامی وقت کے مطابق ایک دن میں صرف ایک کٹوتی؛ تاخیر سے کامیاب ہونے والی کوشش اسی دن میں شمار ہوتی ہے جس دن وہ کامیاب ہو۔", "پہلی ادائیگی کے بعد کٹوتی اور دوبارہ کوشش صرف جمعہ کے دن ہوتی ہے۔", "پہلی تجدید پہلی ادائیگی کی تاریخ کے ایک کیلنڈر مہینے بعد، آپ کے منتخب کردہ پہلے دن ہوتی ہے۔ نیچے تاریخ دیکھ لیں۔"],
} as const;

export function recurringBillingPolicy(locale: string, frequency: RecurringFrequency): string {
  const text = copy[locale.split("-")[0] as keyof typeof copy] ?? copy.en;
  return text[frequency === "DAILY" ? 0 : frequency === "FRIDAY" ? 1 : 2];
}
