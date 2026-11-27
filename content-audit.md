# Content audit — Izmeel Studio

Generated for bilingual review. **No code was changed.**

Legend: **MISSING** = absent in that locale · **HARDCODED** = not in messages / one language only · **UNUSED** = in JSON but not clearly referenced.

---

## Global chrome (all pages)

### SEO / meta (layout + per-page)

| key or file:line | EN | AR |
|---|---|---|
| `meta.domain` | izmeelstudio.com | izmeelstudio.com |
| `meta.email` | hello@izmeelstudio.com | hello@izmeelstudio.com |
| `meta.homeDescription` | Izmeel Studio designs and builds websites, business systems, mobile apps and SaaS products for growing companies in Saudi Arabia and Egypt, in Arabic and English from day one. | يصمّم إزميل ستوديو ويبني المواقع وأنظمة الأعمال وتطبيقات الجوال ومنصات SaaS للشركات النامية في السعودية ومصر، بالعربية والإنجليزية من اليوم الأول. |
| `meta.homeTitle` | Izmeel Studio · Websites, business systems and apps | إزميل ستوديو · مواقع وأنظمة أعمال وتطبيقات |
| `meta.ogAlt` | Izmeel Studio. Precisely carved, built to last. | إزميل ستوديو. منحوتة بدقة، مبنية لتدوم |
| `meta.pages.contact.description` | Tell us what you need. We reply within one working day. | أخبرنا بما تحتاجه، ونرد عليك خلال يوم عمل واحد. |
| `meta.pages.contact.title` | Start a project | ابدأ مشروعك |
| `meta.pages.process.description` | Understand, measure, carve, test, deliver: the five steps every Izmeel Studio project follows. | نفهم، نقيس، ننحت، نختبر، نسلّم: الخطوات الخمس التي يمر بها كل مشروع في إزميل ستوديو. |
| `meta.pages.process.title` | Process | آلية العمل |
| `meta.pages.services.description` | Websites, business systems and ERP, mobile apps and SaaS products, designed and built in Arabic and English. | مواقع، وأنظمة أعمال وERP، وتطبيقات جوال، ومنصات SaaS، نصمّمها ونبنيها بالعربية والإنجليزية. |
| `meta.pages.services.title` | Services | الخدمات |
| `meta.pages.studio.description` | Izmeel is Arabic for chisel. Meet the studio behind the name. | الإزميل أداة النحّات. تعرّف على الاستوديو الذي يحمل هذا الاسم. |
| `meta.pages.studio.title` | Studio | الاستوديو |
| `meta.pages.work.description` | Six concept projects that show how we build websites, systems and apps. | ستة مشاريع توضيحية تعرض طريقتنا في بناء المواقع والأنظمة والتطبيقات. |
| `meta.pages.work.title` | Concept work | مشاريع توضيحية |
| `meta.siteName` | Izmeel Studio | إزميل ستوديو |
| `meta.titleTemplate` | {page} · Izmeel Studio | {page} · إزميل ستوديو |

### Header / nav

| key or file:line | EN | AR |
|---|---|---|
| `nav.closeMenu` | Close menu | إغلاق القائمة |
| `nav.contact` | Contact | تواصل معنا |
| `nav.langAr` | ع | ع |
| `nav.langEn` | EN | EN |
| `nav.openMenu` | Open menu | فتح القائمة |
| `nav.process` | Process | آلية العمل |
| `nav.services` | Services | الخدمات |
| `nav.skipToContent` | Skip to content | انتقل إلى المحتوى |
| `nav.startProject` | Start a project | ابدأ مشروعك |
| `nav.studio` | Studio | الاستوديو |
| `nav.switchLanguage` | عربي | English |
| `nav.work` | Work | أعمالنا |
| `components/brand/Logo.tsx:aria-label` | Izmeel Studio | HARDCODED |
| `components/layout/Header.tsx:aria-label Primary` | Primary | HARDCODED |
| `components/layout/Header.tsx:aria-label Mobile` | Mobile | HARDCODED |
| `components/brand/Loader/Loader.tsx:aria-label` | Loading | HARDCODED |
| `components/motion/TransitionProvider.tsx:sr-only` | Loading page | HARDCODED |

### Footer

| key or file:line | EN | AR |
|---|---|---|
| `footer.backToTop` | Back to top | العودة إلى الأعلى |
| `footer.contact` | Contact | تواصل معنا |
| `footer.location` | Riyadh, Saudi Arabia | الرياض، المملكة العربية السعودية |
| `footer.privacy` | Privacy | الخصوصية |
| `footer.reduceMotion` | Reduce motion | تقليل الحركة |
| `footer.rights` | © 2026 Izmeel Studio. All rights reserved. | © 2026 إزميل ستوديو. جميع الحقوق محفوظة. |
| `footer.services` | Services | الخدمات |
| `footer.social` | Follow us | تابعنا |
| `footer.studio` | Studio | الاستوديو |
| `footer.tagline` | Precisely carved, built to last. | منحوتة بدقة، مبنية لتدوم |
| `footer.terms` | Terms | الشروط |

### WhatsApp

| key or file:line | EN | AR |
|---|---|---|
| `whatsapp.label` | WhatsApp | واتساب |
| `whatsapp.prefill` | Hello Izmeel Studio, I'd like to talk about a project. | مرحباً إزميل ستوديو، أودّ الحديث عن مشروع. |
| `config/site.ts:whatsappUrl() EN` | Hello Izmeel Studio, I'd like to discuss a project. | — |
| `config/site.ts:whatsappUrl() AR` | — | مرحباً إزميل ستوديو، أود مناقشة مشروع. |
| `messages.whatsapp.prefill vs config drift` | messages: talk about a project \| config: discuss a project | messages: أودّ الحديث عن مشروع \| config: أود مناقشة مشروع |

### Media controls

| key or file:line | EN | AR |
|---|---|---|
| `media.pause` | Pause video | إيقاف الفيديو مؤقتاً |
| `media.play` | Play video | تشغيل الفيديو |

### Shared CTA band

| key or file:line | EN | AR |
|---|---|---|
| `cta.body` | Tell us what you need. Every project is priced after a short call, and we reply within one working day. | أخبرنا بما تحتاجه. نحدد سعر كل مشروع بعد مكالمة قصيرة، ونرد عليك خلال يوم عمل واحد. |
| `cta.primary` | Start a project | ابدأ مشروعك |
| `cta.title` | Have something to build? | لديك ما تريد بناءه؟ |
| `cta.whatsapp` | Message us on WhatsApp | راسلنا عبر واتساب |

---

## Home `/[locale]` (render order)

### Hero

| key or file:line | EN | AR |
|---|---|---|
| `hero.ctaPrimary` | Start a project | ابدأ مشروعك |
| `hero.ctaSecondary` | See the work | شاهد أعمالنا |
| `hero.headline` | Precisely carved, built to last. | منحوتة بدقة، مبنية لتدوم |
| `hero.label` | Websites · Business systems · Mobile apps · SaaS | مواقع · أنظمة أعمال · تطبيقات جوال · منصات SaaS |
| `hero.scrollCue` | Is this for you? | هل هذا لك؟ |
| `hero.support` | We design and build the websites, systems and apps that growing companies in Saudi Arabia and Egypt run on. Every project starts with a written plan, before any code. | نصمّم ونبني المواقع والأنظمة والتطبيقات التي تعمل بها الشركات النامية في السعودية ومصر. ويبدأ كل مشروع بخطة مكتوبة، قبل أي برمجة. |
| `hero.trust` | Websites, systems and apps · Arabic and English from day one | مواقع وأنظمة وتطبيقات · عربي وإنجليزي من أول يوم |

### Who it's for

| key or file:line | EN | AR |
|---|---|---|
| `who.after` | After | بعد |
| `who.before` | Before | قبل |
| `who.bridge` | Something else? Most projects fall into one of four kinds of work. | حالتك مختلفة؟ معظم المشاريع تندرج تحت أحد أربعة أنواع من العمل. |
| `who.dragHint` | Drag to compare | اسحب للمقارنة |
| `who.intro` | Three situations we see often. Drag the line to see what changes. | ثلاث حالات نصادفها كثيراً. اسحب الخط لترى ما الذي يتغيّر. |
| `who.mocks.chatLines[0]` | Is there a slot tomorrow? | هل يوجد موعد غداً؟ |
| `who.mocks.chatLines[1]` | Which doctor, please? | مع أي طبيب، من فضلك؟ |
| `who.mocks.chatLines[2]` | Sorry, I can't make it today. | أعتذر، لن أتمكن من الحضور اليوم. |
| `who.mocks.chatTitle` | Clinic bookings | حجوزات العيادة |
| `who.mocks.leadsCols[0]` | Name | الاسم |
| `who.mocks.leadsCols[1]` | Source | المصدر |
| `who.mocks.leadsCols[2]` | Called? | تم الاتصال؟ |
| `who.mocks.leadsTitle` | Leads (copy) | العملاء المحتملون (نسخة) |
| `who.mocks.sheetCols[0]` | Item | الصنف |
| `who.mocks.sheetCols[1]` | Qty | الكمية |
| `who.mocks.sheetCols[2]` | Price | السعر |
| `who.mocks.sheetCols[3]` | Invoice | الفاتورة |
| `who.mocks.sheetTitle` | stock_final_v3.xlsx | مخزون_نهائي_3.xlsx |
| `who.sliderLabel` | Compare before and after | قارن بين قبل وبعد |
| `who.tabs.clinics.problem` | Bookings arrive over WhatsApp, and missed appointments leave chairs empty. | الحجوزات تصل عبر واتساب، والمواعيد الفائتة تترك الكراسي فارغة. |
| `who.tabs.clinics.solution` | Online booking, reminders and a patient portal. Built with patient-data privacy in mind (PDPL). | حجز إلكتروني وتذكيرات وبوابة للمرضى. مبني مع مراعاة خصوصية بيانات المرضى (PDPL). |
| `who.tabs.clinics.tab` | Clinics | العيادات |
| `who.tabs.realEstate.problem` | An outdated website, and leads lost between WhatsApp and spreadsheets. | موقع قديم، وعملاء محتملون يضيعون بين واتساب وجداول البيانات. |
| `who.tabs.realEstate.solution` | A new website with a simple CRM, so every enquiry has an owner. | موقع جديد مع نظام بسيط لإدارة العملاء، فيكون لكل استفسار مسؤول. |
| `who.tabs.realEstate.tab` | Real estate and services | العقار والخدمات |
| `who.tabs.trading.problem` | Invoices and stock still live in Excel, and e-invoicing is on its way. | الفواتير والمخزون ما زالت في ملفات إكسل، والفوترة الإلكترونية تقترب. |
| `who.tabs.trading.solution` | One system for stock, sales and invoices, with ZATCA e-invoicing built in. | نظام واحد للمخزون والمبيعات والفواتير، وفوترة زاتكا الإلكترونية مدمجة فيه. |
| `who.tabs.trading.tab` | Trading and restaurants | التجارة والمطاعم |
| `who.title` | Does this sound like your business? | هل يشبه هذا عملك؟ |

### Services (home)

