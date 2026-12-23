/**
 * Client case studies. Everything here was checked against the client's live
 * site and code. Results stay descriptive until the client supplies a figure:
 * add `quote` only with words they have approved.
 */
export interface WorkContent {
  industry: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** What was built, for whom, in one paragraph. Shown first on the page. */
  summary: string;
  facts: { label: string; value: string }[];
  challenge: string[];
  built: { title: string; body: string }[];
  result: string[];
  quote?: { text: string; name: string };
  imageAlt: string;
  detailAlt: string;
}

export interface WorkItem {
  slug: string;
  client: string;
  liveUrl: string;
  /** Service page this project belongs to. */
  service: string;
  image: string;
  detailImage: string;
  /** The client site's own social share image (1200×630), used on the homepage. */
  shareImage: string;
  updated: string;
  en: WorkContent;
  ar: WorkContent;
}

export const work: WorkItem[] = [
  {
    slug: 'bright-way-dental-clinic',
    client: 'Bright Way Dental Clinic',
    liveUrl: 'https://brightway.clinic',
    service: 'website-development',
    image: '/work/bright-way-home.webp',
    detailImage: '/work/bright-way-arabic.webp',
    shareImage: '/work/bright-way-share.jpg',
    updated: '2026-12-23',
    en: {
      industry: 'Dental clinic',
      title: 'A bilingual clinic website that sends enquiries to WhatsApp',
      metaTitle: 'Dental Clinic Website in Dubai: Bright Way Case Study',
      metaDescription:
        'How DAMASAVERO rebuilt a Dubai dental clinic’s website in English and Arabic, kept its existing page addresses and sent enquiries straight to WhatsApp.',
      summary:
        'Bright Way Dental Clinic is a dental practice in Al Garhoud, Dubai. DAMASAVERO replaced its WordPress website with a custom-built one in English and Arabic. The new site has about 100 pages, and its enquiry forms open the clinic’s WhatsApp with the patient’s message already written.',
      facts: [
        { label: 'Client', value: 'Bright Way Dental Clinic' },
        { label: 'Location', value: 'Al Garhoud, Dubai' },
        { label: 'What we built', value: 'Website rebuild, Arabic version, enquiry handling, search migration' },
        { label: 'Languages', value: 'English and Arabic' },
        { label: 'Timeline', value: 'Build started 24 October 2026, live 1 December 2026' },
      ],
      challenge: [
        'The clinic had years of treatment pages and articles on an older WordPress site. Replacing a site like that carries a risk: if page addresses change without a plan, search engines and existing links lead to dead pages.',
        'The new site had to keep that content working, serve patients in two languages and make it easy to get in touch.',
      ],
      built: [
        { title: 'A full rebuild in two languages', body: 'Every main page has an Arabic version with a proper right-to-left layout.' },
        { title: 'Eleven treatment pages', body: 'Each covers one treatment, from dental implants and veneers to pediatric dentistry.' },
        { title: 'A planned move from the old site', body: 'We mapped the old addresses before launch. Real pages kept their address or redirect to the right place.' },
        { title: 'Enquiries on WhatsApp', body: 'The form opens a WhatsApp chat with the clinic, already filled in. The patient only presses Send.' },
        { title: 'Local search content', body: 'New articles in both languages cover topics such as emergency dentistry, insurance and implant costs in Dubai.' },
        { title: 'Care after launch', body: 'We check Google Search Console and fix broken addresses as they appear.' },
      ],
      result: [
        'The new website went live on 1 December 2026, less than six weeks after the build started. The clinic now has one site for English and Arabic patients, and its enquiry forms lead straight to a WhatsApp chat.',
      ],
      imageAlt: 'Homepage of the Bright Way Dental Clinic website',
      detailAlt: 'Arabic homepage of the Bright Way Dental Clinic website',
    },
    ar: {
      industry: 'عيادة أسنان',
      title: 'موقع عيادة بلغتين يوصل الاستفسارات إلى واتساب',
      metaTitle: 'موقع عيادة أسنان في دبي: دراسة حالة برايت واي',
      metaDescription:
        'كيف أعادت DAMASAVERO بناء موقع عيادة أسنان في دبي بالعربية والإنجليزية، وحافظت على عناوين صفحاته، ووجّهت الاستفسارات مباشرة إلى واتساب.',
      summary:
        'برايت واي عيادة أسنان في القرهود بدبي. استبدلت DAMASAVERO موقعها المبني على ووردبريس بموقع مخصّص بالعربية والإنجليزية. يضم الموقع الجديد نحو 100 صفحة، وتفتح نماذج الاستفسار فيه واتساب العيادة ورسالة المريض مكتوبة مسبقًا.',
      facts: [
        { label: 'العميل', value: 'عيادة برايت واي لطب الأسنان' },
        { label: 'الموقع', value: 'القرهود، دبي' },
        { label: 'ما بنيناه', value: 'إعادة بناء الموقع، النسخة العربية، استقبال الاستفسارات، نقل الموقع مع الحفاظ على ظهوره في البحث' },
        { label: 'اللغات', value: 'العربية والإنجليزية' },
        { label: 'المدة', value: 'بدأ البناء في 24 أكتوبر 2026 وأُطلق في 1 ديسمبر 2026' },
      ],
      challenge: [
        'كان لدى العيادة سنوات من صفحات العلاجات والمقالات على موقع ووردبريس قديم. واستبدال موقع كهذا فيه مخاطرة: إن تغيّرت عناوين الصفحات دون خطة، قادت محركات البحث والروابط القديمة إلى صفحات لا تعمل.',
        'كان على الموقع الجديد أن يحافظ على هذا المحتوى، ويخدم المرضى بلغتين، ويسهّل التواصل مع العيادة.',
      ],
      built: [
        { title: 'إعادة بناء كاملة بلغتين', body: 'لكل صفحة رئيسية نسخة عربية بتخطيط صحيح من اليمين إلى اليسار.' },
        { title: 'إحدى عشرة صفحة علاج', body: 'تغطي كل صفحة علاجًا واحدًا، من زراعة الأسنان والقشور إلى طب أسنان الأطفال.' },
        { title: 'انتقال مدروس من الموقع القديم', body: 'رسمنا خريطة للعناوين القديمة قبل الإطلاق، فاحتفظت الصفحات الحقيقية بعناوينها أو حُوّلت إلى المكان الصحيح.' },
        { title: 'الاستفسارات على واتساب', body: 'يفتح النموذج محادثة واتساب مع العيادة والبيانات معبّأة، وما على المريض إلا الضغط على إرسال.' },
        { title: 'محتوى للبحث المحلي', body: 'مقالات جديدة باللغتين عن مواضيع مثل طوارئ الأسنان والتأمين وتكلفة الزراعة في دبي.' },
        { title: 'متابعة بعد الإطلاق', body: 'نراجع Google Search Console ونصلح العناوين المعطّلة عند ظهورها.' },
      ],
      result: [
        'أُطلق الموقع الجديد في 1 ديسمبر 2026، بعد أقل من ستة أسابيع على بدء البناء. لدى العيادة اليوم موقع واحد لمرضاها بالعربية والإنجليزية، وتقود نماذج الاستفسار مباشرة إلى محادثة واتساب.',
      ],
      imageAlt: 'الصفحة الرئيسية لموقع عيادة برايت واي لطب الأسنان',
      detailAlt: 'الصفحة الرئيسية العربية لموقع عيادة برايت واي لطب الأسنان',
    },
  },
  {
    slug: 'vip-fades',
    client: 'VIP FADES BY ANAS',
    liveUrl: 'https://vip-fades.com',
    service: 'website-development',
    image: '/work/vip-fades-home.webp',
    detailImage: '/work/vip-fades-booking.webp',
    shareImage: '/work/vip-fades-share.jpg',
    updated: '2026-12-23',
    en: {
      industry: 'Barbershop',
      title: 'A barbershop website that takes its own bookings',
      metaTitle: 'Barbershop Website & Online Booking: VIP FADES Koblenz',
      metaDescription:
        'How DAMASAVERO built a German-language website with live online booking, Google Calendar sync and local search articles for a barbershop in Koblenz.',
      summary:
        'VIP FADES BY ANAS is a barbershop in Koblenz, Germany. DAMASAVERO designed and built its website and a custom booking system. Customers choose a service, pick a free time and book online, and the appointment goes into the shop’s Google Calendar.',
      facts: [
        { label: 'Client', value: 'VIP FADES BY ANAS' },
        { label: 'Location', value: 'Koblenz, Germany' },
        { label: 'What we built', value: 'Website, online booking, local search content' },
        { label: 'Language', value: 'German' },
      ],
      challenge: [
        'Anas cuts every customer’s hair himself. The shop needed a way for customers to see real availability and book without interrupting a haircut.',
      ],
      built: [
        { title: 'Online booking with live availability', body: 'Customers select one or more services, or a VIP package. The system works out the length and price, then shows only times that fit.' },
        { title: 'Google Calendar sync', body: 'Each online booking creates an event in the shop’s calendar.' },
        { title: 'Cancellation without a call', body: 'Customers can cancel on the website themselves.' },
        { title: 'Booking by chat', body: 'A guided chat assistant on the site offers a second way to book.' },
        { title: 'Rules that match the shop', body: 'Online appointments run Tuesday to Saturday, with minimum notice for same-day bookings. Spam checks protect the form.' },
        { title: 'Local search content', body: 'Twelve German articles answer questions customers ask, such as prices, fade types and directions to the shop.' },
      ],
      result: [
        'VIP FADES now has a booking system built around how the shop works, instead of a generic booking page. We keep adjusting it as opening days and holiday hours change.',
      ],
      imageAlt: 'Homepage of the VIP FADES barbershop website',
      detailAlt: 'Online booking page of the VIP FADES website',
    },
    ar: {
      industry: 'صالون حلاقة',
      title: 'موقع صالون حلاقة يستقبل حجوزاته بنفسه',
      metaTitle: 'موقع وحجز إلكتروني لصالون حلاقة: VIP FADES',
      metaDescription:
        'كيف بنت DAMASAVERO موقعًا بالألمانية مع حجز إلكتروني مباشر ومزامنة مع تقويم Google ومقالات للبحث المحلي لصالون حلاقة في كوبلنز.',
      summary:
        'VIP FADES BY ANAS صالون حلاقة في كوبلنز بألمانيا. صمّمت DAMASAVERO موقعه وبنته مع نظام حجز مخصّص. يختار العميل الخدمة ووقتًا متاحًا ويحجز عبر الموقع، فيُضاف الموعد إلى تقويم Google الخاص بالصالون.',
      facts: [
        { label: 'العميل', value: 'VIP FADES BY ANAS' },
        { label: 'الموقع', value: 'كوبلنز، ألمانيا' },
        { label: 'ما بنيناه', value: 'الموقع، والحجز الإلكتروني، ومحتوى البحث المحلي' },
        { label: 'اللغة', value: 'الألمانية' },
      ],
      challenge: [
        'يقصّ أنس شعر كل عميل بنفسه. وكان الصالون بحاجة إلى طريقة يرى بها العملاء الأوقات المتاحة فعلًا ويحجزون دون مقاطعة حلاقة جارية.',
      ],
      built: [
        { title: 'حجز إلكتروني بأوقات محدّثة', body: 'يختار العميل خدمة أو أكثر، أو باقة VIP. يحسب النظام المدة والسعر، ثم يعرض الأوقات المناسبة فقط.' },
        { title: 'مزامنة مع تقويم Google', body: 'كل حجز عبر الموقع يُنشئ موعدًا في تقويم الصالون.' },
        { title: 'إلغاء دون اتصال', body: 'يستطيع العميل إلغاء موعده بنفسه عبر الموقع.' },
        { title: 'الحجز عبر المحادثة', body: 'مساعد محادثة موجّه في الموقع يوفّر طريقة ثانية للحجز.' },
        { title: 'قواعد تناسب الصالون', body: 'المواعيد الإلكترونية من الثلاثاء إلى السبت، مع مهلة دنيا لحجوزات اليوم نفسه، وفحص يحمي النموذج من الرسائل المزعجة.' },
        { title: 'محتوى للبحث المحلي', body: 'اثنتا عشرة مقالة بالألمانية تجيب عن أسئلة العملاء، مثل الأسعار وأنواع قصّات الفيد وطريق الوصول إلى الصالون.' },
      ],
      result: [
        'لدى VIP FADES اليوم نظام حجز مبني على طريقة عمل الصالون بدل صفحة حجز عامة. ونواصل تعديله مع تغيّر أيام العمل وساعات العطل.',
      ],
      imageAlt: 'الصفحة الرئيسية لموقع صالون VIP FADES',
      detailAlt: 'صفحة الحجز الإلكتروني في موقع VIP FADES',
    },
  },
];

export const getWorkBySlug = (slug: string): WorkItem | undefined => work.find((w) => w.slug === slug);
