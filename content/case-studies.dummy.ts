/**
 * DUMMY case studies: fictional clients, replace with real projects.
 * Every record has isPlaceholder: true and slug prefix concept-.
 *
 * Metrics are design aims, not results: these are concept projects, so no numbers are claimed.
 * Media: 1600x1000 WebP files in public/media/work/<slug>/ (cover, two screens, context still).
 * The small "Concept" badge is controlled by ONE toggle: `showConceptBadge` in config/site.ts.
 */

import { showConceptBadge } from "@/config/site";

export type Locale = "en" | "ar";
export type Localized<T> = { en: T; ar: T };

export type ServiceSlug =
  | "websites"
  | "business-systems"
  | "mobile-apps"
  | "saas";

export type Platform = "Web" | "iOS" | "Android";

export type CaseScreen = {
  /** Describes the screen for screen-reader users. */
  alt: Localized<string>;
  caption: Localized<string>;
};

export type CaseStudy = {
  slug: string;
  isPlaceholder: boolean;
  title: Localized<string>;
  client: {
    name: Localized<string>;
    /** Single letter shown as the client's monogram (matches the covers). */
    monogram: string;
    type: Localized<string>;
    city: Localized<string>;
    market: "KSA" | "EGY" | "KSA+EGY";
  };
  services: ServiceSlug[];
  tags: Localized<string[]>;
  year: number;
  durationWeeks: number;
  platforms: Platform[];
  /** Two short paragraphs. */
  problem: Localized<[string, string]>;
  /** What we removed: one paragraph. */
  removed: Localized<string>;
  built: {
    /** Three features. */
    features: Localized<[string, string, string]>;
    /** Two screens, in the same order as media.gallery. */
    screens: [CaseScreen, CaseScreen];
  };
  stack: string[];
  metrics: { value: Localized<string>; label: Localized<string> }[];
  media: {
    /** Hero cover shown on the case page. */
    heroMock: string;
    /** Screen 1 and screen 2. */
    gallery: [string, string];
    /** Card / social poster. */
    poster: string;
    /** Context still (device in a real setting), third gallery image. */
    context?: string;
  };
  order: number;
  featured: boolean;
};

const work = (slug: string, name: string) => ({
  heroMock: `/media/work/${slug}/${name}-cover.webp`,
  gallery: [
    `/media/work/${slug}/${name}-screen-1.webp`,
    `/media/work/${slug}/${name}-screen-2.webp`,
  ] as [string, string],
  poster: `/media/work/${slug}/${name}-cover.webp`,
  context: `/media/work/${slug}/${name}-context.webp`,
});