| key or file:line | EN | AR |
|---|---|---|
| `services.deadlineLabel` | Days left until the ZATCA e-invoicing deadline (1 Feb 2027) | الأيام المتبقية على موعد فوترة زاتكا الإلكترونية (1 فبراير 2027) |
| `services.explore` | See details → | التفاصيل ← |
| `services.intro` | Four kinds of work. We take each one from first sketch to launch. | أربعة أنواع من العمل، نتولى كلاً منها من الفكرة الأولى حتى الإطلاق. |
| `services.items.business-systems.deliverables[0]` | Stock, sales, purchasing and approvals in one place | المخزون والمبيعات والمشتريات والموافقات في مكان واحد |
| `services.items.business-systems.deliverables[1]` | A simple CRM and live dashboards | نظام بسيط لإدارة العملاء ولوحات متابعة لحظية |
| `services.items.business-systems.deliverables[2]` | ZATCA e-invoicing (Fatoora) integration | الربط مع منصة «فاتورة» من زاتكا |
| `services.items.business-systems.for` | For trading, distribution and restaurants. | لشركات التجارة والتوزيع والمطاعم. |
| `services.items.business-systems.promise` | Move the business off Excel and into one system. | انقل عملك من إكسل إلى نظام واحد. |
| `services.items.business-systems.title` | Business systems & ERP | أنظمة الأعمال وERP |
| `services.items.mobile-apps.deliverables[0]` | iOS and Android | iOS وأندرويد |
| `services.items.mobile-apps.deliverables[1]` | Booking, delivery and dispatch | الحجز والتوصيل وإدارة المناديب |
| `services.items.mobile-apps.deliverables[2]` | Notifications and reminders | الإشعارات والتذكيرات |
| `services.items.mobile-apps.for` | For clinics, delivery and service businesses. | للعيادات وشركات التوصيل والخدمات. |
| `services.items.mobile-apps.promise` | Your service, one tap away for your customers. | خدمتك في متناول عملائك بلمسة واحدة. |
| `services.items.mobile-apps.title` | Mobile apps | تطبيقات الجوال |
| `services.items.saas.deliverables[0]` | Multi-tenant from day one | متعددة العملاء من اليوم الأول |
| `services.items.saas.deliverables[1]` | Subscriptions and billing | الاشتراكات والفوترة |
| `services.items.saas.deliverables[2]` | An admin console that grows with you | لوحة إدارة تنمو مع منتجك |
| `services.items.saas.for` | For founders with a product idea. | لرواد الأعمال أصحاب فكرة منتج. |
| `services.items.saas.promise` | Turn a product idea into a subscription business. | حوّل فكرة منتجك إلى خدمة باشتراك. |
| `services.items.saas.title` | SaaS products | منصات SaaS |
| `services.items.websites.deliverables[0]` | Arabic and English, right-to-left done properly | عربي وإنجليزي، واتجاه من اليمين إلى اليسار كما ينبغي |
| `services.items.websites.deliverables[1]` | Company, booking and online-store sites | مواقع تعريفية ومواقع حجز ومتاجر إلكترونية |
| `services.items.websites.deliverables[2]` | Fast, and built to be found on Google | سريعة، ومهيّأة للظهور في نتائج جوجل |
| `services.items.websites.for` | For companies whose website is outdated, or missing. | للشركات التي لديها موقع قديم، أو لا موقع لها. |
| `services.items.websites.promise` | Websites that explain your business and bring in enquiries. | مواقع تشرح عملك وتجلب لك الاستفسارات. |
| `services.items.websites.title` | Websites | المواقع الإلكترونية |
| `services.quote` | Get a quote | اطلب عرض سعر |
| `services.relatedWork` | Related concept work | مشاريع توضيحية ذات صلة |
| `services.timelineNote` | Timeline and price are set in your written scope, after a short call. | تُحدَّد المدة والسعر في نطاق العمل المكتوب، بعد مكالمة قصيرة. |
| `services.title` | What we build | ما الذي نبنيه |
| `services.whatYouGet` | What you get | ما الذي تستلمه |

### Process (home)

| key or file:line | EN | AR |
|---|---|---|
| `process.blueprint.boxes[0]` | Sales | المبيعات |
| `process.blueprint.boxes[1]` | Stock | المخزون |
| `process.blueprint.boxes[2]` | Invoices | الفواتير |
| `process.blueprint.boxes[3]` | Team | الفريق |
| `process.blueprint.boxes[4]` | Customers | العملاء |
| `process.blueprint.checks[0]` | Arabic | العربية |
| `process.blueprint.checks[1]` | English | الإنجليزية |
| `process.blueprint.checks[2]` | Mobile | الجوال |
| `process.blueprint.checks[3]` | Data | البيانات |
| `process.blueprint.dimensions[0]` | Scope | النطاق |
| `process.blueprint.dimensions[1]` | Timeline | المدة |
| `process.blueprint.dimensions[2]` | Price | السعر |
| `process.intro` | Whatever we build, the work follows the same five steps, and you always know which one we're on. | مهما كان ما نبنيه، يمر العمل بالخطوات الخمس نفسها، وتعرف دائماً في أيّها نحن. |
| `process.steps.carve.body` | We design and build in short cycles you can see and comment on. | نصمّم ونبني على دورات قصيرة، تطّلع عليها وتبدي ملاحظاتك. |
| `process.steps.carve.deliverable` | working screens to review at the end of each cycle. | شاشات تعمل تراجعها في نهاية كل دورة. |
| `process.steps.carve.title` | Carve | ننحت |
| `process.steps.deliver.body` | We launch, train your team and hand over everything we agreed on. | نطلق المشروع، وندرّب فريقك، ونسلّمك كل ما اتفقنا عليه. |
| `process.steps.deliver.deliverable` | the live product, training and documentation. | المنتج قيد التشغيل، والتدريب، والتوثيق. |
| `process.steps.deliver.title` | Deliver | نسلّم |
| `process.steps.measure.body` | We turn that into a written scope: screens, integrations, timeline and price, agreed before any code. | نحوّل ذلك إلى نطاق عمل مكتوب: الشاشات والتكاملات والمدة والسعر، ونتفق عليها قبل أي برمجة. |
| `process.steps.measure.deliverable` | a written scope, plan and price. | نطاق عمل وخطة وسعر، مكتوبة. |
| `process.steps.measure.title` | Measure | نقيس |
| `process.steps.test.body` | We test on real devices, in Arabic and English, with real cases from your business. | نختبر على أجهزة حقيقية، بالعربية والإنجليزية، وبحالات فعلية من عملك. |
| `process.steps.test.deliverable` | a tested version, ready to launch. | نسخة مختبَرة، جاهزة للإطلاق. |
| `process.steps.test.title` | Test | نختبر |
| `process.steps.understand.body` | We learn how your business runs today: who does what, where the data lives, what slows you down. | نتعرّف على طريقة عملك اليوم: من يتولى ماذا، وأين توجد بياناتك، وما الذي يبطئك. |
| `process.steps.understand.deliverable` | a short summary of how you work, and what to fix first. | ملخص لطريقة عملكم، وما ينبغي إصلاحه أولاً. |
| `process.steps.understand.title` | Understand | نفهم |
| `process.title` | How a project runs | كيف يسير المشروع |
| `process.youGet` | You get: | تستلم: |

### Work gallery (home)

| key or file:line | EN | AR |
|---|---|---|
| `work.concept` | Concept | مشروع توضيحي |
| `work.conceptNote` | Concept project. The client is fictional; the design and the build approach are ours. | مشروع توضيحي. العميل افتراضي، أما التصميم وطريقة البناء فمن عملنا. |
| `work.contextCaption` | Concept, shown in context | مشروع توضيحي في سياقه |
| `work.cursorView` | View | عرض |
| `work.filterAll` | All | الكل |
| `work.intro` | Six concept projects, built the way we would build yours. The clients are fictional; the screens are real designs. | ستة مشاريع توضيحية، صمّمناها كما نصمّم مشروعك. العملاء افتراضيون، والشاشات تصاميم حقيقية. |
| `work.layoutGrid` | Grid | شبكة |
| `work.layoutList` | List | قائمة |
| `work.nextProject` | Yours could be next. | قد يكون مشروعك التالي. |
| `work.startProject` | Start a project | ابدأ مشروعك |
| `work.title` | Concept work | مشاريع توضيحية |
| `work.viewCase` | View project → | عرض المشروع ← |

### Why us

| key or file:line | EN | AR |
|---|---|---|
| `why.intro` | Six things that hold on every project. | ستة أمور ثابتة في كل مشروع. |
| `why.items[0].body` | Right-to-left is designed in from the first screen, not added at the end. | الاتجاه من اليمين إلى اليسار يُصمَّم من الشاشة الأولى، ولا يُضاف في النهاية. |
| `why.items[0].title` | Arabic and English from day one. | عربي وإنجليزي من اليوم الأول. |
| `why.items[1].body` | You see the scope, timeline and price in writing before work starts. | ترى النطاق والمدة والسعر مكتوبة قبل أن يبدأ العمل. |
| `why.items[1].title` | A written plan before any code. | خطة مكتوبة قبل أي برمجة. |
| `why.items[2].body` | Local payments: Mada, Apple Pay and STC Pay, plus Paymob and Fawry for Egypt. | مدفوعات محلية: مدى وApple Pay وSTC Pay، وPaymob وفوري لمصر. |
| `why.items[2].title` | Built for Saudi Arabia and Egypt. | مبنية للسعودية ومصر. |
| `why.items[3].body` | Built with patient-data privacy in mind (PDPL). | مبني مع مراعاة خصوصية بيانات المرضى (PDPL). |
| `why.items[3].title` | Privacy, considered for clinics. | الخصوصية حاضرة في أنظمة العيادات. |
| `why.items[4].body` | A new branch, feature or market shouldn't mean starting over, so we build the foundations for it. | إضافة فرع أو ميزة أو سوق جديدة لا ينبغي أن تعني البدء من الصفر، لذلك نبني الأساس لها. |
| `why.items[4].title` | Built to grow. | مبنية لتنمو. |
| `why.items[5].body` | By email or WhatsApp, whichever suits you. | عبر البريد الإلكتروني أو واتساب، كما يناسبك. |
| `why.items[5].title` | We reply within one working day. | نرد خلال يوم عمل واحد. |
| `why.title` | What you can count on | ما الذي يمكنك الاعتماد عليه |

### Packages (home; `showPackages=false` — not rendered)

| key or file:line | EN | AR |
|---|---|---|
| `packages.from` | From SAR | ابتداءً من |
| `packages.getQuote` | Get a quote | اطلب عرض سعر |
| `packages.includes.business-system[0]` | Mapping how you work | رسم طريقة عملكم |
| `packages.includes.business-system[1]` | Roles and workflows | الصلاحيات ومسارات العمل |
| `packages.includes.business-system[2]` | Dashboards and reports | لوحات المتابعة والتقارير |
| `packages.includes.business-system[3]` | Handover documentation | وثائق التسليم |
| `packages.includes.mobile-app[0]` | User flows | رحلات المستخدم |
| `packages.includes.mobile-app[1]` | iOS and Android build | بناء iOS وأندرويد |
| `packages.includes.mobile-app[2]` | App Store and Google Play submission | النشر على App Store وGoogle Play |
| `packages.includes.mobile-app[3]` | Notifications and analytics | الإشعارات والتحليلات |
| `packages.includes.saas-mvp[0]` | Multi-tenant core | أساس متعدد العملاء |
| `packages.includes.saas-mvp[1]` | Subscription billing | فوترة الاشتراكات |
| `packages.includes.saas-mvp[2]` | Admin console | لوحة الإدارة |
| `packages.includes.saas-mvp[3]` | Launch checklist | قائمة التحقق قبل الإطلاق |
| `packages.includes.website[0]` | Discovery and sitemap | الدراسة وخريطة الموقع |
| `packages.includes.website[1]` | Design in Arabic and English | التصميم بالعربية والإنجليزية |
| `packages.includes.website[2]` | Build and content editing | البناء وتحرير المحتوى |
| `packages.includes.website[3]` | Launch and training | الإطلاق والتدريب |
| `packages.intro` | Every project is priced after a short call. These are the usual places to start. | نحدد سعر كل مشروع بعد مكالمة قصيرة، وهذه نقاط البداية المعتادة. |
| `packages.items.business-system` | Business system | نظام أعمال |
| `packages.items.mobile-app` | Mobile app | تطبيق جوال |
| `packages.items.saas-mvp` | SaaS, first version | منصة SaaS، النسخة الأولى |
| `packages.items.website` | Website | موقع إلكتروني |
| `packages.quoted` | Priced after a short call | يُحدَّد السعر بعد مكالمة قصيرة |
| `packages.timeline` | Timeline set in your scope | تُحدَّد المدة في نطاق العمل |
| `packages.title` | Starting points | نقاط البداية |
| `packages.typicalTimeline` | Timeline set in your scope | تُحدَّد المدة في نطاق العمل |

### Contact (home section)

