export const blogPageContent = {
  en: {
    eyebrow: "News and perspectives",
    title: "Media and News",
    description: "",
    featured: "Featured story",
    latest: "Latest stories",
    readStory: "Read story",
    readMore: "Continue reading",
    minutes: "min read",
    readingTime: "Reading time",
    published: "Published",
    by: "By",
    back: "Back to all stories",
    related: "More to explore",
    previous: "Previous story",
    next: "Next story",
    share: "Share this story",
    copyLink: "Copy link",
    copied: "Link copied",
  },
  fa: {
    eyebrow: "خبرها و دیدگاه‌ها",
    title: "رسانه و خبرها",
    description: "",
    featured: "داستان برگزیده",
    latest: "تازه‌ترین داستان‌ها",
    readStory: "خواندن داستان",
    readMore: "ادامهٔ مطلب",
    minutes: "دقیقه مطالعه",
    readingTime: "زمان مطالعه",
    published: "تاریخ نشر",
    by: "نویسنده",
    back: "بازگشت به همهٔ داستان‌ها",
    related: "مطالب بیشتر",
    previous: "داستان پیشین",
    next: "داستان بعدی",
    share: "شریک‌سازی این داستان",
    copyLink: "کاپی‌کردن پیوند",
    copied: "پیوند کاپی شد",
  },
  ps: {
    eyebrow: "خبرونه او لیدلوري",
    title: "رسنۍ او خبرونه",
    description: "",
    featured: "غوره شوې کیسه",
    latest: "وروستۍ کیسې",
    readStory: "کیسه ولولئ",
    readMore: "لوستلو ته دوام ورکړئ",
    minutes: "د لوستلو دقیقې",
    readingTime: "د لوستلو وخت",
    published: "د خپرېدو نېټه",
    by: "لیکوال",
    back: "ټولو کیسو ته بېرته",
    related: "نورې کیسې",
    previous: "مخکنۍ کیسه",
    next: "راتلونکې کیسه",
    share: "دا کیسه شریکه کړئ",
    copyLink: "لینک کاپي کړئ",
    copied: "لینک کاپي شو",
  },
};

export const blogs = [];

export function getBlogBySlug(slug) {
  return blogs.find((blog) => blog.slug === slug);
}

export function formatBlogDate(date, locale) {
  const localeNames = { en: "en-GB", fa: "fa-AF", ps: "ps-AF" };
  return new Intl.DateTimeFormat(localeNames[locale] ?? "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
