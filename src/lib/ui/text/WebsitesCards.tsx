export interface WebsiteCardProps {
  id: number;
  title: { he: string; en: string };
  description: { he: string; en: string };
  image: string;
  link: string;
}

export const WebsitesCards: WebsiteCardProps[] = [
  {
    id: 8,
    title: {
      he: "בית הספר לשירים",
      en: "The School of Songs",
    },
    description: {
      he: "אתר הרשמה לתכנית לימודי מוזיקה",
      en: "Website",
    },
    image: `/images/projects/websites/songs-school.jpg`,
    link: "https://www.songs-school.com/",
  },
  {
    id: 5,
    title: {
      he: "נמרוד קינן",
      en: "Nimrod Keinan",
    },
    description: {
      he: "אתר לאמן ומוזיקאי - סדנאות, תכניות וריטריטים",
      en: "Website",
    },
    image: `/images/projects/websites/nimrod-keinan.jpg`,
    link: "https://www.nimrodkeinan.com/",
  },
  {
    id: 6,
    title: {
      he: "יובל תמרקין",
      en: "Yuval Tamarkin",
    },
    description: {
      he: "אתר לעצמאית - מלווה נשים בשערי הנשיות ומעסת רחם",
      en: "Website",
    },
    image: `/images/projects/websites/yuval-tamarkin.jpg`,
    link: "https://www.yuvaltamarkin.com/",
  },
  {
    id: 15,
    title: {
      he: "זואי ברקן - ליווי רגשי בתנועה",
      en: "Zoe Barkan - Emotional Support Through Movement",
    },
    description: {
      he: "אתר לליווי רגשי בתנועה לילדים",
      en: "Website",
    },
    image: `/images/projects/websites/zoezoestudio.jpg`,
    link: "https://www.zoezoestudio.com/",
  },
  {
    id: 7,
    title: {
      he: "ירדן לוין - קן להפרד",
      en: "Yarden Levin - A Nest for Parting",
    },
    description: {
      he: "עמוד נחיתה לעו״ד ומגשרת",
      en: "Landing page",
    },
    image: `/images/projects/websites/yarden-levin.jpg`,
    link: "https://www.yardenelevin.com/",
  },
  {
    id: 9,
    title: {
      he: "גשרים להחלמה",
      en: "Bridges to Recovery",
    },
    description: {
      he: "עמוד נחיתה לכנס מקצועי למטפלים בטראומה",
      en: "Landing page",
    },
    image: `/images/projects/websites/bridges-recovery.jpg`,
    link: "https://www.kfarsarah.com/c-2",
  },
  {
    id: 11,
    title: {
      he: "קבוצת הורים לחיילים בסדיר",
      en: "Support Group for Parents of Active-Duty Soldiers",
    },
    description: {
      he: "עמוד נחיתה לקבוצת מיינדפולנס",
      en: "Landing page",
    },
    image: `/images/projects/websites/parents-support-group.jpg`,
    link: "https://www.kfarsarah.com/%D7%A7%D7%91%D7%95%D7%A6%D7%AA-%D7%94%D7%95%D7%A8%D7%99%D7%9D",
  },
  {
    id: 10,
    title: {
      he: "ריטריט פציעה מוסרית",
      en: "Moral Injury Retreat",
    },
    description: {
      he: "עמוד נחיתה לריטריט",
      en: "Landing page",
    },
    image: `/images/projects/websites/moral-injury.jpg`,
    link: "https://www.kfarsarah.com/moral",
  },
  {
    id: 13,
    title: {
      he: "גיא רודוביץ",
      en: "Guy Rodovich",
    },
    description: {
      he: "אתר למוזיקאי",
      en: "Website",
    },
    image: `/images/projects/websites/guy-rodovich.jpg`,
    link: "https://guyrodovich.wixsite.com/guy-rodovich",
  },
  {
    id: 3,
    title: {
      he: "שי ניר",
      en: "Shai Nir",
    },
    description: {
      he: "עמוד נחיתה לעסק עצמאי - טיפול בשיטת גרינברג",
      en: "Landing page",
    },
    image: `/images/projects/websites/shai_nir.png`,
    link: `https://www.shainir.com/`,
  },
  {
    id: 12,
    title: {
      he: "סטודיו נחמה",
      en: "Studio Nechama",
    },
    description: {
      he: "עמוד נחיתה - סטודיו לאיינגר יוגה",
      en: "Landing page",
    },
    image: `/images/projects/websites/studio-nechama.jpg`,
    link: "https://www.danaelmalach.com/studio",
  },
  {
    id: 1,
    title: {
      he: "דנה אלמלח - טיפול והנחיה אינטגרטיבית",
      en: "Dana Almalach - Integrative Therapy & Guidance",
    },
    description: {
      he: "אתר תדמית - כולל סל שירותים בתחומים שונים",
      en: "Personal brand website featuring a full range of services",
    },
    image: `/images/projects/websites/dana.png`,
    link: `https://www.danaelmalach.com/`,
  },
  {
    id: 2,
    title: {
      he: "לימודי גינקוסופיה",
      en: "Gynocosophia Studies",
    },
    description: {
      he: "עמוד נחיתה לתכנית לימודים",
      en: "Landing page for a study program",
    },
    image: `/images/projects/websites/website_showcase_gynocosophia.gif`,
    link: `https://www.ohela.org/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99-%D7%92%D7%99%D7%A0%D7%A7%D7%95%D7%A1%D7%95%D7%A4%D7%99%D7%94`,
  },

  {
    id: 14,
    title: {
      he: "רוני מדליון היימן",
      en: "Roni Medalion Hyman",
    },
    description: {
      he: "תרפיסטית במוזיקה",
      en: "Music Therapist",
    },
    image: `/images/projects/websites/roni-medalion.jpg`,
    link: "https://www.ronimedalionhyman.com/",
  },
];