| key or file:line | EN | AR |
|---|---|---|
| `contact.budgets.haveBudget` | I have a budget in mind | لدي ميزانية تقريبية |
| `contact.budgets.notSure` | Not sure yet | لم أحددها بعد |
| `contact.budgets.placeholder` | Choose one | اختر خياراً |
| `contact.countries.EG` | Egypt | مصر |
| `contact.countries.OTHER` | Another country | دولة أخرى |
| `contact.countries.SA` | Saudi Arabia | السعودية |
| `contact.errors.consent` | Please accept the privacy policy to continue. | يُرجى الموافقة على سياسة الخصوصية للمتابعة. |
| `contact.errors.email` | Please enter a valid email address. | يُرجى إدخال بريد إلكتروني صحيح. |
| `contact.errors.generic` | Your message didn't send. Please try again, or reach us directly: | لم تُرسَل رسالتك. يُرجى المحاولة مجدداً، أو التواصل معنا مباشرة: |
| `contact.errors.messageLength` | Please write between 20 and 2,000 characters. | يُرجى كتابة ما بين 20 و2000 حرف. |
| `contact.errors.rateLimit` | Too many attempts. Please wait a few minutes, or message us on WhatsApp. | محاولات كثيرة. يُرجى الانتظار بضع دقائق، أو مراسلتنا عبر واتساب. |
| `contact.errors.required` | Please fill in this field. | يُرجى تعبئة هذا الحقل. |
| `contact.fields.budget` | Budget | الميزانية |
| `contact.fields.company` | Company | الشركة |
| `contact.fields.consent` | I agree to the privacy policy | أوافق على سياسة الخصوصية |
| `contact.fields.country` | Country | الدولة |
| `contact.fields.email` | Email | البريد الإلكتروني |
| `contact.fields.message` | Tell us about the project | حدّثنا عن المشروع |
| `contact.fields.messageHint` | How things work today, what isn't working, and what you'd like instead. | كيف يسير العمل اليوم، وما الذي لا ينجح، وما الذي تريده بدلاً منه. |
| `contact.fields.name` | Your name | الاسم |
| `contact.fields.optional` | optional | اختياري |
| `contact.fields.phone` | Phone or WhatsApp | الجوال أو واتساب |
| `contact.fields.privacyLink` | Privacy | الخصوصية |
| `contact.fields.service` | What do you need? | ما الذي تحتاجه؟ |
| `contact.fields.submit` | Send | أرسل |
| `contact.fields.timeline` | When do you need it? | متى تحتاجه؟ |
| `contact.intro` | A few details are enough. We reply within one working day with the next step. | تكفينا بعض التفاصيل، ونرد عليك خلال يوم عمل واحد بالخطوة التالية. |
| `contact.openMaps` | Open in Maps | افتح في الخرائط |
| `contact.preferWhatsApp` | Prefer WhatsApp? | تفضّل واتساب؟ |
| `contact.riyadh` | Riyadh, Saudi Arabia | الرياض، المملكة العربية السعودية |
| `contact.sending` | Sending… | جارٍ الإرسال… |
| `contact.services.business-system` | Business system / ERP | نظام أعمال / ERP |
| `contact.services.mobile-app` | Mobile app | تطبيق جوال |
| `contact.services.not-sure` | Not sure yet | لم أحدد بعد |
| `contact.services.saas` | SaaS product | منصة SaaS |
| `contact.services.website` | Website | موقع إلكتروني |
| `contact.success` | Thank you. Your message has arrived, and we'll reply within one working day. | شكراً لك. وصلتنا رسالتك، وسنرد عليك خلال يوم عمل واحد. |
| `contact.timelines.1-3` | Within 1–3 months | خلال شهر إلى ثلاثة أشهر |
| `contact.timelines.3-6` | Within 3–6 months | خلال ثلاثة إلى ستة أشهر |
| `contact.timelines.asap` | As soon as possible | في أقرب وقت ممكن |
| `contact.timelines.exploring` | Just exploring for now | أستكشف الخيارات حالياً |
| `contact.title` | Start a project | ابدأ مشروعك |
| `components/sections/ContactForm.tsx:error link label` | WhatsApp | HARDCODED |
| `components/sections/ContactForm.tsx:honeypot label` | Website | HARDCODED |
| `app/api/contact/route.ts:JSON error message` | We couldn't send this right now. Message us on WhatsApp or email hello@izmeelstudio.com. | HARDCODED |
| `app/api/contact/route.ts:internal email subject` | New project enquiry · {name} | HARDCODED |

---

## Work index `/[locale]/work`

| key or file:line | EN | AR |
|---|---|---|
| `work.concept` | Concept | مشروع توضيحي |
| `work.conceptNote` | Concept project. The client is fictional; the design and the build approach are ours. | مشروع توضيحي. العميل افتراضي، أما التصميم وطريقة البناء فمن عملنا. |
| `work.contextCaption` | Concept, shown in context | مشروع توضيحي في سياقه |
| `work.cursorView` | View | عرض |
| `work.filterAll` | All | الكل |
| `work.intro` | Six concept projects, built the way we would build yours. The clients are fictional; the screens are real designs. | ستة مشاريع توضيحية، صمّمناها كما نصمّم مشروعك. العملاء افتراضيون، والشاشات تصاميم حقيقية. |
| `work.layoutGrid` | Grid | شبكة |
| `work.layoutList` | List | قائمة |
| `work.nextProject` | Yours could be next. | قد يكون مشروعك التالي. |
| `work.startProject` | Start a project | ابدأ مشروعك |
| `work.title` | Concept work | مشاريع توضيحية |
| `work.viewCase` | View project → | عرض المشروع ← |
| `meta.pages.work.description` | Six concept projects that show how we build websites, systems and apps. | ستة مشاريع توضيحية تعرض طريقتنا في بناء المواقع والأنظمة والتطبيقات. |
| `meta.pages.work.title` | Concept work | مشاريع توضيحية |

### Case chrome (`caseStudy` messages + `caseStudyLabels`)

| key or file:line | EN | AR |
|---|---|---|
| `caseStudy.conceptBanner` | Concept project: a fictional client, shown to explain how we work. | مشروع توضيحي: عميل افتراضي، نعرضه لنوضّح طريقة عملنا. |
| `caseStudy.results` | What it's designed to improve | ما صُمِّم لتحسينه |
| `caseStudyLabels.label.year:L609` | Year | السنة |
| `caseStudyLabels.label.summary:L611` | Client | العميل |
| `caseStudyLabels.label.summary:L612` | Market | السوق |
| `caseStudyLabels.label.summary:L613` | Services | الخدمات |
| `caseStudyLabels.label.summary:L614` | Timeline | المدة |
| `caseStudyLabels.label.summary:L615` | Platforms | المنصات |
| `caseStudyLabels.label.section:L618` | The problem | المشكلة |
| `caseStudyLabels.removed:L619` | What we removed | ما أزلناه |
| `caseStudyLabels.removed:L620` | What we built | ما بنيناه |
| `caseStudyLabels.removed:L621` | What it's designed to improve | ما صُمِّم لتحسينه |
| `caseStudyLabels.removed:L622` | Built with | بُني باستخدام |
| `caseStudyLabels.removed:L624` | Next project | المشروع التالي |
| `caseStudyLabels.label.nextProject:L630` | Saudi Arabia | السعودية |
| `caseStudyLabels.label.section:L631` | Egypt | مصر |
| `caseStudyLabels.label.section:L632` | Saudi Arabia and Egypt | السعودية ومصر |
| `caseStudyLabels.label.section:L635` | Websites | مواقع إلكترونية |
| `caseStudyLabels.label.section:L636` | Business systems | أنظمة أعمال |
| `caseStudyLabels.label.section:L637` | Mobile apps | تطبيقات جوال |
| `caseStudyLabels.label.section:L638` | SaaS | منصات SaaS |
| `caseStudyLabels.label.section:L641` | Web | الويب |
| `caseStudyLabels.label.section:L642` | iOS | iOS |
| `caseStudyLabels.label.section:L643` | Android | أندرويد |
| `caseStudyLabels.weeks(n)` | {n} weeks | أسبوع واحد \| أسبوعان \| {n} أسابيع \| {n} أسبوعاً |
| `app/[locale]/work/[slug]/page.tsx:heroAlt` | Cover for the {clientName} project: {clientType} | غلاف مشروع {clientName}: {clientType} |
| `content/case-studies.dummy.ts:CONTEXT_CAPTION` | Concept, shown in context | مفهوم، معروض في سياقه |
| `messages.work.contextCaption (duplicate)` | Concept, shown in context | مشروع توضيحي في سياقه |

### Case `concept-nakheel-dental`

| key or file:line | EN | AR |
|---|---|---|
| `case:concept-nakheel-dental.title:L95` | Nakheel Dental Clinics | عيادات نخيل لطب الأسنان |
| `case:concept-nakheel-dental.client.name:L97` | Nakheel Dental Clinics | عيادات نخيل لطب الأسنان |
| `case:concept-nakheel-dental.client.type:L99` | Three-branch dental clinic group | مجموعة عيادات أسنان من ثلاثة فروع |
| `case:concept-nakheel-dental.client.type:L103` | Jeddah | جدة |
| `case:concept-nakheel-dental.removed:L124` | We removed the shared sheet, the booking by direct message and the manual reminder calls. Every booking now goes into one calendar per branch and doctor. | أزلنا الجدول المشترك والحجز عبر الرسائل المباشرة ومكالمات التذكير اليدوية. أصبح كل حجز يُسجَّل في تقويم واحد لكل فرع ولكل طبيب. |
| `case:concept-nakheel-dental.screen.alt:L143` | Reception dashboard showing a chair timeline for one branch, with booked slots, reminders sent and no-shows for the day. | لوحة الاستقبال تعرض جدولاً زمنياً للكراسي في أحد الفروع، مع المواعيد المحجوزة والتذكيرات المرسلة وحالات الغياب لليوم. |
| `case:concept-nakheel-dental.screen.caption:L147` | Reception dashboard: every chair and every booking for one branch, with today's reminders and no-shows. | لوحة الاستقبال: كل كرسي وكل حجز في فرع واحد، مع تذكيرات اليوم وحالات الغياب. |
| `case:concept-nakheel-dental.screen.alt:L153` | Patient app showing an Arabic reminder with confirm and reschedule buttons, next to a visit history and treatment plan screen. | تطبيق المريض يعرض تذكيراً بالعربية مع زرّي التأكيد وتغيير الموعد، بجانب شاشة سجل الزيارات وخطة العلاج. |
| `case:concept-nakheel-dental.screen.caption:L157` | Patient app: a reminder the day before, one tap to confirm or reschedule, and the full treatment plan. | تطبيق المريض: تذكير قبل الموعد بيوم، وتأكيد أو تغيير الموعد بنقرة واحدة، وخطة العلاج كاملة. |
| `case:concept-nakheel-dental.screen.caption:L162` | Nakheel chair timeline on the clinic reception screen | جدول كراسي نخيل على شاشة استقبال العيادة |
| `case:concept-nakheel-dental.metric.value:L170` | Fewer no-shows | تقليل الغياب |
| `case:concept-nakheel-dental.metric.value:L170` | reminders and one-tap rescheduling | بالتذكيرات وتغيير الموعد بلمسة واحدة |
| `case:concept-nakheel-dental.metric.value:L171` | Online booking | حجز إلكتروني |
| `case:concept-nakheel-dental.metric.value:L171` | per branch and per doctor | لكل فرع ولكل طبيب |
| `case:concept-nakheel-dental.metric.value:L172` | One screen | شاشة واحدة |
| `case:concept-nakheel-dental.metric.value:L172` | for every chair at reception | لكل الكراسي في الاستقبال |
| `case:concept-nakheel-dental.problem[0]` | Nakheel runs three dental clinics. Patients booked by phone or Instagram message, and receptionists copied each booking into a shared sheet by hand. | تدير نخيل ثلاث عيادات أسنان. كان المرضى يحجزون عبر الهاتف أو رسائل إنستغرام، ويدوّن موظفو الاستقبال كل حجز يدوياً في جدول مشترك. |
| `case:concept-nakheel-dental.problem[1]` | Two people sometimes booked the same chair for the same hour. Nobody sent reminders, so patients missed appointments and the chair stayed empty. | وأحياناً كان شخصان يحجزان الكرسي نفسه في الساعة نفسها. ولم تكن هناك تذكيرات، فيغيب المرضى عن مواعيدهم ويبقى الكرسي فارغاً. |
| `case:concept-nakheel-dental.built.features[0]` | Live slot booking per branch and doctor, in Arabic and English. | حجز مباشر للمواعيد المتاحة لكل فرع ولكل طبيب، بالعربية والإنجليزية. |
| `case:concept-nakheel-dental.built.features[1]` | An iOS and Android app with SMS and WhatsApp reminders, rescheduling and visit history. | تطبيق iOS وأندرويد مع تذكيرات عبر الرسائل القصيرة وواتساب، وإعادة جدولة وسجل زيارات. |
| `case:concept-nakheel-dental.built.features[2]` | A reception dashboard that shows every chair, every hour, on one screen. | لوحة استقبال تعرض كل كرسي وكل ساعة في شاشة واحدة. |
| `case:concept-nakheel-dental.tags` | Website, Mobile app, Bookings, Bilingual | موقع إلكتروني, تطبيق جوال, حجوزات, ثنائي اللغة |
| `case:concept-nakheel-dental.client.monogram` | N | N |
| `case:concept-nakheel-dental.year` | 2026 | 2026 |
| `case:concept-nakheel-dental.durationWeeks` | 10 | 10 |
| `case:concept-nakheel-dental.client.market` | KSA | KSA |
| `case:concept-nakheel-dental.platforms` | Web, iOS, Android | Web, iOS, Android |
| `case:concept-nakheel-dental.stack` | Next.js, iOS and Android apps, Booking API, PostgreSQL, SMS/WhatsApp reminders | Next.js, iOS and Android apps, Booking API, PostgreSQL, SMS/WhatsApp reminders |

### Case `concept-rawasi-materials`