// DUMMY: fictional clients, replace with real projects
export const dummyCaseStudies: CaseStudy[] = [
  {
    slug: "concept-nakheel-dental",
    isPlaceholder: true,
    title: { en: "Nakheel Dental Clinics", ar: "عيادات نخيل لطب الأسنان" },
    client: {
      name: { en: "Nakheel Dental Clinics", ar: "عيادات نخيل لطب الأسنان" },
      monogram: "N",
      type: {
        en: "Three-branch dental clinic group",
        ar: "مجموعة عيادات أسنان من ثلاثة فروع",
      },
      city: { en: "Jeddah", ar: "جدة" },
      market: "KSA",
    },
    services: ["websites", "mobile-apps"],
    tags: {
      en: ["Website", "Mobile app", "Bookings", "Bilingual"],
      ar: ["موقع إلكتروني", "تطبيق جوال", "حجوزات", "بلغتين"],
    },
    year: 2026,
    durationWeeks: 10,
    platforms: ["Web", "iOS", "Android"],
    problem: {
      en: [
        "Nakheel runs three dental clinics. Patients booked by phone or Instagram message, and receptionists copied each booking into a shared sheet by hand.",
        "Two people sometimes booked the same chair for the same hour. Nobody sent reminders, so patients missed appointments and the chair stayed empty.",
      ],
      ar: [
        "تدير نخيل ثلاث عيادات أسنان. كان المرضى يحجزون عبر الهاتف أو رسائل إنستغرام، ويدوّن موظفو الاستقبال كل حجز يدوياً في جدول مشترك.",
        "وأحياناً كان شخصان يحجزان الكرسي نفسه في الساعة نفسها. ولم تكن هناك تذكيرات، فيغيب المرضى عن مواعيدهم ويبقى الكرسي فارغاً.",
      ],
    },
    removed: {
      en: "We removed the shared sheet, the booking by direct message and the manual reminder calls. Every booking now goes into one calendar per branch and doctor.",
      ar: "أزلنا الجدول المشترك والحجز عبر الرسائل المباشرة ومكالمات التذكير اليدوية. أصبح كل حجز يُسجَّل في تقويم واحد لكل فرع ولكل طبيب.",
    },
    built: {
      features: {
        en: [
          "Live slot booking per branch and doctor, in Arabic and English.",
          "An iOS and Android app with SMS and WhatsApp reminders, rescheduling and visit history.",
          "A reception dashboard that shows every chair, every hour, on one screen.",
        ],
        ar: [
          "حجز مباشر للمواعيد المتاحة لكل فرع ولكل طبيب، بالعربية والإنجليزية.",
          "تطبيق iOS وأندرويد مع تذكيرات عبر الرسائل القصيرة وواتساب، وإعادة جدولة، وسجل للزيارات.",
          "لوحة استقبال تعرض كل كرسي وكل ساعة في شاشة واحدة.",
        ],
      },
      screens: [
        {
          alt: {
            en: "Reception dashboard showing a chair timeline for one branch, with booked slots, reminders sent and no-shows for the day.",
            ar: "لوحة الاستقبال تعرض جدولاً زمنياً للكراسي في أحد الفروع، مع المواعيد المحجوزة والتذكيرات المرسلة وحالات الغياب لليوم.",
          },
          caption: {
            en: "Reception dashboard: every chair and every booking for one branch, with today's reminders and no-shows.",
            ar: "لوحة الاستقبال: كل كرسي وكل حجز في فرع واحد، مع تذكيرات اليوم وحالات الغياب.",
          },
        },
        {
          alt: {
            en: "Patient app showing an Arabic reminder with confirm and reschedule buttons, next to a visit history and treatment plan screen.",
            ar: "تطبيق المريض يعرض تذكيراً بالعربية مع زرّي التأكيد وتغيير الموعد، بجانب شاشة سجل الزيارات وخطة العلاج.",
          },
          caption: {
            en: "Patient app: a reminder the day before, one tap to confirm or reschedule, and the full treatment plan.",
            ar: "تطبيق المريض: تذكير قبل الموعد بيوم، وتأكيد الموعد أو تغييره بلمسة واحدة، وخطة العلاج كاملة.",
          },
        },
      ],
    },
    stack: ["Next.js", "iOS and Android apps", "Booking API", "PostgreSQL", "SMS/WhatsApp reminders"],
    metrics: [
      { value: { en: "Fewer no-shows", ar: "غياب أقل" }, label: { en: "reminders and one-tap rescheduling", ar: "بالتذكيرات وتغيير الموعد بلمسة واحدة" } },
      { value: { en: "Online booking", ar: "حجز إلكتروني" }, label: { en: "per branch and per doctor", ar: "لكل فرع ولكل طبيب" } },
      { value: { en: "One screen", ar: "شاشة واحدة" }, label: { en: "for every chair at reception", ar: "لكل الكراسي في الاستقبال" } },
    ],
    media: work("concept-nakheel-dental", "nakheel"),
    order: 1,
    featured: true,
  },
  {
    slug: "concept-rawasi-materials",
    isPlaceholder: true,
    title: { en: "Rawasi Building Materials", ar: "رواسي لمواد البناء" },
    client: {
      name: { en: "Rawasi Building Materials", ar: "رواسي لمواد البناء" },
      monogram: "R",
      type: {
        en: "Building-materials distributor",
        ar: "موزّع لمواد البناء",
      },
      city: { en: "Qassim and Hail", ar: "القصيم وحائل" },
      market: "KSA",
    },
    services: ["business-systems"],
    tags: {
      en: ["Business system", "ERP", "Inventory", "ZATCA e-invoicing"],
      ar: ["نظام أعمال", "ERP", "مخزون", "فوترة زاتكا الإلكترونية"],
    },
    year: 2026,
    durationWeeks: 12,
    platforms: ["Web"],
    problem: {
      en: [
        "Rawasi sells building materials from warehouses and showrooms in two cities. Each branch kept its own stock in a spreadsheet, and the numbers rarely matched.",
        "Counting stock at month end took days. Invoices were typed by hand, so errors reached customers and tax reporting.",
      ],
      ar: [
        "تبيع رواسي مواد البناء من مستودعات ومعارض في مدينتين. وكان كل فرع يحتفظ بمخزونه في جدول منفصل، ونادراً ما تتطابق الأرقام.",
        "وكان جرد المخزون في نهاية الشهر يستغرق أياماً. وكانت الفواتير تُكتب يدوياً، فتصل الأخطاء إلى العملاء وإلى التقارير الضريبية.",
      ],
    },
    removed: {
      en: "We removed the per-branch spreadsheets, the manual invoice typing and the approvals that moved by phone call.",
      ar: "أزلنا جداول كل فرع، وكتابة الفواتير يدوياً، والموافقات التي كانت تجري عبر الهاتف.",
    },
    built: {
      features: {
        en: [
          "Stock across several warehouses, with transfers and purchase orders in one place.",
          "Sales with ZATCA e-invoices, issued in seconds and reported automatically.",
          "Role-based approvals and a manager dashboard with the numbers that matter.",
        ],
        ar: [
          "مخزون المستودعات كلها، مع التحويلات وطلبات الشراء، في مكان واحد.",
          "مبيعات بفواتير إلكترونية متوافقة مع زاتكا، تصدر خلال ثوانٍ وتُرسل تلقائياً.",
          "موافقات حسب الصلاحيات، ولوحة للمدير تعرض الأرقام المهمة.",
        ],
      },
      screens: [
        {
          alt: {
            en: "A tax invoice with line items, VAT, a QR code and a label showing it was reported to ZATCA.",
            ar: "فاتورة ضريبية تعرض البنود وضريبة القيمة المضافة ورمز QR وعلامة تفيد بالإبلاغ إلى زاتكا.",
          },
          caption: {
            en: "E-invoice: line items, VAT and QR code, ready to send to the customer once reported to ZATCA.",
            ar: "الفاتورة الإلكترونية: البنود والضريبة ورمز QR، جاهزة للإرسال إلى العميل بعد الإبلاغ إلى زاتكا.",
          },
        },
        {
          alt: {
            en: "Approvals queue listing purchase orders, transfers, discounts and returns waiting for a manager.",
            ar: "قائمة الموافقات تعرض أوامر شراء وتحويلات وخصومات ومرتجعات بانتظار المدير.",
          },
          caption: {
            en: "Approvals queue: purchase orders, transfers and discounts wait for a manager in one list.",
            ar: "قائمة الموافقات: أوامر الشراء والتحويلات والخصومات بانتظار المدير في قائمة واحدة.",
          },
        },
      ],
    },
    stack: ["Laravel", "React admin", "MySQL", "Queues", "Redis"],
    metrics: [
      { value: { en: "Faster stock counts", ar: "جرد أسرع" }, label: { en: "one stock record across every warehouse", ar: "سجل مخزون واحد لكل المستودعات" } },
      { value: { en: "Accurate invoices", ar: "فواتير دقيقة" }, label: { en: "e-invoices issued straight from the sale", ar: "فواتير إلكترونية تصدر مباشرة من عملية البيع" } },
      { value: { en: "Clear approvals", ar: "موافقات واضحة" }, label: { en: "one queue, by role", ar: "قائمة واحدة حسب الصلاحية" } },
    ],
    media: work("concept-rawasi-materials", "rawasi"),
    order: 2,
    featured: true,
  },
  {
    slug: "concept-masar-logistics",
    isPlaceholder: true,
    title: { en: "Masar Logistics", ar: "مسار للخدمات اللوجستية" },
    client: {
      name: { en: "Masar Logistics", ar: "مسار للخدمات اللوجستية" },
      monogram: "M",
      type: {
        en: "Last-mile delivery company",
        ar: "شركة توصيل للميل الأخير",
      },
      city: { en: "Jeddah and Makkah", ar: "جدة ومكة المكرمة" },
      market: "KSA",
    },
    services: ["mobile-apps", "business-systems"],
    tags: {
      en: ["Mobile app", "Dispatch dashboard", "Live tracking", "Proof of delivery"],
      ar: ["تطبيق جوال", "لوحة توزيع", "تتبع مباشر", "إثبات تسليم"],
    },
    year: 2026,
    durationWeeks: 9,
    platforms: ["iOS", "Android", "Web"],
    problem: {
      en: [
        "Masar delivers parcels across two cities. Dispatchers sent routes to drivers in WhatsApp groups and followed them up by phone.",
        "There was no proof of delivery, so disputes took days to settle. Customers kept calling to ask where their order was.",
      ],
      ar: [
        "تُوصّل مسار الطرود في مدينتين. وكان المنسّقون يرسلون المسارات إلى السائقين في مجموعات واتساب ويتابعونهم بالاتصال.",
        "ولم يكن هناك إثبات تسليم، فاستغرقت النزاعات أياماً حتى تُحسم. وظلّ العملاء يتصلون للسؤال عن طلباتهم.",
      ],
    },
    removed: {
      en: "We removed the dispatch groups, the paper delivery notes and most of the “where is my order” calls.",
      ar: "أزلنا مجموعات التوزيع، وإشعارات التسليم الورقية، ومعظم مكالمات «أين طلبي؟».",
    },
    built: {
      features: {
        en: [
          "A driver app with a route list, navigation hand-off and offline mode.",
          "Photo and signature proof of delivery at every stop.",
          "A dispatch dashboard with a live map, plus tracking links for customers.",
        ],
        ar: [
          "تطبيق للسائق يعرض قائمة المسار ويفتح الملاحة، ويعمل دون اتصال بالإنترنت.",
          "إثبات تسليم بالصورة والتوقيع عند كل محطة.",
          "لوحة توزيع بخريطة مباشرة، مع روابط تتبع للعملاء.",
        ],
      },
      screens: [
        {
          alt: {
            en: "Driver app screen to confirm a delivery with a photo and customer signature, next to a customer tracking link showing 11 minutes to arrival.",
            ar: "شاشة تطبيق السائق لتأكيد التسليم بالصورة وتوقيع العميل، بجانب رابط تتبع للعميل يعرض وصولاً خلال 11 دقيقة.",
          },
          caption: {
            en: "Driver app and tracking link: photo and signature at the door, and customers see roughly when their order will arrive.",
            ar: "تطبيق السائق ورابط التتبع: صورة وتوقيع عند الباب، ويرى العميل الوقت التقريبي لوصول طلبه.",
          },
        },
        {
          alt: {
            en: "Dispatch dashboard report for the last 30 days with deliveries per driver, on-time rate and a table of drivers.",
            ar: "تقرير لوحة التوزيع لآخر 30 يوماً يعرض التوصيلات لكل سائق ونسبة الالتزام بالموعد وجدولاً بالسائقين.",
          },
          caption: {
            en: "Dispatch reports: deliveries per driver, on-time rate and customer calls over the last 30 days.",
            ar: "تقارير التوزيع: التوصيلات لكل سائق ونسبة الالتزام بالموعد ومكالمات العملاء خلال آخر 30 يوماً.",
          },
        },
      ],
    },
    stack: ["iOS and Android apps", "Web dispatch dashboard", "Live maps", "Push notifications"],
    metrics: [
      { value: { en: "Proof at every stop", ar: "إثبات عند كل محطة" }, label: { en: "photo and signature", ar: "بالصورة والتوقيع" } },
      { value: { en: "Fewer “where is it?” calls", ar: "مكالمات «أين طلبي؟» أقل" }, label: { en: "tracking links for customers", ar: "روابط تتبع للعملاء" } },
      { value: { en: "One dispatch view", ar: "لوحة توزيع واحدة" }, label: { en: "every driver on a live map", ar: "كل السائقين على خريطة مباشرة" } },
    ],
    media: work("concept-masar-logistics", "masar"),
    order: 3,
    featured: true,
  },
  {
    slug: "concept-daftar",
    isPlaceholder: true,
    title: { en: "Daftar", ar: "دفتر" },
    client: {
      name: { en: "Daftar", ar: "دفتر" },
      monogram: "د",
      type: {
        en: "Retail SaaS startup",
        ar: "شركة ناشئة تقدّم منصة SaaS لمحلات التجزئة",
      },
      city: { en: "Saudi Arabia and Egypt", ar: "السعودية ومصر" },
      market: "KSA+EGY",
    },
    services: ["saas", "websites"],
    tags: {
      en: ["SaaS", "Multi-tenant", "Subscriptions", "Arabic-first"],
      ar: ["منصة SaaS", "متعددة العملاء", "اشتراكات", "عربية أولاً"],
    },
    year: 2026,
    durationWeeks: 14,
    platforms: ["Web", "iOS", "Android"],
    problem: {
      en: [
        "Daftar began as an idea and a spreadsheet that a few shop owners used every day. It worked, but only with the founders' help.",
        "To grow, Daftar needed shops to sign up alone, pay monthly and get Arabic receipts. The founders needed to see revenue and shops in one place.",
      ],
      ar: [
        "بدأت دفتر بفكرة وجدول بيانات يستخدمه بعض أصحاب المحلات كل يوم. كان يعمل، لكن بمساعدة المؤسسين فقط.",
        "ولكي تنمو المنصة، احتاجت المحلات إلى التسجيل بنفسها والدفع شهرياً واستلام إيصالات بالعربية. واحتاج المؤسسون إلى رؤية الإيرادات والمحلات في مكان واحد.",
      ],
    },
    removed: {
      en: "We removed the manual onboarding calls, the spreadsheet copies per shop and the invoices sent by hand each month.",
      ar: "أزلنا مكالمات التسجيل اليدوية، ونسخ الجداول لكل محل، والفواتير التي كانت تُرسل يدوياً كل شهر.",
    },
    built: {
      features: {
        en: [
          "Self-serve sign-up with a separate workspace for every shop.",
          "A web point of sale, a daily sales and expense ledger, and Arabic and English receipts.",
          "Monthly subscription billing and an admin console for revenue, shops and support.",
        ],
        ar: [
          "تسجيل ذاتي مع مساحة عمل مستقلة لكل محل.",
          "نقطة بيع على الويب، ودفتر يومي للمبيعات والمصروفات، وإيصالات بالعربية والإنجليزية.",
          "فوترة اشتراكات شهرية، ولوحة إدارة للإيرادات والمحلات والدعم.",
        ],
      },
      screens: [
        {
          alt: {
            en: "Pricing page with three monthly plans: Starter, Growth and Business.",
            ar: "صفحة الأسعار تعرض ثلاث باقات شهرية: المبتدئ والنمو والأعمال.",
          },
          caption: {
            en: "Pricing page: three monthly plans, one price per shop, cancel any month.",
            ar: "صفحة الأسعار: ثلاث باقات شهرية، وسعر واحد لكل محل، وإلغاء في أي شهر.",
          },
        },
        {
          alt: {
            en: "Admin console showing monthly recurring revenue, active shops, trial-to-paid rate and a revenue chart.",
            ar: "لوحة الإدارة تعرض الإيراد الشهري المتكرر والمحلات النشطة ونسبة التحويل من التجربة إلى الدفع ومخططاً للإيرادات.",
          },
          caption: {
            en: "Admin console: monthly revenue, active shops and trial conversion across all shops.",
            ar: "لوحة الإدارة: الإيراد الشهري والمحلات النشطة ونسبة التحويل من التجربة إلى الاشتراك لكل المحلات.",
          },
        },
      ],
    },
    stack: ["Next.js", "Laravel API", "PostgreSQL", "Background jobs", "Sentry"],
    metrics: [
      { value: { en: "Self-serve sign-up", ar: "تسجيل ذاتي" }, label: { en: "a workspace for every shop", ar: "مساحة عمل لكل محل" } },
      { value: { en: "Monthly billing", ar: "فوترة شهرية" }, label: { en: "receipts in Arabic and English", ar: "إيصالات بالعربية والإنجليزية" } },
      { value: { en: "One admin view", ar: "لوحة إدارة واحدة" }, label: { en: "revenue, shops and support", ar: "الإيرادات والمحلات والدعم" } },
    ],
    media: work("concept-daftar", "daftar"),
    order: 4,
    featured: true,
  },
  {
    slug: "concept-alwaha-real-estate",
    isPlaceholder: true,
    title: { en: "Al-Waha Real Estate", ar: "الواحة للعقارات" },
    client: {
      name: { en: "Al-Waha Real Estate", ar: "الواحة للعقارات" },
      monogram: "W",
      type: {
        en: "Mid-size real-estate brokerage",
        ar: "شركة وساطة عقارية متوسطة الحجم",
      },
      city: { en: "Jeddah and Cairo", ar: "جدة والقاهرة" },
      market: "KSA+EGY",
    },
    services: ["websites", "business-systems"],
    tags: {
      en: ["Website", "CRM", "Lead management", "SEO"],
      ar: ["موقع إلكتروني", "CRM", "إدارة العملاء المحتملين", "تحسين محركات البحث"],
    },
    year: 2026,
    durationWeeks: 8,
    platforms: ["Web"],
    problem: {
      en: [
        "Al-Waha sells and rents property in Jeddah and Cairo. Agents posted each listing by hand on several portals, and the details often differed between them.",
        "Enquiries came from five channels: the website, portals, Instagram, WhatsApp and phone. Nobody could say who had followed up with whom.",
      ],
      ar: [
        "تبيع الواحة العقارات وتؤجرها في جدة والقاهرة. وكان الوسطاء ينشرون كل إعلان يدوياً على عدة بوابات، وغالباً ما تختلف التفاصيل بينها.",
        "وكانت الاستفسارات تصل من خمس قنوات: الموقع والبوابات وإنستغرام وواتساب والهاتف. ولم يكن أحد يعرف من تابع كل عميل.",
      ],
    },
    removed: {
      en: "We removed the repeated posting and the scattered enquiry inboxes. Each listing is entered once, and each lead has one owner.",
      ar: "أزلنا النشر المتكرر وصناديق الاستفسارات المتفرقة. يُدخَل كل إعلان مرة واحدة، ولكل عميل محتمل مسؤول واحد.",
    },
    built: {
      features: {
        en: [
          "A fast bilingual listings site with map search and a page for each property.",
          "A lightweight CRM that collects every lead and assigns it to an agent.",
          "Follow-up and viewing tracking, so no enquiry goes quiet.",
        ],
        ar: [
          "موقع إعلانات سريع بلغتين مع بحث على الخريطة وصفحة لكل عقار.",
          "نظام CRM خفيف يجمع كل عميل محتمل ويسنده إلى وسيط.",
          "متابعة للاتصالات والمعاينات حتى لا يبقى أي استفسار بلا رد.",
        ],
      },
      screens: [
        {
          alt: {
            en: "Map search for one district, with a list of villas, apartments and offices and price markers on the map.",
            ar: "بحث على الخريطة في أحد الأحياء مع قائمة بالفلل والشقق والمكاتب وعلامات الأسعار على الخريطة.",
          },
          caption: {
            en: "Map search: filter by area and price, and open a page for each property.",
            ar: "البحث على الخريطة: تصفية حسب الحي والسعر، وصفحة مستقلة لكل عقار.",
          },
        },
        {
          alt: {
            en: "CRM lead pipeline with columns from new lead to closed, showing each lead's source and next step.",
            ar: "مسار العملاء المحتملين في نظام CRM بأعمدة من عميل جديد إلى مُغلق، تعرض مصدر كل عميل وخطوته التالية.",
          },
          caption: {
            en: "Lead pipeline: every enquiry moves from new lead to closed, with its source and next step.",
            ar: "مسار العملاء: ينتقل كل استفسار من عميل جديد إلى مُغلق، مع مصدره وخطوته التالية.",
          },
        },
      ],
    },
    stack: ["Next.js", "Headless CMS", "Laravel CRM", "MySQL", "WhatsApp Business API"],
    metrics: [
      { value: { en: "One owner per lead", ar: "مسؤول واحد لكل عميل" }, label: { en: "every enquiry assigned to an agent", ar: "كل استفسار يُسند إلى وسيط" } },
      { value: { en: "Listings entered once", ar: "إدخال الإعلان مرة واحدة" }, label: { en: "one source for every channel", ar: "مصدر واحد لكل القنوات" } },
      { value: { en: "Fast pages", ar: "صفحات سريعة" }, label: { en: "built for mobile networks", ar: "مهيّأة لشبكات الجوال" } },
    ],
    media: work("concept-alwaha-real-estate", "alwaha"),
    order: 5,
    featured: true,
  },
  {
    slug: "concept-tamr-coffee",
    isPlaceholder: true,
    title: { en: "Tamr Coffee Roasters", ar: "تمر لتحميص القهوة" },
    client: {
      name: { en: "Tamr Coffee Roasters", ar: "تمر لتحميص القهوة" },
      monogram: "T",
      type: { en: "Specialty coffee roaster", ar: "محمصة قهوة مختصة" },
      city: { en: "Khobar", ar: "الخبر" },
      market: "KSA",
    },
    services: ["websites"],
    tags: {
      en: ["Website", "E-commerce", "B2B portal"],
      ar: ["موقع إلكتروني", "تجارة إلكترونية", "بوابة جملة"],
    },
    year: 2026,
    durationWeeks: 7,
    platforms: ["Web"],
    problem: {
      en: [
        "Tamr roasts specialty coffee. Retail orders came through a generic store template that looked like every other shop, and customers had to reorder every time.",
        "Wholesale cafés ordered by phone, so prices and quantities were written down and sometimes misheard.",
      ],
      ar: [
        "تحمّص تمر القهوة المختصة. وكانت طلبات التجزئة تأتي عبر قالب متجر عام يشبه كل المتاجر الأخرى، وعلى العميل أن يعيد الطلب في كل مرة.",
        "أما المقاهي بالجملة فكانت تطلب عبر الهاتف، فتُدوَّن الأسعار والكميات يدوياً، وقد يقع خطأ في سماعها.",
      ],
    },
    removed: {
      en: "We removed the generic template and the phone orders. Retail customers subscribe once, and cafés reorder in a few taps.",
      ar: "أزلنا القالب العام والطلبات الهاتفية. يشترك عملاء التجزئة مرة واحدة، وتعيد المقاهي طلبها بنقرات قليلة.",
    },
    built: {
      features: {
        en: [
          "A custom storefront with weekly, fortnightly or monthly coffee subscriptions.",
          "A wholesale portal with each café's own price list and repeat orders.",
          "Mada and Apple Pay checkout, with a back office for roasting and delivery.",
        ],
        ar: [
          "متجر مخصص باشتراكات قهوة أسبوعية أو كل أسبوعين أو شهرية.",
          "بوابة للجملة بقائمة أسعار خاصة بكل مقهى وإعادة طلب سريعة.",
          "دفع عبر مدى وApple Pay، ولوحة إدارة خلفية للتحميص والتوصيل.",
        ],
      },
      screens: [
        {
          alt: {
            en: "Subscription builder where the customer picks a coffee, a grind and a delivery interval, with the price shown.",
            ar: "منشئ الاشتراك يختار فيه العميل نوع القهوة ودرجة الطحن وتكرار التوصيل، مع عرض السعر.",
          },
          caption: {
            en: "Subscription builder: pick the coffee, the grind and how often; skip, pause or cancel any time.",
            ar: "إعداد الاشتراك: اختر القهوة ودرجة الطحن وتكرار التوصيل، وتخطَّ أو أوقف أو ألغِ متى شئت.",
          },
        },
        {
          alt: {
            en: "Wholesale portal with a café's usual order, its own prices, a subtotal and a list of recent deliveries.",
            ar: "بوابة الجملة تعرض الطلب المعتاد لأحد المقاهي بأسعاره الخاصة والمجموع الفرعي وقائمة بآخر الطلبات المسلّمة.",
          },
          caption: {
            en: "Wholesale portal: a café reorders its usual items at its own prices in a few taps.",
            ar: "بوابة الجملة: يعيد المقهى طلبه المعتاد بأسعاره الخاصة بنقرات قليلة.",
          },
        },
      ],
    },
    stack: ["Next.js commerce", "Laravel back office", "Mada/Apple Pay"],
    metrics: [
      { value: { en: "Repeat orders", ar: "طلبات متكررة" }, label: { en: "coffee subscriptions with skip and pause", ar: "اشتراكات قهوة مع التخطي والإيقاف المؤقت" } },
      { value: { en: "Wholesale online", ar: "الجملة عبر الإنترنت" }, label: { en: "each café's own price list", ar: "قائمة أسعار خاصة بكل مقهى" } },
      { value: { en: "Local checkout", ar: "دفع محلي" }, label: { en: "Mada and Apple Pay", ar: "مدى وApple Pay" } },
    ],
    media: work("concept-tamr-coffee", "tamr"),
    order: 6,
    featured: false,
  },
];

