export const activityPageContent = {
  en: {
    eyebrow: "Field updates",
    title: "Activities with communities.",
    description: "",
    readMore: "View activity",
    details: "Activity details",
    category: "Category",
    location: "Location",
    date: "Date",
    search: "Search activities",
    searchPlaceholder: "Search activities",
    related: "Related activities",
    back: "Back to activities",
  },
  fa: {
    eyebrow: "گزارش‌های میدانی",
    title: "فعالیت‌ها در کنار جوامع.",
    description: "",
    readMore: "دیدن فعالیت",
    details: "جزئیات فعالیت",
    category: "دسته‌بندی",
    location: "موقعیت",
    date: "تاریخ",
    search: "جستجوی فعالیت‌ها",
    searchPlaceholder: "جستجوی فعالیت‌ها",
    related: "فعالیت‌های مرتبط",
    back: "بازگشت به فعالیت‌ها",
  },
  ps: {
    eyebrow: "میداني تازه معلومات",
    title: "له ټولنو سره فعالیتونه.",
    description: "",
    readMore: "فعالیت وګورئ",
    details: "د فعالیت جزیات",
    category: "کتګوري",
    location: "ځای",
    date: "نېټه",
    search: "فعالیتونه ولټوئ",
    searchPlaceholder: "فعالیتونه ولټوئ",
    related: "اړوند فعالیتونه",
    back: "فعالیتونو ته بېرته",
  },
};

export const activityClosingContent = { en: {}, fa: {}, ps: {} };

export const activities = [];

export function getActivityBySlug(slug) {
  return activities.find((activity) => activity.id === slug);
}

export function formatActivityDate(date, locale) {
  const localeNames = { en: "en-GB", fa: "fa-AF", ps: "ps-AF" };
  return new Intl.DateTimeFormat(localeNames[locale] ?? "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}