| key or file:line | EN | AR |
|---|---|---|
| `case:concept-rawasi-materials.title:L181` | Rawasi Building Materials | رواسي لمواد البناء |
| `case:concept-rawasi-materials.client.name:L183` | Rawasi Building Materials | رواسي لمواد البناء |
| `case:concept-rawasi-materials.client.type:L185` | Building-materials distributor | موزّع لمواد البناء |
| `case:concept-rawasi-materials.client.type:L189` | Qassim and Hail | القصيم وحائل |
| `case:concept-rawasi-materials.removed:L210` | We removed the per-branch spreadsheets, the manual invoice typing and the approvals that moved by phone call. | أزلنا جداول كل فرع، وكتابة الفواتير يدوياً، والموافقات التي كانت تتم بالاتصال الهاتفي. |
| `case:concept-rawasi-materials.screen.alt:L229` | A ZATCA tax invoice with line items, VAT, a QR code and a label showing it was reported to ZATCA. | فاتورة ضريبية متوافقة مع زاتكا تعرض البنود وضريبة القيمة المضافة ورمز QR وعلامة تفيد بالإبلاغ إلى زاتكا. |
| `case:concept-rawasi-materials.screen.caption:L233` | E-invoice: line items, VAT and QR code, ready to send to the customer once reported to ZATCA. | الفاتورة الإلكترونية: البنود والضريبة ورمز QR، جاهزة للإرسال إلى العميل بعد الإبلاغ إلى زاتكا. |
| `case:concept-rawasi-materials.screen.alt:L239` | Approvals queue listing purchase orders, transfers, discounts and returns waiting for a manager. | قائمة الموافقات تعرض أوامر شراء وتحويلات وخصومات ومرتجعات بانتظار المدير. |
| `case:concept-rawasi-materials.screen.caption:L243` | Approvals queue: purchase orders, transfers and discounts wait for a manager in one list. | قائمة الموافقات: أوامر الشراء والتحويلات والخصومات بانتظار المدير في قائمة واحدة. |
| `case:concept-rawasi-materials.screen.caption:L248` | Rawasi stock dashboard on a laptop in a warehouse | لوحة مخزون رواسي على لابتوب في المستودع |
| `case:concept-rawasi-materials.metric.value:L256` | Faster stock counts | جرد أسرع |
| `case:concept-rawasi-materials.metric.value:L256` | one stock record across every warehouse | سجل مخزون واحد لكل المستودعات |
| `case:concept-rawasi-materials.metric.value:L257` | Accurate invoices | فواتير دقيقة |
| `case:concept-rawasi-materials.metric.value:L257` | ZATCA e-invoices issued from the sale | فواتير زاتكا الإلكترونية تصدر من عملية البيع |
| `case:concept-rawasi-materials.metric.value:L258` | Clear approvals | موافقات واضحة |
| `case:concept-rawasi-materials.metric.value:L258` | one queue, by role | قائمة واحدة حسب الصلاحية |
| `case:concept-rawasi-materials.problem[0]` | Rawasi sells building materials from warehouses and showrooms in two cities. Each branch kept its own stock in a spreadsheet, and the numbers rarely matched. | تبيع رواسي مواد البناء من مستودعات ومعارض في مدينتين. وكان كل فرع يحتفظ بمخزونه في جدول منفصل، ونادراً ما تتطابق الأرقام. |
| `case:concept-rawasi-materials.problem[1]` | Counting stock at month end took days. Invoices were typed by hand, so errors reached customers and tax reporting. | وكان جرد المخزون في نهاية الشهر يستغرق أياماً. وكانت الفواتير تُكتب يدوياً، فتصل الأخطاء إلى العملاء وإلى التقارير الضريبية. |
| `case:concept-rawasi-materials.built.features[0]` | Stock across several warehouses, with transfers and purchase orders in one place. | مخزون عدة مستودعات مع التحويلات وطلبات الشراء في مكان واحد. |
| `case:concept-rawasi-materials.built.features[1]` | Sales with ZATCA e-invoices, issued in seconds and reported automatically. | مبيعات بفواتير إلكترونية متوافقة مع زاتكا، تصدر خلال ثوانٍ وتُرسل تلقائياً. |
| `case:concept-rawasi-materials.built.features[2]` | Role-based approvals and a manager dashboard with the numbers that matter. | موافقات حسب الصلاحيات، ولوحة للمدير تعرض الأرقام المهمة. |
| `case:concept-rawasi-materials.tags` | Business system, ERP, Inventory, ZATCA e-invoicing | نظام أعمال, ERP, مخزون, فوترة زاتكا الإلكترونية |
| `case:concept-rawasi-materials.client.monogram` | R | R |
| `case:concept-rawasi-materials.year` | 2026 | 2026 |
| `case:concept-rawasi-materials.durationWeeks` | 12 | 12 |
| `case:concept-rawasi-materials.client.market` | KSA | KSA |
| `case:concept-rawasi-materials.platforms` | Web | Web |
| `case:concept-rawasi-materials.stack` | Laravel, React admin, MySQL, Queues, Redis | Laravel, React admin, MySQL, Queues, Redis |

### Case `concept-masar-logistics`

| key or file:line | EN | AR |
|---|---|---|
| `case:concept-masar-logistics.title:L267` | Masar Logistics | مسار للخدمات اللوجستية |
| `case:concept-masar-logistics.client.name:L269` | Masar Logistics | مسار للخدمات اللوجستية |
| `case:concept-masar-logistics.client.type:L271` | Last-mile delivery company | شركة توصيل للميل الأخير |
| `case:concept-masar-logistics.client.type:L275` | Jeddah and Makkah | جدة ومكة المكرمة |
| `case:concept-masar-logistics.removed:L296` | We removed the dispatch groups, the paper delivery notes and most of the “where is my order” calls. | أزلنا مجموعات التوزيع، وإشعارات التسليم الورقية، ومعظم مكالمات «أين طلبي؟». |
| `case:concept-masar-logistics.screen.alt:L315` | Driver app screen to confirm a delivery with a photo and customer signature, next to a customer tracking link showing 11 minutes to arrival. | شاشة تطبيق السائق لتأكيد التسليم بالصورة وتوقيع العميل، بجانب رابط تتبع للعميل يعرض وصولاً خلال 11 دقيقة. |
| `case:concept-masar-logistics.screen.caption:L319` | Driver app and tracking link: photo and signature at the door, and customers see how many stops away they are. | تطبيق السائق ورابط التتبع: صورة وتوقيع عند الباب، ويرى العميل كم محطة تفصله عن طلبه. |
| `case:concept-masar-logistics.screen.alt:L325` | Dispatch dashboard report for the last 30 days with deliveries per driver, on-time rate and a table of drivers. | تقرير لوحة التوزيع لآخر 30 يوماً يعرض التوصيلات لكل سائق ونسبة الالتزام بالموعد وجدولاً بالسائقين. |
| `case:concept-masar-logistics.screen.caption:L329` | Dispatch reports: deliveries per driver, on-time rate and customer calls over the last 30 days. | تقارير التوزيع: التوصيلات لكل سائق ونسبة الالتزام بالموعد ومكالمات العملاء خلال آخر 30 يوماً. |
| `case:concept-masar-logistics.screen.caption:L334` | Masar driver app confirming a delivery | تطبيق مسار للمناديب أثناء تأكيد تسليم |
| `case:concept-masar-logistics.metric.value:L342` | Proof at every stop | إثبات عند كل محطة |
| `case:concept-masar-logistics.metric.value:L342` | photo and signature | بالصورة والتوقيع |
| `case:concept-masar-logistics.metric.value:L343` | Fewer “where is it?” calls | مكالمات «أين طلبي؟» أقل |
| `case:concept-masar-logistics.metric.value:L343` | tracking links for customers | روابط تتبع للعملاء |
| `case:concept-masar-logistics.metric.value:L344` | One dispatch view | لوحة توزيع واحدة |
| `case:concept-masar-logistics.metric.value:L344` | every driver on a live map | كل السائقين على خريطة مباشرة |
| `case:concept-masar-logistics.problem[0]` | Masar delivers parcels across two cities. Dispatchers sent routes to drivers in WhatsApp groups and followed them up by phone. | تُوصّل مسار الطرود بين مدينتين. وكان المنسّقون يرسلون المسارات إلى السائقين في مجموعات واتساب ويتابعونهم بالاتصال. |
| `case:concept-masar-logistics.problem[1]` | There was no proof of delivery, so disputes took days to settle. Customers kept calling to ask where their order was. | ولم يكن هناك إثبات تسليم، فاستغرقت النزاعات أياماً حتى تُحسم. وظل العملاء يتصلون ليسألوا عن مكان طلبهم. |
| `case:concept-masar-logistics.built.features[0]` | A driver app with a route list, navigation hand-off and offline mode. | تطبيق للسائق يعرض قائمة المسار ويفتح الملاحة، ويعمل دون اتصال بالإنترنت. |
| `case:concept-masar-logistics.built.features[1]` | Photo and signature proof of delivery at every stop. | إثبات تسليم بالصورة والتوقيع عند كل محطة. |
| `case:concept-masar-logistics.built.features[2]` | A dispatch dashboard with a live map, plus tracking links for customers. | لوحة توزيع بخريطة مباشرة، مع روابط تتبع للعملاء. |
| `case:concept-masar-logistics.tags` | Mobile app, Dispatch dashboard, Live tracking, Proof of delivery | تطبيق جوال, لوحة توزيع, تتبع مباشر, إثبات تسليم |
| `case:concept-masar-logistics.client.monogram` | M | M |
| `case:concept-masar-logistics.year` | 2026 | 2026 |
| `case:concept-masar-logistics.durationWeeks` | 9 | 9 |
| `case:concept-masar-logistics.client.market` | KSA | KSA |
| `case:concept-masar-logistics.platforms` | iOS, Android, Web | iOS, Android, Web |
| `case:concept-masar-logistics.stack` | iOS and Android apps, Web dispatch dashboard, Live maps, Push notifications | iOS and Android apps, Web dispatch dashboard, Live maps, Push notifications |

### Case `concept-daftar`

| key or file:line | EN | AR |
|---|---|---|
| `case:concept-daftar.title:L353` | Daftar | دفتر |
| `case:concept-daftar.client.name:L355` | Daftar | دفتر |
| `case:concept-daftar.client.type:L357` | Retail SaaS startup | شركة ناشئة تقدّم منصة SaaS لمتاجر التجزئة |
| `case:concept-daftar.client.type:L361` | Saudi Arabia and Egypt | السعودية ومصر |
| `case:concept-daftar.removed:L382` | We removed the manual onboarding calls, the spreadsheet copies per shop and the invoices sent by hand each month. | أزلنا مكالمات التسجيل اليدوية، ونسخ الجداول لكل محل، والفواتير التي كانت تُرسل يدوياً كل شهر. |
| `case:concept-daftar.screen.alt:L401` | Pricing page with three monthly plans: Starter, Growth and Business. | صفحة الأسعار تعرض ثلاث باقات شهرية: المبتدئ والنمو والأعمال. |
| `case:concept-daftar.screen.caption:L405` | Pricing page: three monthly plans, one price per shop, cancel any month. | صفحة الأسعار: ثلاث باقات شهرية، وسعر واحد لكل محل، وإلغاء في أي شهر. |
| `case:concept-daftar.screen.alt:L411` | Admin console showing monthly recurring revenue, active shops, trial-to-paid rate and a revenue chart. | لوحة الإدارة تعرض الإيراد الشهري المتكرر والمحلات النشطة ونسبة التحويل من التجربة إلى الدفع ومخططاً للإيرادات. |
| `case:concept-daftar.screen.caption:L415` | Admin console: monthly revenue, active shops and trial conversion across all shops. | لوحة الإدارة: الإيراد الشهري والمحلات النشطة ونسبة التحويل من التجربة إلى الاشتراك لكل المحلات. |
| `case:concept-daftar.screen.caption:L420` | Daftar admin console showing monthly recurring revenue | لوحة إدارة دفتر تعرض الإيراد الشهري المتكرر |
| `case:concept-daftar.metric.value:L428` | Self-serve sign-up | تسجيل ذاتي |
| `case:concept-daftar.metric.value:L428` | a workspace for every shop | مساحة عمل لكل متجر |
| `case:concept-daftar.metric.value:L429` | Monthly billing | فوترة شهرية |
| `case:concept-daftar.metric.value:L429` | receipts in Arabic and English | إيصالات بالعربية والإنجليزية |
| `case:concept-daftar.metric.value:L430` | One admin view | لوحة إدارة واحدة |
| `case:concept-daftar.metric.value:L430` | revenue, shops and support | الإيرادات والمتاجر والدعم |
| `case:concept-daftar.problem[0]` | Daftar began as an idea and a spreadsheet that a few shop owners used every day. It worked, but only with the founders' help. | بدأت دفتر بفكرة وجدول بيانات يستخدمه بعض أصحاب المحلات كل يوم. كان يعمل، لكن بمساعدة المؤسسين فقط. |
| `case:concept-daftar.problem[1]` | To grow, shops needed to sign up alone, pay monthly and get Arabic receipts. The founders needed to see revenue and shops in one place. | وحتى تنمو، احتاجت المحلات إلى التسجيل بنفسها والدفع شهرياً واستلام إيصالات بالعربية. واحتاج المؤسسون إلى رؤية الإيرادات والمحلات في مكان واحد. |
| `case:concept-daftar.built.features[0]` | Self-serve sign-up with a separate workspace for every shop. | تسجيل ذاتي مع مساحة عمل مستقلة لكل محل. |
| `case:concept-daftar.built.features[1]` | A web point of sale, a daily sales and expense ledger, and Arabic and English receipts. | نقطة بيع على الويب، ودفتر يومي للمبيعات والمصروفات، وإيصالات بالعربية والإنجليزية. |
| `case:concept-daftar.built.features[2]` | Monthly subscription billing and an admin console for revenue, shops and support. | فوترة اشتراكات شهرية، ولوحة إدارة للإيرادات والمحلات والدعم. |
| `case:concept-daftar.tags` | SaaS, Multi-tenant, Subscriptions, Arabic-first | منصة SaaS, متعددة العملاء, اشتراكات, عربية أولاً |
| `case:concept-daftar.client.monogram` | د | د |
| `case:concept-daftar.year` | 2026 | 2026 |
| `case:concept-daftar.durationWeeks` | 14 | 14 |
| `case:concept-daftar.client.market` | KSA+EGY | KSA+EGY |
| `case:concept-daftar.platforms` | Web, iOS, Android | Web, iOS, Android |
| `case:concept-daftar.stack` | Next.js, Laravel API, PostgreSQL, Background jobs, Sentry | Next.js, Laravel API, PostgreSQL, Background jobs, Sentry |

