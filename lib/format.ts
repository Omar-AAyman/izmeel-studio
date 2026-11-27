export function formatMoney(
  amount: number,
  currency: "SAR" | "EGP",
  locale: string,
) {
  const localeTag =
    currency === "EGP" ? "ar-EG" : locale === "ar" ? "ar-SA" : "en-SA";
  return new Intl.NumberFormat(localeTag, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(amount: number, locale: string) {
  const localeTag = locale === "ar" ? "ar-SA" : "en-SA";
  return new Intl.NumberFormat(localeTag, {
    maximumFractionDigits: 0,
  }).format(amount);
}
