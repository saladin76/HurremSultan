const COPY: Record<string, string> = {
  ar: "الدفع الآن يشمل جميع عناصر السلة. تتجدد التبرعات الدورية فقط؛ التبرعات لمرة واحدة لا تُخصم مجددًا.",
  en: "Today's payment includes the whole basket. Only recurring donations renew; one-time donations are never charged again.",
  tr: "Bugünkü ödeme sepetin tamamını kapsar. Yalnızca düzenli bağışlar yenilenir; tek seferlik bağışlar yeniden alınmaz.",
  fr: "Le paiement actuel couvre tout le panier. Seuls les dons réguliers sont renouvelés ; les dons ponctuels ne sont pas prélevés à nouveau.",
  de: "Die heutige Zahlung umfasst den gesamten Warenkorb. Nur regelmäßige Spenden werden erneuert; einmalige Spenden werden nicht erneut abgebucht.",
  es: "El pago de hoy incluye toda la cesta. Solo se renuevan las donaciones periódicas; las donaciones únicas no vuelven a cobrarse.",
  pt: "O pagamento de hoje inclui todo o carrinho. Apenas os donativos recorrentes se renovam; os donativos únicos não são cobrados novamente.",
  id: "Pembayaran hari ini mencakup seluruh keranjang. Hanya donasi rutin yang diperpanjang; donasi satu kali tidak ditagih lagi.",
  ur: "آج کی ادائیگی میں پوری ٹوکری شامل ہے۔ صرف باقاعدہ عطیات کی تجدید ہوتی ہے؛ ایک بار کے عطیات دوبارہ وصول نہیں کیے جاتے۔",
};
export const mixedCartNotice = (locale: string): string => COPY[locale] ?? COPY.en;