### Case `concept-alwaha-real-estate`

| key or file:line | EN | AR |
|---|---|---|
| `case:concept-alwaha-real-estate.title:L439` | Al-Waha Real Estate | الواحة للعقارات |
| `case:concept-alwaha-real-estate.client.name:L441` | Al-Waha Real Estate | الواحة للعقارات |
| `case:concept-alwaha-real-estate.client.type:L443` | Mid-size real-estate brokerage | شركة وساطة عقارية متوسطة الحجم |
| `case:concept-alwaha-real-estate.client.type:L447` | Jeddah and Cairo | جدة والقاهرة |
| `case:concept-alwaha-real-estate.removed:L468` | We removed the repeated posting and the scattered enquiry inboxes. Each listing is entered once, and each lead has one owner. | أزلنا النشر المتكرر وصناديق الاستفسارات المتفرقة. يُدخَل كل إعلان مرة واحدة، ولكل عميل محتمل مسؤول واحد. |
| `case:concept-alwaha-real-estate.screen.alt:L487` | Map search for one district, with a list of villas, apartments and offices and price markers on the map. | بحث على الخريطة في أحد الأحياء مع قائمة بالفلل والشقق والمكاتب وعلامات الأسعار على الخريطة. |
| `case:concept-alwaha-real-estate.screen.caption:L491` | Map search: filter by area and price, and open a page for each property. | البحث على الخريطة: تصفية حسب الحي والسعر، وصفحة مستقلة لكل عقار. |
| `case:concept-alwaha-real-estate.screen.alt:L497` | CRM lead pipeline with columns from new lead to closed, showing each lead's source and next step. | مسار العملاء المحتملين في نظام CRM بأعمدة من عميل جديد إلى مُغلق، تعرض مصدر كل عميل وخطوته التالية. |
| `case:concept-alwaha-real-estate.screen.caption:L501` | Lead pipeline: every enquiry moves from new lead to closed, with its source and next step. | مسار العملاء: ينتقل كل استفسار من عميل جديد إلى مُغلق، مع مصدره وخطوته التالية. |
| `case:concept-alwaha-real-estate.screen.caption:L506` | Alwaha listings site on a laptop beside a villa model | موقع الواحة للعقارات على لابتوب بجانب مجسّم فيلا |
| `case:concept-alwaha-real-estate.metric.value:L514` | One owner per lead | مسؤول لكل عميل |
| `case:concept-alwaha-real-estate.metric.value:L514` | every enquiry assigned to an agent | كل استفسار يُسند إلى وسيط |
| `case:concept-alwaha-real-estate.metric.value:L515` | Listings entered once | إدخال الإعلان مرة واحدة |
| `case:concept-alwaha-real-estate.metric.value:L515` | one source for every channel | مصدر واحد لكل القنوات |
| `case:concept-alwaha-real-estate.metric.value:L516` | Fast pages | صفحات سريعة |
| `case:concept-alwaha-real-estate.metric.value:L516` | built for mobile networks | مهيّأة لشبكات الجوال |
| `case:concept-alwaha-real-estate.problem[0]` | Al-Waha sells and rents property in Jeddah and Cairo. Agents posted each listing by hand on several portals, and the details often differed between them. | تبيع الواحة العقارات وتؤجرها في جدة والقاهرة. وكان الوسطاء ينشرون كل إعلان يدوياً على عدة بوابات، وغالباً ما تختلف التفاصيل بينها. |
| `case:concept-alwaha-real-estate.problem[1]` | Enquiries came from five channels: the website, portals, Instagram, WhatsApp and phone. Nobody could say who had followed up with whom. | وكانت الاستفسارات تصل من خمس قنوات: الموقع والبوابات وإنستغرام وواتساب والهاتف. ولم يكن أحد يعرف من تابع مع من. |
| `case:concept-alwaha-real-estate.built.features[0]` | A fast bilingual listings site with map search and a page for each property. | موقع إعلانات سريع بلغتين مع بحث على الخريطة وصفحة لكل عقار. |
| `case:concept-alwaha-real-estate.built.features[1]` | A lightweight CRM that collects every lead and assigns it to an agent. | نظام CRM خفيف يجمع كل عميل محتمل ويسنده إلى وسيط. |
| `case:concept-alwaha-real-estate.built.features[2]` | Follow-up and viewing tracking, so no enquiry goes quiet. | متابعة للاتصالات والمعاينات حتى لا يبقى أي استفسار بلا رد. |
| `case:concept-alwaha-real-estate.tags` | Website, CRM, Lead management, SEO | موقع إلكتروني, CRM, إدارة العملاء المحتملين, تحسين محركات البحث |
| `case:concept-alwaha-real-estate.client.monogram` | W | W |
| `case:concept-alwaha-real-estate.year` | 2026 | 2026 |
| `case:concept-alwaha-real-estate.durationWeeks` | 8 | 8 |
| `case:concept-alwaha-real-estate.client.market` | KSA+EGY | KSA+EGY |
| `case:concept-alwaha-real-estate.platforms` | Web | Web |
| `case:concept-alwaha-real-estate.stack` | Next.js, Headless CMS, Laravel CRM, MySQL, WhatsApp Business API | Next.js, Headless CMS, Laravel CRM, MySQL, WhatsApp Business API |

### Case `concept-tamr-coffee`

| key or file:line | EN | AR |
|---|---|---|
| `case:concept-tamr-coffee.title:L525` | Tamr Coffee Roasters | تمر لتحميص القهوة |
| `case:concept-tamr-coffee.client.name:L527` | Tamr Coffee Roasters | تمر لتحميص القهوة |
| `case:concept-tamr-coffee.client.type:L529` | Specialty coffee roaster | محمصة قهوة مختصة |
| `case:concept-tamr-coffee.client.type:L530` | Khobar | الخبر |
| `case:concept-tamr-coffee.removed:L551` | We removed the generic template and the phone orders. Retail customers subscribe once, and cafés reorder in a few taps. | أزلنا القالب العام والطلبات الهاتفية. يشترك عملاء التجزئة مرة واحدة، وتعيد المقاهي طلبها بنقرات قليلة. |
| `case:concept-tamr-coffee.screen.alt:L570` | Subscription builder where the customer picks a coffee, a grind and a delivery interval, with the price shown. | منشئ الاشتراك يختار فيه العميل نوع القهوة ودرجة الطحن والتوصيل الدوري، مع عرض السعر. |
| `case:concept-tamr-coffee.screen.caption:L574` | Subscription builder: pick the coffee, the grind and how often; skip, pause or cancel any time. | إعداد الاشتراك: اختر القهوة ودرجة الطحن ومدة التوصيل، وتخطَّ أو أوقف أو ألغِ متى شئت. |
| `case:concept-tamr-coffee.screen.alt:L580` | Wholesale portal with a café's usual order, its own prices, a subtotal and a list of recent deliveries. | بوابة الجملة تعرض الطلب المعتاد لأحد المقاهي بأسعاره الخاصة والمجموع الفرعي وقائمة بآخر الطلبات المسلّمة. |
| `case:concept-tamr-coffee.screen.caption:L584` | Wholesale portal: a café reorders its usual items at its own prices in a few taps. | بوابة الجملة: يعيد المقهى طلبه المعتاد بأسعاره الخاصة بنقرات قليلة. |
| `case:concept-tamr-coffee.screen.caption:L589` | Tamr online store on a laptop in a coffee roastery | متجر تمر الإلكتروني على لابتوب في محمصة قهوة |
| `case:concept-tamr-coffee.metric.value:L597` | Repeat orders | طلبات متكررة |
| `case:concept-tamr-coffee.metric.value:L597` | coffee subscriptions with skip and pause | اشتراكات قهوة مع التخطي والإيقاف المؤقت |
| `case:concept-tamr-coffee.metric.value:L598` | Wholesale online | الجملة عبر الإنترنت |
| `case:concept-tamr-coffee.metric.value:L598` | each café's own price list | قائمة أسعار خاصة بكل مقهى |
| `case:concept-tamr-coffee.metric.value:L599` | Local checkout | دفع محلي |
| `case:concept-tamr-coffee.metric.value:L599` | Mada and Apple Pay | مدى وApple Pay |
| `case:concept-tamr-coffee.problem[0]` | Tamr roasts specialty coffee. Retail orders came through a generic store template that looked like every other shop, and customers had to reorder every time. | تحمّص تمر القهوة المختصة. وكانت طلبات التجزئة تأتي عبر قالب متجر عام يشبه كل المتاجر الأخرى، وعلى العميل أن يعيد الطلب في كل مرة. |
| `case:concept-tamr-coffee.problem[1]` | Wholesale cafés ordered by phone, so prices and quantities were written down and sometimes misheard. | أما المقاهي بالجملة فكانت تطلب عبر الهاتف، فتُدوَّن الأسعار والكميات يدوياً وقد تُسمع خطأ. |
| `case:concept-tamr-coffee.built.features[0]` | A custom storefront with coffee subscriptions every week, two weeks or month. | متجر مخصص باشتراكات قهوة أسبوعية أو كل أسبوعين أو شهرية. |
| `case:concept-tamr-coffee.built.features[1]` | A wholesale portal with each café's own price list and repeat orders. | بوابة للجملة بقائمة أسعار خاصة بكل مقهى وإعادة طلب سريعة. |
| `case:concept-tamr-coffee.built.features[2]` | Mada and Apple Pay checkout, with a back office for roasting and delivery. | دفع عبر مدى وApple Pay، ولوحة إدارة خلفية للتحميص والتوصيل. |
| `case:concept-tamr-coffee.tags` | Website, E-commerce, B2B portal | موقع إلكتروني, تجارة إلكترونية, بوابة جملة |
| `case:concept-tamr-coffee.client.monogram` | T | T |
| `case:concept-tamr-coffee.year` | 2026 | 2026 |
| `case:concept-tamr-coffee.durationWeeks` | 7 | 7 |
| `case:concept-tamr-coffee.client.market` | KSA | KSA |
| `case:concept-tamr-coffee.platforms` | Web | Web |
| `case:concept-tamr-coffee.stack` | Next.js commerce, Laravel back office, Mada/Apple Pay | Next.js commerce, Laravel back office, Mada/Apple Pay |

---

## Services `/[locale]/services` + `/[slug]`

