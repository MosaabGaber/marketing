// كل محتوى الموقع هنا. عدّل الملف ده بس عشان تغيّر النصوص والأرقام والرقم.

export const site = {
  name: "Growth Lab",
  // رقم الواتساب بكود الدولة من غير + أو أصفار، مثال: 2010xxxxxxxx
  whatsapp: "",
  title: "Growth Lab | وكالة تسويق مصرية",
  description:
    "سوشيال ميديا، إعلانات، تصوير ومواقع لأصحاب البيزنس في مصر. احجز استشارة مجانية مع Growth Lab.",
};

// خلي القيمة false لما تحط المحتوى الحقيقي، وعلامة "محتوى تجريبي" هتختفي.
export const isDemo = { work: true, stats: true, testimonials: true };

export const navLinks = [
  { href: "#services", label: "خدماتنا" },
  { href: "#work", label: "شغلنا" },
  { href: "#stats", label: "أرقامنا" },
  { href: "#testimonials", label: "آراء العملاء" },
];

export type ServiceIcon = "social" | "ads" | "photo" | "web";

export const services: {
  icon: ServiceIcon;
  title: string;
  text: string;
  items: string[];
}[] = [
  {
    icon: "social",
    title: "سوشيال ميديا",
    text: "بنمسك صفحاتك من الفكرة للنشر، بمحتوى شبه جمهورك وبيتكلم لغته.",
    items: ["خطة محتوى شهرية", "كتابة وتصميم", "رد على الرسايل"],
  },
  {
    icon: "ads",
    title: "إعلانات",
    text: "حملات على فيسبوك وإنستجرام وتيك توك وجوجل، وكل جنيه معروف راح فين.",
    items: ["استهداف واختبار", "متابعة يومية", "تقرير واضح"],
  },
  {
    icon: "photo",
    title: "تصوير",
    text: "صور وفيديوهات لمنتجك ومكانك، جاهزة للإعلان والريلز من أول يوم.",
    items: ["تصوير منتجات", "ريلز وفيديو", "مونتاج"],
  },
  {
    icon: "web",
    title: "مواقع",
    text: "مواقع ومتاجر سريعة على الموبايل، معمولة عشان الزائر يبقى عميل.",
    items: ["صفحات هبوط", "متاجر أونلاين", "ربط بالتحليلات"],
  },
];

export type SceneName =
  | "burger"
  | "fashion"
  | "towers"
  | "clinic"
  | "coffee"
  | "gym";

export const projects: {
  scene: SceneName;
  title: string;
  field: string;
  text: string;
}[] = [
  {
    scene: "burger",
    title: "افتتاح مطعم برجر",
    field: "سوشيال ميديا وتصوير",
    text: "تصوير المنيو وحملة افتتاح كاملة، من أول تشويقة لحد يوم الزحمة.",
  },
  {
    scene: "fashion",
    title: "براند هدوم أونلاين",
    field: "إعلانات ومتجر",
    text: "متجر سريع على الموبايل، وإعلانات بتوصل القطعة للي بيدوّر عليها.",
  },
  {
    scene: "towers",
    title: "إطلاق مشروع عقاري",
    field: "صفحة هبوط وإعلانات",
    text: "صفحة واحدة واضحة بتجمع طلبات المهتمين وتوصلها لفريق المبيعات.",
  },
  {
    scene: "clinic",
    title: "عيادة أسنان",
    field: "سوشيال ميديا وموقع",
    text: "محتوى بيطمّن المريض، وحجز ميعاد في كام خطوة من الموبايل.",
  },
  {
    scene: "coffee",
    title: "محمصة قهوة",
    field: "هوية وتصوير",
    text: "صور تخليك تشم الريحة، وحكاية لكل نوع بن على صفحات البراند.",
  },
  {
    scene: "gym",
    title: "اشتراكات جيم",
    field: "ريلز وإعلانات",
    text: "ريلز من جوه الجيم، وعرض اشتراك بيتابع المهتمين لحد ما يشتركوا.",
  },
];

export const stats = [
  { value: 120, prefix: "+", suffix: "", label: "مشروع خلصناه" },
  { value: 45, prefix: "", suffix: "", label: "عميل شغالين معاه دلوقتي" },
  { value: 8, prefix: "", suffix: "", label: "سنين خبرة في السوق المصري" },
  { value: 92, prefix: "", suffix: "%", label: "من عملائنا بيكملوا معانا" },
];

export const testimonials = [
  {
    quote:
      "أول مرة أبقى فاهم فلوس الإعلانات بتروح فين. كل أسبوع بيوصلني تقرير بسيط، وبنقرر سوا نزوّد إيه ونوقف إيه.",
    name: "اسم العميل",
    role: "صاحب مطعم",
  },
  {
    quote: "صوّروا المنتجات في يوم، وتاني أسبوع كان المتجر شغال.",
    name: "اسم العميلة",
    role: "مؤسسة براند هدوم",
  },
  {
    quote: "بيردوا بسرعة، ولو حاجة مش نافعة بيقولوا من الأول.",
    name: "اسم العميل",
    role: "مدير عيادة",
  },
];

export const featuredWork = {
  image: "/marketingwatch.png",
  width: 514,
  height: 654,
  alt: "ساعة بسوار أبيض على إيد، أرقامها ملخبطة ومكتوب عليها Who cares, I'm already late",
  title: "ساعة للي دايماً متأخر",
  text: "أرقام ملخبطة وجملة واحدة: «مش فارقة، أنا متأخر أصلاً». فكرة بسيطة تخليك تقف وتبتسم قبل ما تكمّل سكرول.",
  cta: "عايز فكرة لمنتجك",
};