/** Labels used on case-study pages (kept next to the content so both locales stay in sync). */
export const caseStudyLabels = {
  year: { en: "Year", ar: "السنة" },
  summary: {
    client: { en: "Client", ar: "العميل" },
    market: { en: "Market", ar: "السوق" },
    services: { en: "Services", ar: "الخدمات" },
    timeline: { en: "Timeline", ar: "المدة" },
    platforms: { en: "Platforms", ar: "المنصات" },
  },
  sections: {
    problem: { en: "The problem", ar: "المشكلة" },
    removed: { en: "What we removed", ar: "ما أزلناه" },
    built: { en: "What we built", ar: "ما بنيناه" },
    results: { en: "What it's designed to improve", ar: "ما صُمِّم لتحسينه" },
    stack: { en: "Built with", ar: "بُني باستخدام" },
  },
  nextProject: { en: "Next project", ar: "المشروع التالي" },
  /** Caption under the context still (third gallery image). */
  contextCaption: { en: "Concept project, shown in context", ar: "مشروع توضيحي في سياقه" },
  /** Alt text for the case hero cover. */
  heroAlt: (title: Localized<string>): Localized<string> => ({
    en: `${title.en}: concept project cover`,
    ar: `${title.ar}: غلاف مشروع توضيحي`,
  }),
  /** Separator for inline lists (tags, services, platforms). */
  listSeparator: { en: ", ", ar: "، " },
  weeks: (n: number): Localized<string> => ({
    en: n === 1 ? "1 week" : `${n} weeks`,
    ar: n === 1 ? "أسبوع واحد" : n === 2 ? "أسبوعان" : n <= 10 ? `${n} أسابيع` : `${n} أسبوعاً`,
  }),
  markets: {
    KSA: { en: "Saudi Arabia", ar: "السعودية" },
    EGY: { en: "Egypt", ar: "مصر" },
    "KSA+EGY": { en: "Saudi Arabia and Egypt", ar: "السعودية ومصر" },
  } satisfies Record<CaseStudy["client"]["market"], Localized<string>>,
  services: {
    websites: { en: "Websites", ar: "مواقع إلكترونية" },
    "business-systems": { en: "Business systems", ar: "أنظمة أعمال" },
    "mobile-apps": { en: "Mobile apps", ar: "تطبيقات جوال" },
    saas: { en: "SaaS", ar: "منصات SaaS" },
  } satisfies Record<ServiceSlug, Localized<string>>,
  platforms: {
    Web: { en: "Web", ar: "الويب" },
    iOS: { en: "iOS", ar: "iOS" },
    Android: { en: "Android", ar: "أندرويد" },
  } satisfies Record<Platform, Localized<string>>,
} as const;

/** Kept for components that already import it. Same text as caseStudyLabels.contextCaption. */
export const CONTEXT_CAPTION = caseStudyLabels.contextCaption;

/** Join a localized list with the right separator ("، " in Arabic). */
export function joinList(items: string[], locale: string): string {
  return items.join(pick(caseStudyLabels.listSeparator, locale));
}

/** Pick the right language, falling back to English. */
export function pick<T>(value: Localized<T>, locale: string): T {
  return locale === "ar" ? value.ar : value.en;
}

/** True when the small "Concept" badge should render for this study. Driven by siteConfig. */
export function shouldShowConceptBadge(study: Pick<CaseStudy, "isPlaceholder">) {
  return showConceptBadge && study.isPlaceholder;
}

export function getCaseStudies(featuredOnly = false) {
  const list = [...dummyCaseStudies].sort((a, b) => a.order - b.order);
  return featuredOnly ? list.filter((c) => c.featured) : list;
}

export function getCaseStudy(slug: string) {
  return dummyCaseStudies.find((c) => c.slug === slug);
}

export function getCaseStudiesByService(service: ServiceSlug) {
  return getCaseStudies().filter((c) => c.services.includes(service));
}