| key or file:line | EN | AR |
|---|---|---|
| `services.deadlineLabel` | Days left until the ZATCA e-invoicing deadline (1 Feb 2027) | الأيام المتبقية على موعد فوترة زاتكا الإلكترونية (1 فبراير 2027) |
| `services.explore` | See details → | التفاصيل ← |
| `services.intro` | Four kinds of work. We take each one from first sketch to launch. | أربعة أنواع من العمل، نتولى كلاً منها من الفكرة الأولى حتى الإطلاق. |
| `services.items.business-systems.deliverables[0]` | Stock, sales, purchasing and approvals in one place | المخزون والمبيعات والمشتريات والموافقات في مكان واحد |
| `services.items.business-systems.deliverables[1]` | A simple CRM and live dashboards | نظام بسيط لإدارة العملاء ولوحات متابعة لحظية |
| `services.items.business-systems.deliverables[2]` | ZATCA e-invoicing (Fatoora) integration | الربط مع منصة «فاتورة» من زاتكا |
| `services.items.business-systems.for` | For trading, distribution and restaurants. | لشركات التجارة والتوزيع والمطاعم. |
| `services.items.business-systems.promise` | Move the business off Excel and into one system. | انقل عملك من إكسل إلى نظام واحد. |
| `services.items.business-systems.title` | Business systems & ERP | أنظمة الأعمال وERP |
| `services.items.mobile-apps.deliverables[0]` | iOS and Android | iOS وأندرويد |
| `services.items.mobile-apps.deliverables[1]` | Booking, delivery and dispatch | الحجز والتوصيل وإدارة المناديب |
| `services.items.mobile-apps.deliverables[2]` | Notifications and reminders | الإشعارات والتذكيرات |
| `services.items.mobile-apps.for` | For clinics, delivery and service businesses. | للعيادات وشركات التوصيل والخدمات. |
| `services.items.mobile-apps.promise` | Your service, one tap away for your customers. | خدمتك في متناول عملائك بلمسة واحدة. |
| `services.items.mobile-apps.title` | Mobile apps | تطبيقات الجوال |
| `services.items.saas.deliverables[0]` | Multi-tenant from day one | متعددة العملاء من اليوم الأول |
| `services.items.saas.deliverables[1]` | Subscriptions and billing | الاشتراكات والفوترة |
| `services.items.saas.deliverables[2]` | An admin console that grows with you | لوحة إدارة تنمو مع منتجك |
| `services.items.saas.for` | For founders with a product idea. | لرواد الأعمال أصحاب فكرة منتج. |
| `services.items.saas.promise` | Turn a product idea into a subscription business. | حوّل فكرة منتجك إلى خدمة باشتراك. |
| `services.items.saas.title` | SaaS products | منصات SaaS |
| `services.items.websites.deliverables[0]` | Arabic and English, right-to-left done properly | عربي وإنجليزي، واتجاه من اليمين إلى اليسار كما ينبغي |
| `services.items.websites.deliverables[1]` | Company, booking and online-store sites | مواقع تعريفية ومواقع حجز ومتاجر إلكترونية |
| `services.items.websites.deliverables[2]` | Fast, and built to be found on Google | سريعة، ومهيّأة للظهور في نتائج جوجل |
| `services.items.websites.for` | For companies whose website is outdated, or missing. | للشركات التي لديها موقع قديم، أو لا موقع لها. |
| `services.items.websites.promise` | Websites that explain your business and bring in enquiries. | مواقع تشرح عملك وتجلب لك الاستفسارات. |
| `services.items.websites.title` | Websites | المواقع الإلكترونية |
| `services.quote` | Get a quote | اطلب عرض سعر |
| `services.relatedWork` | Related concept work | مشاريع توضيحية ذات صلة |
| `services.timelineNote` | Timeline and price are set in your written scope, after a short call. | تُحدَّد المدة والسعر في نطاق العمل المكتوب، بعد مكالمة قصيرة. |
| `services.title` | What we build | ما الذي نبنيه |
| `services.whatYouGet` | What you get | ما الذي تستلمه |
| `meta.pages.services.description` | Websites, business systems and ERP, mobile apps and SaaS products, designed and built in Arabic and English. | مواقع، وأنظمة أعمال وERP، وتطبيقات جوال، ومنصات SaaS، نصمّمها ونبنيها بالعربية والإنجليزية. |
| `meta.pages.services.title` | Services | الخدمات |
| `packages.from` | From SAR | ابتداءً من |
| `packages.getQuote` | Get a quote | اطلب عرض سعر |
| `packages.includes.business-system[0]` | Mapping how you work | رسم طريقة عملكم |
| `packages.includes.business-system[1]` | Roles and workflows | الصلاحيات ومسارات العمل |
| `packages.includes.business-system[2]` | Dashboards and reports | لوحات المتابعة والتقارير |
| `packages.includes.business-system[3]` | Handover documentation | وثائق التسليم |
| `packages.includes.mobile-app[0]` | User flows | رحلات المستخدم |
| `packages.includes.mobile-app[1]` | iOS and Android build | بناء iOS وأندرويد |
| `packages.includes.mobile-app[2]` | App Store and Google Play submission | النشر على App Store وGoogle Play |
| `packages.includes.mobile-app[3]` | Notifications and analytics | الإشعارات والتحليلات |
| `packages.includes.saas-mvp[0]` | Multi-tenant core | أساس متعدد العملاء |
| `packages.includes.saas-mvp[1]` | Subscription billing | فوترة الاشتراكات |
| `packages.includes.saas-mvp[2]` | Admin console | لوحة الإدارة |
| `packages.includes.saas-mvp[3]` | Launch checklist | قائمة التحقق قبل الإطلاق |
| `packages.includes.website[0]` | Discovery and sitemap | الدراسة وخريطة الموقع |
| `packages.includes.website[1]` | Design in Arabic and English | التصميم بالعربية والإنجليزية |
| `packages.includes.website[2]` | Build and content editing | البناء وتحرير المحتوى |
| `packages.includes.website[3]` | Launch and training | الإطلاق والتدريب |
| `packages.intro` | Every project is priced after a short call. These are the usual places to start. | نحدد سعر كل مشروع بعد مكالمة قصيرة، وهذه نقاط البداية المعتادة. |
| `packages.items.business-system` | Business system | نظام أعمال |
| `packages.items.mobile-app` | Mobile app | تطبيق جوال |
| `packages.items.saas-mvp` | SaaS, first version | منصة SaaS، النسخة الأولى |
| `packages.items.website` | Website | موقع إلكتروني |
| `packages.quoted` | Priced after a short call | يُحدَّد السعر بعد مكالمة قصيرة |
| `packages.timeline` | Timeline set in your scope | تُحدَّد المدة في نطاق العمل |
| `packages.title` | Starting points | نقاط البداية |
| `packages.typicalTimeline` | Timeline set in your scope | تُحدَّد المدة في نطاق العمل |

---

## Process `/[locale]/process`

| key or file:line | EN | AR |
|---|---|---|
| `process.blueprint.boxes[0]` | Sales | المبيعات |
| `process.blueprint.boxes[1]` | Stock | المخزون |
| `process.blueprint.boxes[2]` | Invoices | الفواتير |
| `process.blueprint.boxes[3]` | Team | الفريق |
| `process.blueprint.boxes[4]` | Customers | العملاء |
| `process.blueprint.checks[0]` | Arabic | العربية |
| `process.blueprint.checks[1]` | English | الإنجليزية |
| `process.blueprint.checks[2]` | Mobile | الجوال |
| `process.blueprint.checks[3]` | Data | البيانات |
| `process.blueprint.dimensions[0]` | Scope | النطاق |
| `process.blueprint.dimensions[1]` | Timeline | المدة |
| `process.blueprint.dimensions[2]` | Price | السعر |
| `process.intro` | Whatever we build, the work follows the same five steps, and you always know which one we're on. | مهما كان ما نبنيه، يمر العمل بالخطوات الخمس نفسها، وتعرف دائماً في أيّها نحن. |
| `process.steps.carve.body` | We design and build in short cycles you can see and comment on. | نصمّم ونبني على دورات قصيرة، تطّلع عليها وتبدي ملاحظاتك. |
| `process.steps.carve.deliverable` | working screens to review at the end of each cycle. | شاشات تعمل تراجعها في نهاية كل دورة. |
| `process.steps.carve.title` | Carve | ننحت |
| `process.steps.deliver.body` | We launch, train your team and hand over everything we agreed on. | نطلق المشروع، وندرّب فريقك، ونسلّمك كل ما اتفقنا عليه. |
| `process.steps.deliver.deliverable` | the live product, training and documentation. | المنتج قيد التشغيل، والتدريب، والتوثيق. |
| `process.steps.deliver.title` | Deliver | نسلّم |
| `process.steps.measure.body` | We turn that into a written scope: screens, integrations, timeline and price, agreed before any code. | نحوّل ذلك إلى نطاق عمل مكتوب: الشاشات والتكاملات والمدة والسعر، ونتفق عليها قبل أي برمجة. |
| `process.steps.measure.deliverable` | a written scope, plan and price. | نطاق عمل وخطة وسعر، مكتوبة. |
| `process.steps.measure.title` | Measure | نقيس |
| `process.steps.test.body` | We test on real devices, in Arabic and English, with real cases from your business. | نختبر على أجهزة حقيقية، بالعربية والإنجليزية، وبحالات فعلية من عملك. |
| `process.steps.test.deliverable` | a tested version, ready to launch. | نسخة مختبَرة، جاهزة للإطلاق. |
| `process.steps.test.title` | Test | نختبر |
| `process.steps.understand.body` | We learn how your business runs today: who does what, where the data lives, what slows you down. | نتعرّف على طريقة عملك اليوم: من يتولى ماذا، وأين توجد بياناتك، وما الذي يبطئك. |
| `process.steps.understand.deliverable` | a short summary of how you work, and what to fix first. | ملخص لطريقة عملكم، وما ينبغي إصلاحه أولاً. |
| `process.steps.understand.title` | Understand | نفهم |
| `process.title` | How a project runs | كيف يسير المشروع |
| `process.youGet` | You get: | تستلم: |
| `meta.pages.process.description` | Understand, measure, carve, test, deliver: the five steps every Izmeel Studio project follows. | نفهم، نقيس، ننحت، نختبر، نسلّم: الخطوات الخمس التي يمر بها كل مشروع في إزميل ستوديو. |
| `meta.pages.process.title` | Process | آلية العمل |

---

## Studio `/[locale]/studio`

| key or file:line | EN | AR |
|---|---|---|
| `studio.howWeWorkLink` | See the process → | اطّلع على آلية العمل ← |
| `studio.howWeWorkTitle` | How we work | كيف نعمل |
| `studio.howWeWork[0].body` | Every project is priced after a short call. | نحدد سعر كل مشروع بعد مكالمة قصيرة. |
| `studio.howWeWork[0].title` | A short call | مكالمة قصيرة |
| `studio.howWeWork[1].body` | You see the scope, timeline and price in writing before work starts. | ترى النطاق والمدة والسعر مكتوبة قبل أن يبدأ العمل. |
| `studio.howWeWork[1].title` | Written scope and price | نطاق وسعر مكتوبان |
| `studio.howWeWork[2].body` | Working screens to review at the end of each cycle. | شاشات تعمل تراجعها في نهاية كل دورة. |
| `studio.howWeWork[2].title` | Short cycles you can see | دورات قصيرة تراها |
| `studio.markCaption` | Reads as “I” in English and “إ” in Arabic. | تُقرأ «I» بالإنجليزية و«إ» بالعربية. |
| `studio.nameStory` | Izmeel is Arabic for chisel. Our mark is one bar and one 25° strike: it reads as “I” in English and “إ” in Arabic. | الإزميل أداة النحّات. وشعارنا قطعة واحدة وضربة واحدة بزاوية 25°، تُقرأ «I» بالإنجليزية و«إ» بالعربية. |
| `studio.principlesTitle` | How we think | كيف نفكّر |
| `studio.principles[0].body` | One decisive move — no ornament that doesn't earn its place. | قرار واحد واضح؛ بلا زينة لا تضيف قيمة. |
| `studio.principles[0].title` | One strike, nothing extra. | ضربة واحدة، بلا زيادة. |
| `studio.principles[1].body` | Software follows how you work, not the other way around. | البرمجيات تتبع طريقة عملكم، لا العكس. |
| `studio.principles[1].title` | Start from the business, not the tool. | نبدأ من العمل، لا من الأداة. |
| `studio.principles[2].body` | If it doesn't serve the outcome, it leaves the build. | ما لا يخدم النتيجة يخرج من البناء. |
| `studio.principles[2].title` | Cut what doesn't belong. | نزيل ما لا ينتمي. |
| `studio.principles[3].body` | Foundations that take a new branch, feature or market without starting over. | أساس يحتمل فرعاً أو ميزة أو سوقاً جديدة دون البدء من الصفر. |
| `studio.principles[3].title` | Build it to last. | نبني ليدوم. |
| `studio.title` | Named after a chisel. | اسمٌ مأخوذ من الإزميل. |
| `studio.where` | We work with growing companies in Saudi Arabia and Egypt. | نعمل مع الشركات النامية في السعودية ومصر. |
| `meta.pages.studio.description` | Izmeel is Arabic for chisel. Meet the studio behind the name. | الإزميل أداة النحّات. تعرّف على الاستوديو الذي يحمل هذا الاسم. |
| `meta.pages.studio.title` | Studio | الاستوديو |

