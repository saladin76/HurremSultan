import type { SupportedLocale } from "../locales";
import { receiptLocale } from "../templates/receipt-localization";

type NavigationCopy = { title: string; description: string; selectPlan: string; empty: string };
const COPY: Record<SupportedLocale, NavigationCopy> = {
  ar: { title: "طلبات إدارة التبرع", description: "إرسال طلبات التعديل ومتابعة حالتها ورد الإدارة", selectPlan: "اختر التبرع الدوري", empty: "لا توجد لديك تبرعات دورية لإدارة طلباتها حاليًا." },
  en: { title: "Donation management requests", description: "Submit changes and follow request status and team replies", selectPlan: "Choose a recurring donation", empty: "You have no recurring donations to manage yet." },
  tr: { title: "Bağış yönetimi talepleri", description: "Değişiklik talebi gönderin, durumunu ve ekip yanıtlarını takip edin", selectPlan: "Düzenli bağış seçin", empty: "Henüz yönetebileceğiniz düzenli bir bağışınız yok." },
  fr: { title: "Demandes de gestion des dons", description: "Envoyez une demande et suivez son état et les réponses de l’équipe", selectPlan: "Choisir un don régulier", empty: "Vous n’avez pas encore de don régulier à gérer." },
  de: { title: "Anfragen zur Spendenverwaltung", description: "Änderungen beantragen, den Status verfolgen und Teamantworten lesen", selectPlan: "Regelmäßige Spende auswählen", empty: "Sie haben noch keine regelmäßigen Spenden zu verwalten." },
  es: { title: "Solicitudes de gestión de donaciones", description: "Solicita cambios y consulta el estado y las respuestas del equipo", selectPlan: "Elige una donación periódica", empty: "Aún no tienes donaciones periódicas que gestionar." },
  id: { title: "Permintaan pengelolaan donasi", description: "Ajukan perubahan dan pantau status serta balasan tim", selectPlan: "Pilih donasi rutin", empty: "Anda belum memiliki donasi rutin untuk dikelola." },
  pt: { title: "Pedidos de gestão de donativos", description: "Peça alterações e acompanhe o estado e as respostas da equipa", selectPlan: "Escolher um donativo recorrente", empty: "Ainda não tem donativos recorrentes para gerir." },
  ur: { title: "عطیے کے انتظام کی درخواستیں", description: "تبدیلی کی درخواست بھیجیں اور اس کی حیثیت اور ٹیم کے جوابات دیکھیں", selectPlan: "باقاعدہ عطیہ منتخب کریں", empty: "ابھی آپ کا کوئی باقاعدہ عطیہ نہیں جس کا انتظام کیا جا سکے۔" },
};

export const subscriptionRequestNavigationCopy = (locale: string) => COPY[receiptLocale(locale)];