---

## Contact `/[locale]/contact`

| key or file:line | EN | AR |
|---|---|---|
| `contact.budgets.haveBudget` | I have a budget in mind | لدي ميزانية تقريبية |
| `contact.budgets.notSure` | Not sure yet | لم أحددها بعد |
| `contact.budgets.placeholder` | Choose one | اختر خياراً |
| `contact.countries.EG` | Egypt | مصر |
| `contact.countries.OTHER` | Another country | دولة أخرى |
| `contact.countries.SA` | Saudi Arabia | السعودية |
| `contact.errors.consent` | Please accept the privacy policy to continue. | يُرجى الموافقة على سياسة الخصوصية للمتابعة. |
| `contact.errors.email` | Please enter a valid email address. | يُرجى إدخال بريد إلكتروني صحيح. |
| `contact.errors.generic` | Your message didn't send. Please try again, or reach us directly: | لم تُرسَل رسالتك. يُرجى المحاولة مجدداً، أو التواصل معنا مباشرة: |
| `contact.errors.messageLength` | Please write between 20 and 2,000 characters. | يُرجى كتابة ما بين 20 و2000 حرف. |
| `contact.errors.rateLimit` | Too many attempts. Please wait a few minutes, or message us on WhatsApp. | محاولات كثيرة. يُرجى الانتظار بضع دقائق، أو مراسلتنا عبر واتساب. |
| `contact.errors.required` | Please fill in this field. | يُرجى تعبئة هذا الحقل. |
| `contact.fields.budget` | Budget | الميزانية |
| `contact.fields.company` | Company | الشركة |
| `contact.fields.consent` | I agree to the privacy policy | أوافق على سياسة الخصوصية |
| `contact.fields.country` | Country | الدولة |
| `contact.fields.email` | Email | البريد الإلكتروني |
| `contact.fields.message` | Tell us about the project | حدّثنا عن المشروع |
| `contact.fields.messageHint` | How things work today, what isn't working, and what you'd like instead. | كيف يسير العمل اليوم، وما الذي لا ينجح، وما الذي تريده بدلاً منه. |
| `contact.fields.name` | Your name | الاسم |
| `contact.fields.optional` | optional | اختياري |
| `contact.fields.phone` | Phone or WhatsApp | الجوال أو واتساب |
| `contact.fields.privacyLink` | Privacy | الخصوصية |
| `contact.fields.service` | What do you need? | ما الذي تحتاجه؟ |
| `contact.fields.submit` | Send | أرسل |
| `contact.fields.timeline` | When do you need it? | متى تحتاجه؟ |
| `contact.intro` | A few details are enough. We reply within one working day with the next step. | تكفينا بعض التفاصيل، ونرد عليك خلال يوم عمل واحد بالخطوة التالية. |
| `contact.openMaps` | Open in Maps | افتح في الخرائط |
| `contact.preferWhatsApp` | Prefer WhatsApp? | تفضّل واتساب؟ |
| `contact.riyadh` | Riyadh, Saudi Arabia | الرياض، المملكة العربية السعودية |
| `contact.sending` | Sending… | جارٍ الإرسال… |
| `contact.services.business-system` | Business system / ERP | نظام أعمال / ERP |
| `contact.services.mobile-app` | Mobile app | تطبيق جوال |
| `contact.services.not-sure` | Not sure yet | لم أحدد بعد |
| `contact.services.saas` | SaaS product | منصة SaaS |
| `contact.services.website` | Website | موقع إلكتروني |
| `contact.success` | Thank you. Your message has arrived, and we'll reply within one working day. | شكراً لك. وصلتنا رسالتك، وسنرد عليك خلال يوم عمل واحد. |
| `contact.timelines.1-3` | Within 1–3 months | خلال شهر إلى ثلاثة أشهر |
| `contact.timelines.3-6` | Within 3–6 months | خلال ثلاثة إلى ستة أشهر |
| `contact.timelines.asap` | As soon as possible | في أقرب وقت ممكن |
| `contact.timelines.exploring` | Just exploring for now | أستكشف الخيارات حالياً |
| `contact.title` | Start a project | ابدأ مشروعك |
| `meta.pages.contact.description` | Tell us what you need. We reply within one working day. | أخبرنا بما تحتاجه، ونرد عليك خلال يوم عمل واحد. |
| `meta.pages.contact.title` | Start a project | ابدأ مشروعك |

---

## Privacy `/[locale]/privacy`

| key or file:line | EN | AR |
|---|---|---|
| `privacy.body` | Our full privacy policy is being prepared and will be published here soon. Until then, questions are welcome at hello@izmeelstudio.com. | نُعِدّ سياسة الخصوصية الكاملة، وستُنشر هنا قريباً. وحتى ذلك الحين، يسعدنا تلقي أسئلتك على hello@izmeelstudio.com. |
| `privacy.title` | Privacy policy | سياسة الخصوصية |

## Terms `/[locale]/terms`

| key or file:line | EN | AR |
|---|---|---|
| `terms.body` | Our full terms are being prepared and will be published here soon. Until then, questions are welcome at hello@izmeelstudio.com. | نُعِدّ الشروط والأحكام الكاملة، وستُنشر هنا قريباً. وحتى ذلك الحين، يسعدنا تلقي أسئلتك على hello@izmeelstudio.com. |
| `terms.title` | Terms | الشروط والأحكام |

---

## 404

| key or file:line | EN | AR |
|---|---|---|
| `notFound.body` | It may have moved, or the link may be wrong. The home page and our work are one click away. | ربما نُقلت، أو أن الرابط غير صحيح. الصفحة الرئيسية وأعمالنا على بُعد نقرة. |
| `notFound.home` | Back to home | العودة إلى الرئيسية |
| `notFound.title` | This page isn't here. | هذه الصفحة غير موجودة. |
| `notFound.work` | See the work | شاهد أعمالنا |

---

## Teaser mode

| key or file:line | EN | AR |
|---|---|---|
| `teaser.emailPlaceholder` | Your email | بريدك الإلكتروني |
| `teaser.headline` | Something precise is being carved. | شيءٌ دقيق قيد النحت. |
| `teaser.launchLine` | Launching Thursday 17 December 2026, 8:30 pm Saudi time. | الإطلاق يوم الخميس 17 ديسمبر 2026، الساعة 8:30 مساءً بتوقيت السعودية. |
| `teaser.live` | We're live. Come in. | أطلقنا الموقع. تفضّل بالدخول. |
| `teaser.notify` | Notify me at launch | أبلغني عند الإطلاق |
| `teaser.sub` | Izmeel Studio · 17.12.2026 | إزميل ستوديو · 17.12.2026 |
| `teaser.submitted` | Thank you. We'll email you on launch day. | شكراً لك. سنراسلك يوم الإطلاق. |
| `teaser.units.days` | Days | يوم |
| `teaser.units.hours` | Hours | ساعة |
| `teaser.units.minutes` | Minutes | دقيقة |
| `teaser.units.seconds` | Seconds | ثانية |

---

## Site config & JSON-LD

| key or file:line | EN | AR |
|---|---|---|
| `config/site.ts:name / nameAr` | Izmeel Studio | إزميل ستوديو |
| `config/site.ts:tagline / taglineAr` | Precisely carved, built to last. | منحوتة بدقة، مبنية لتدوم |
| `config/site.ts:shortDescriptor` | Software studio for websites, business systems & mobile apps. Saudi Arabia · Egypt. | HARDCODED |
| `config/site.ts:description` | Izmeel Studio designs and builds websites, business systems, mobile apps and SaaS for growing companies in Saudi Arabia and Egypt. | HARDCODED |
| `config/site.ts:location.city` | Riyadh | HARDCODED |
| `config/site.ts:location.country` | Saudi Arabia | HARDCODED |
| `config/site.ts:location.address / addressAr` | Riyadh, Saudi Arabia | الرياض، المملكة العربية السعودية |
| `config/site.ts:location.hours` | Sun–Thu, 9:00–18:00 (KSA) | HARDCODED |
| `config/site.ts:whatsappUrl() EN` | Hello Izmeel Studio, I'd like to discuss a project. | — |
| `config/site.ts:whatsappUrl() AR` | — | مرحباً إزميل ستوديو، أود مناقشة مشروع. |
| `lib/jsonld.ts:knowsAbout` | Websites; Business systems; ERP; Mobile apps; SaaS | HARDCODED |

---

## UNUSED message keys

No unused keys after namespace filter (all message namespaces are referenced in code). Raw leaf count under used parents: 0 (expected for array indices).

---

## Claims & sensitive terms

### Riyadh / الرياض

| key or file:line | EN | AR |
|---|---|---|
| `messages/en.json:344` | "riyadh": "Riyadh, Saudi Arabia", | "riyadh": "Riyadh, Saudi Arabia", |
| `messages/en.json:403` | "location": "Riyadh, Saudi Arabia", | "location": "Riyadh, Saudi Arabia", |
| `messages/ar.json:344` | "riyadh": "الرياض، المملكة العربية السعودية", | "riyadh": "الرياض، المملكة العربية السعودية", |
| `messages/ar.json:403` | "location": "الرياض، المملكة العربية السعودية", | "location": "الرياض، المملكة العربية السعودية", |
| `config/site.ts:36` | city: "Riyadh", | city: "Riyadh", |
| `config/site.ts:38` | address: "Riyadh, Saudi Arabia", | address: "Riyadh, Saudi Arabia", |
| `config/site.ts:39` | addressAr: "الرياض، المملكة العربية السعودية", | addressAr: "الرياض، المملكة العربية السعودية", |
| `config/site.ts:40` | mapsUrl: "https://maps.google.com/?q=Riyadh,Saudi+Arabia", | mapsUrl: "https://maps.google.com/?q=Riyadh,Saudi+Arabia", |

### ZATCA / زاتكا / Fatoora / فاتورة

| key or file:line | EN | AR |
|---|---|---|
| `messages/en.json:67` | "solution": "One system for stock, sales and invoices, with ZATCA e-invoicing built in." | "solution": "One system for stock, sales and invoices, with ZATCA e-invoicing built in." |
| `messages/en.json:111` | "deadlineLabel": "Days left until the ZATCA e-invoicing deadline (1 Feb 2027)", | "deadlineLabel": "Days left until the ZATCA e-invoicing deadline (1 Feb 2027)", |
| `messages/en.json:129` | "ZATCA e-invoicing (Fatoora) integration" | "ZATCA e-invoicing (Fatoora) integration" |
| `messages/ar.json:67` | "solution": "نظام واحد للمخزون والمبيعات والفواتير، وفوترة زاتكا الإلكترونية مدمجة فيه." | "solution": "نظام واحد للمخزون والمبيعات والفواتير، وفوترة زاتكا الإلكترونية مدمجة فيه." |
| `messages/ar.json:86` | "الفاتورة" | "الفاتورة" |
| `messages/ar.json:111` | "deadlineLabel": "الأيام المتبقية على موعد فوترة زاتكا الإلكترونية (1 فبراير 2027)", | "deadlineLabel": "الأيام المتبقية على موعد فوترة زاتكا الإلكترونية (1 فبراير 2027)", |
| `messages/ar.json:129` | "الربط مع منصة «فاتورة» من زاتكا" | "الربط مع منصة «فاتورة» من زاتكا" |
| `content/case-studies.dummy.ts:194` | en: ["Business system", "ERP", "Inventory", "ZATCA e-invoicing"], | en: ["Business system", "ERP", "Inventory", "ZATCA e-invoicing"], |
| `content/case-studies.dummy.ts:195` | ar: ["نظام أعمال", "ERP", "مخزون", "فوترة زاتكا الإلكترونية"], | ar: ["نظام أعمال", "ERP", "مخزون", "فوترة زاتكا الإلكترونية"], |
| `content/case-studies.dummy.ts:218` | "Sales with ZATCA e-invoices, issued in seconds and reported automatically.", | "Sales with ZATCA e-invoices, issued in seconds and reported automatically.", |
| `content/case-studies.dummy.ts:223` | "مبيعات بفواتير إلكترونية متوافقة مع زاتكا، تصدر خلال ثوانٍ وتُرسل تلقائياً.", | "مبيعات بفواتير إلكترونية متوافقة مع زاتكا، تصدر خلال ثوانٍ وتُرسل تلقائياً.", |
| `content/case-studies.dummy.ts:230` | en: "A ZATCA tax invoice with line items, VAT, a QR code and a label showing it was reported to ZATCA.", | en: "A ZATCA tax invoice with line items, VAT, a QR code and a label showing it was reported to ZATCA.", |
| `content/case-studies.dummy.ts:231` | ar: "فاتورة ضريبية متوافقة مع زاتكا تعرض البنود وضريبة القيمة المضافة ورمز QR وعلامة تفيد بالإبلاغ إلى زاتكا.", | ar: "فاتورة ضريبية متوافقة مع زاتكا تعرض البنود وضريبة القيمة المضافة ورمز QR وعلامة تفيد بالإبلاغ إلى زاتكا.", |
| `content/case-studies.dummy.ts:234` | en: "E-invoice: line items, VAT and QR code, ready to send to the customer once reported to ZATCA.", | en: "E-invoice: line items, VAT and QR code, ready to send to the customer once reported to ZATCA.", |
| `content/case-studies.dummy.ts:235` | ar: "الفاتورة الإلكترونية: البنود والضريبة ورمز QR، جاهزة للإرسال إلى العميل بعد الإبلاغ إلى زاتكا.", | ar: "الفاتورة الإلكترونية: البنود والضريبة ورمز QR، جاهزة للإرسال إلى العميل بعد الإبلاغ إلى زاتكا.", |
| `content/case-studies.dummy.ts:257` | { value: { en: "Accurate invoices", ar: "فواتير دقيقة" }, label: { en: "ZATCA e-invoices issued from the sale", ar: "فواتير زاتكا الإلكترونية تصدر من عملية البيع" } }, | { value: { en: "Accurate invoices", ar: "فواتير دقيقة" }, label: { en: "ZATCA e-invoices issued from the sale", ar: "فواتير زاتكا الإلكترونية تصدر من عملية البيع" } }, |
| `components/sections/Services.tsx:13` | /** Days until 1 Feb 2027 ZATCA Wave 25 (UTC+3). Hidden after the date. */ | /** Days until 1 Feb 2027 ZATCA Wave 25 (UTC+3). Hidden after the date. */ |
| `components/sections/Services.tsx:72` | ar: "لوحة مخزون ومبيعات على لابتوب في مستودع مواد بناء، وبجانبها فاتورة إلكترونية مطبوعة", | ar: "لوحة مخزون ومبيعات على لابتوب في مستودع مواد بناء، وبجانبها فاتورة إلكترونية مطبوعة", |

### PDPL

| key or file:line | EN | AR |
|---|---|---|
| `messages/en.json:72` | "solution": "Online booking, reminders and a patient portal. Built with patient-data privacy in mind (PDPL)." | "solution": "Online booking, reminders and a patient portal. Built with patient-data privacy in mind (PDPL)." |
| `messages/en.json:239` | "body": "Built with patient-data privacy in mind (PDPL)." | "body": "Built with patient-data privacy in mind (PDPL)." |
| `messages/ar.json:72` | "solution": "حجز إلكتروني وتذكيرات وبوابة للمرضى. مبني مع مراعاة خصوصية بيانات المرضى (PDPL)." | "solution": "حجز إلكتروني وتذكيرات وبوابة للمرضى. مبني مع مراعاة خصوصية بيانات المرضى (PDPL)." |
| `messages/ar.json:239` | "body": "مبني مع مراعاة خصوصية بيانات المرضى (PDPL)." | "body": "مبني مع مراعاة خصوصية بيانات المرضى (PDPL)." |

### Numbers / dates / commercial claims

| key or file:line | EN | AR |
|---|---|---|
| `messages/en.json:29` | "description": "Tell us what you need. We reply within one working day." | "description": "Tell us what you need. We reply within one working day." |
| `messages/en.json:111` | "deadlineLabel": "Days left until the ZATCA e-invoicing deadline (1 Feb 2027)", | "deadlineLabel": "Days left until the ZATCA e-invoicing deadline (1 Feb 2027)", |
| `messages/en.json:246` | "title": "We reply within one working day.", | "title": "We reply within one working day.", |
| `messages/en.json:254` | "from": "From SAR", | "from": "From SAR", |
| `messages/en.json:294` | "body": "Tell us what you need. Every project is priced after a short call, and we reply within one working day.", | "body": "Tell us what you need. Every project is priced after a short call, and we reply within one working day.", |
| `messages/en.json:300` | "intro": "A few details are enough. We reply within one working day with the next step.", | "intro": "A few details are enough. We reply within one working day with the next step.", |
| `messages/en.json:302` | "success": "Thank you. Your message has arrived, and we'll reply within one working day.", | "success": "Thank you. Your message has arrived, and we'll reply within one working day.", |
| `messages/en.json:404` | "rights": "© 2026 Izmeel Studio. All rights reserved.", | "rights": "© 2026 Izmeel Studio. All rights reserved.", |
| `messages/en.json:416` | "sub": "Izmeel Studio · 17.12.2026", | "sub": "Izmeel Studio · 17.12.2026", |
| `messages/en.json:417` | "launchLine": "Launching Thursday 17 December 2026, 8:30 pm Saudi time.", | "launchLine": "Launching Thursday 17 December 2026, 8:30 pm Saudi time.", |
| `messages/ar.json:29` | "description": "أخبرنا بما تحتاجه، ونرد عليك خلال يوم عمل واحد." | "description": "أخبرنا بما تحتاجه، ونرد عليك خلال يوم عمل واحد." |
| `messages/ar.json:90` | "هل يوجد موعد غداً؟", | "هل يوجد موعد غداً؟", |
| `messages/ar.json:111` | "deadlineLabel": "الأيام المتبقية على موعد فوترة زاتكا الإلكترونية (1 فبراير 2027)", | "deadlineLabel": "الأيام المتبقية على موعد فوترة زاتكا الإلكترونية (1 فبراير 2027)", |
| `messages/ar.json:246` | "title": "نرد خلال يوم عمل واحد.", | "title": "نرد خلال يوم عمل واحد.", |
| `messages/ar.json:294` | "body": "أخبرنا بما تحتاجه. نحدد سعر كل مشروع بعد مكالمة قصيرة، ونرد عليك خلال يوم عمل واحد.", | "body": "أخبرنا بما تحتاجه. نحدد سعر كل مشروع بعد مكالمة قصيرة، ونرد عليك خلال يوم عمل واحد.", |
| `messages/ar.json:300` | "intro": "تكفينا بعض التفاصيل، ونرد عليك خلال يوم عمل واحد بالخطوة التالية.", | "intro": "تكفينا بعض التفاصيل، ونرد عليك خلال يوم عمل واحد بالخطوة التالية.", |
| `messages/ar.json:302` | "success": "شكراً لك. وصلتنا رسالتك، وسنرد عليك خلال يوم عمل واحد.", | "success": "شكراً لك. وصلتنا رسالتك، وسنرد عليك خلال يوم عمل واحد.", |
| `messages/ar.json:404` | "rights": "© 2026 إزميل ستوديو. جميع الحقوق محفوظة.", | "rights": "© 2026 إزميل ستوديو. جميع الحقوق محفوظة.", |
| `messages/ar.json:416` | "sub": "إزميل ستوديو · 17.12.2026", | "sub": "إزميل ستوديو · 17.12.2026", |
| `messages/ar.json:417` | "launchLine": "الإطلاق يوم الخميس 17 ديسمبر 2026، الساعة 8:30 مساءً بتوقيت السعودية.", | "launchLine": "الإطلاق يوم الخميس 17 ديسمبر 2026، الساعة 8:30 مساءً بتوقيت السعودية.", |
| `content/case-studies.dummy.ts:111` | year: 2026, | year: 2026, |
| `content/case-studies.dummy.ts:155` | ar: "تطبيق المريض يعرض تذكيراً بالعربية مع زرّي التأكيد وتغيير الموعد، بجانب شاشة سجل الزيارات وخطة العلاج.", | ar: "تطبيق المريض يعرض تذكيراً بالعربية مع زرّي التأكيد وتغيير الموعد، بجانب شاشة سجل الزيارات وخطة العلاج.", |
| `content/case-studies.dummy.ts:159` | ar: "تطبيق المريض: تذكير قبل الموعد بيوم، وتأكيد أو تغيير الموعد بنقرة واحدة، وخطة العلاج كاملة.", | ar: "تطبيق المريض: تذكير قبل الموعد بيوم، وتأكيد أو تغيير الموعد بنقرة واحدة، وخطة العلاج كاملة.", |
| `content/case-studies.dummy.ts:170` | { value: { en: "Fewer no-shows", ar: "تقليل الغياب" }, label: { en: "reminders and one-tap rescheduling", ar: "بالتذكيرات وتغيير الموعد بلمسة واحدة" } }, | { value: { en: "Fewer no-shows", ar: "تقليل الغياب" }, label: { en: "reminders and one-tap rescheduling", ar: "بالتذكيرات وتغيير الموعد بلمسة واحدة" } }, |
| `content/case-studies.dummy.ts:197` | year: 2026, | year: 2026, |
| `content/case-studies.dummy.ts:283` | year: 2026, | year: 2026, |
| `content/case-studies.dummy.ts:327` | ar: "تقرير لوحة التوزيع لآخر 30 يوماً يعرض التوصيلات لكل سائق ونسبة الالتزام بالموعد وجدولاً بالسائقين.", | ar: "تقرير لوحة التوزيع لآخر 30 يوماً يعرض التوصيلات لكل سائق ونسبة الالتزام بالموعد وجدولاً بالسائقين.", |
| `content/case-studies.dummy.ts:331` | ar: "تقارير التوزيع: التوصيلات لكل سائق ونسبة الالتزام بالموعد ومكالمات العملاء خلال آخر 30 يوماً.", | ar: "تقارير التوزيع: التوصيلات لكل سائق ونسبة الالتزام بالموعد ومكالمات العملاء خلال آخر 30 يوماً.", |
| `content/case-studies.dummy.ts:369` | year: 2026, | year: 2026, |
| `content/case-studies.dummy.ts:455` | year: 2026, | year: 2026, |
| `content/case-studies.dummy.ts:538` | year: 2026, | year: 2026, |
| `content/case-studies.dummy.ts:558` | "A custom storefront with coffee subscriptions every week, two weeks or month.", | "A custom storefront with coffee subscriptions every week, two weeks or month.", |
| `content/case-studies.dummy.ts:625` | weeks: (n: number): Localized<string> => ({ | weeks: (n: number): Localized<string> => ({ |
| `content/case-studies.dummy.ts:626` | en: `${n} weeks`, | en: `${n} weeks`, |
| `content/case-studies.dummy.ts:627` | ar: n === 1 ? "أسبوع واحد" : n === 2 ? "أسبوعان" : n <= 10 ? `${n} أسابيع` : `${n} أسبوعاً`, | ar: n === 1 ? "أسبوع واحد" : n === 2 ? "أسبوعان" : n <= 10 ? `${n} أسابيع` : `${n} أسبوعاً`, |
| `config/site.ts:19` | launchAt: process.env.LAUNCH_AT ?? "2026-12-17T20:30:00+03:00", | launchAt: process.env.LAUNCH_AT ?? "2026-12-17T20:30:00+03:00", |
| `components/sections/Services.tsx:13` | /** Days until 1 Feb 2027 ZATCA Wave 25 (UTC+3). Hidden after the date. */ | /** Days until 1 Feb 2027 ZATCA Wave 25 (UTC+3). Hidden after the date. */ |
| `components/sections/Services.tsx:15` | const target = Date.parse("2027-02-01T00:00:00+03:00"); | const target = Date.parse("2027-02-01T00:00:00+03:00"); |
| `components/sections/Services.tsx:355` | <ZatcaDeadline label={t("deadlineLabel")} /> | <ZatcaDeadline label={t("deadlineLabel")} /> |
| `app/[locale]/work/[slug]/page.tsx:68` | ? [{ label: labels.summary.timeline, value: pick(labels.weeks(study.durationWeeks), locale) }] | ? [{ label: labels.summary.timeline, value: pick(labels.weeks(study.durationWeeks), locale) }] |

### Case-study metrics (design aims)

| key or file:line | EN | AR |
|---|---|---|

---

## Summary

| Metric | Count |
|---|---|
| Message leaf strings | 283 |
| Case-study + label strings | 192 |
| Hard-coded / config rows listed | 24 |
| **Total audited rows** | **499** |
| Missing AR (messages) | 0 |
| Missing EN (messages) | 0 |
| Hard-coded rows | 24 |
| Unused (raw heuristic) | 0 |
| Unused (after namespace filter) | 0 |
| Riyadh/الرياض hits | 8 |
| ZATCA/زاتكا hits | 18 |
| PDPL hits | 4 |

### Notes

- `showPackages` is false — packages copy exists but is hidden on home.
- WhatsApp prefill differs between `messages.whatsapp.prefill` and `config/site.ts#whatsappUrl`.
- Contact API unavailable message is English-only.
- Aria-labels Primary / Mobile / Loading / Izmeel Studio are English hard-coded.
- Context caption AR differs: case file «مفهوم، معروض في سياقه» vs `work.contextCaption` «مشروع توضيحي في سياقه».
- `caseStudy.results` duplicates `caseStudyLabels.sections.results`.
