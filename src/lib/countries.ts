export interface Country {
  slug: string;
  name_bn: string;
  name_en: string;
  flag: string;
  region: string;
  visa_types: VisaType[];
  overview_bn: string;
  embassy_url?: string;
  processing_days: string;
  cost_bdt: string;
  popularity: number;
}

export interface VisaType {
  slug: string;
  name_bn: string;
  name_en: string;
  description_bn: string;
  duration: string;
  cost_bdt: string;
  documents: string[];
  processing_days: string;
  steps: string[];
}

const workVisaDocs = [
  "বৈধ পাসপোর্ট (ন্যূনতম ৬ মাস মেয়াদ)",
  "পাসপোর্ট সাইজ ছবি",
  "চাকরির অফার লেটার / কন্ট্রাক্ট",
  "মেডিকেল সার্টিফিকেট",
  "পুলিশ ক্লিয়ারেন্স সার্টিফিকেট",
  "শিক্ষাগত যোগ্যতার সনদ",
];

const touristVisaDocs = [
  "বৈধ পাসপোর্ট (ন্যূনতম ৬ মাস মেয়াদ)",
  "পাসপোর্ট সাইজ ছবি",
  "হোটেল বুকিং / আমন্ত্রণ পত্র",
  "ব্যাংক স্টেটমেন্ট (৬ মাস)",
  "রিটার্ন টিকেট",
  "ট্রাভেল ইন্স্যুরেন্স",
];

const studentVisaDocs = [
  "বৈধ পাসপোর্ট (ন্যূনতম ১ বছর মেয়াদ)",
  "পাসপোর্ট সাইজ ছবি",
  "বিশ্ববিদ্যালয় ভর্তি পত্র (Offer Letter)",
  "শিক্ষাগত সনদ ও ট্রান্সক্রিপ্ট",
  "IELTS / TOEFL স্কোর",
  "ব্যাংক স্টেটমেন্ট / স্পন্সর লেটার",
  "SOP (Statement of Purpose)",
  "পুলিশ ক্লিয়ারেন্স সার্টিফিকেট",
];

export const countries: Country[] = [
  {
    slug: "malaysia",
    name_bn: "মালয়েশিয়া",
    name_en: "Malaysia",
    flag: "🇲🇾",
    region: "southeast-asia",
    popularity: 1,
    processing_days: "৫-১৫ কার্যদিবস",
    cost_bdt: "৳১৫,০০০ - ৳৮০,০০০",
    overview_bn:
      "মালয়েশিয়া বাংলাদেশিদের সবচেয়ে জনপ্রিয় কাজের গন্তব্য। কলিং ভিসা, ওয়ার্ক পারমিট এবং স্টুডেন্ট ভিসা — সব ধরনের ভিসার তথ্য এখানে পাবেন।",
    visa_types: [
      {
        slug: "calling-visa",
        name_bn: "কলিং ভিসা",
        name_en: "Calling Visa (Work Permit)",
        description_bn:
          "মালয়েশিয়ায় কাজ করতে যাওয়ার সবচেয়ে সাধারণ ভিসা। নিয়োগকর্তা কর্তৃক কলিং ভিসা ইস্যু করা হয়।",
        duration: "১-৩ বছর (নবায়নযোগ্য)",
        cost_bdt: "৳৩০,০০০ - ৳৮০,০০০",
        processing_days: "৭-১৫ কার্যদিবস",
        documents: [
          ...workVisaDocs,
          "BMET রেজিস্ট্রেশন",
          "ট্রেনিং সার্টিফিকেট (প্রযোজ্য ক্ষেত্রে)",
        ],
        steps: [
          "নিয়োগকর্তার কাছ থেকে ডিমান্ড লেটার সংগ্রহ",
          "BMET-তে রেজিস্ট্রেশন করুন",
          "মেডিকেল পরীক্ষা সম্পন্ন করুন",
          "পুলিশ ক্লিয়ারেন্স নিন",
          "ভিসা স্ট্যাম্পিং-এর জন্য আবেদন করুন",
          "স্মার্ট কার্ড সংগ্রহ করুন",
          "বিমানের টিকেট কাটুন ও যাত্রা করুন",
        ],
      },
      {
        slug: "tourist-visa",
        name_bn: "ট্যুরিস্ট ভিসা",
        name_en: "Tourist Visa",
        description_bn:
          "মালয়েশিয়ায় ভ্রমণের জন্য ৩০ দিনের ট্যুরিস্ট ভিসা। অন-অ্যারাইভাল ভিসাও পাওয়া যায়।",
        duration: "৩০ দিন",
        cost_bdt: "৳৫,০০০ - ৳১৫,০০০",
        processing_days: "৩-৫ কার্যদিবস",
        documents: touristVisaDocs,
        steps: [
          "অনলাইনে eVisa আবেদন করুন (windowmalaysia.my)",
          "প্রয়োজনীয় কাগজপত্র আপলোড করুন",
          "ভিসা ফি পরিশোধ করুন",
          "অনুমোদনের জন্য অপেক্ষা করুন",
          "ভিসা লেটার প্রিন্ট করুন",
        ],
      },
      {
        slug: "student-visa",
        name_bn: "স্টুডেন্ট ভিসা",
        name_en: "Student Visa",
        description_bn:
          "মালয়েশিয়ায় পড়াশোনার জন্য স্টুডেন্ট পাস। বিশ্ববিদ্যালয়ের মাধ্যমে আবেদন করতে হয়।",
        duration: "কোর্সের মেয়াদ অনুযায়ী",
        cost_bdt: "৳১৫,০০০ - ৳২৫,০০০",
        processing_days: "১৪-৩০ কার্যদিবস",
        documents: studentVisaDocs,
        steps: [
          "বিশ্ববিদ্যালয়ে আবেদন ও ভর্তি নিশ্চিত করুন",
          "EMGS-এর মাধ্যমে ভিসা আবেদন জমা দিন",
          "মেডিকেল পরীক্ষা করুন",
          "ভিসা অনুমোদনের জন্য অপেক্ষা করুন",
          "Single Entry Visa (SEV) সংগ্রহ করুন",
          "মালয়েশিয়ায় পৌঁছে Student Pass সংগ্রহ করুন",
        ],
      },
    ],
  },
  {
    slug: "dubai",
    name_bn: "দুবাই (সংযুক্ত আরব আমিরাত)",
    name_en: "Dubai (UAE)",
    flag: "🇦🇪",
    region: "middle-east",
    popularity: 2,
    processing_days: "৩-১০ কার্যদিবস",
    cost_bdt: "৳২০,০০০ - ৳১,৫০,০০০",
    overview_bn:
      "দুবাই ও সংযুক্ত আরব আমিরাতে কাজের ভিসা, ট্যুরিস্ট ভিসা এবং বিজনেস ভিসার সম্পূর্ণ গাইড। ভিসার খরচ, প্রসেসিং টাইম ও প্রয়োজনীয় কাগজপত্র।",
    visa_types: [
      {
        slug: "work-visa",
        name_bn: "ওয়ার্ক ভিসা",
        name_en: "Work Visa / Employment Visa",
        description_bn:
          "দুবাইতে চাকরির জন্য এমপ্লয়মেন্ট ভিসা। স্পন্সর কোম্পানি ভিসা প্রসেস করে।",
        duration: "২-৩ বছর (নবায়নযোগ্য)",
        cost_bdt: "৳৫০,০০০ - ৳১,৫০,০০০",
        processing_days: "৫-১০ কার্যদিবস",
        documents: [
          ...workVisaDocs,
          "Emirates ID আবেদন",
          "কোম্পানির ট্রেড লাইসেন্স কপি",
        ],
        steps: [
          "দুবাইয়ের কোম্পানি থেকে অফার লেটার নিন",
          "এন্ট্রি পারমিট আবেদন (কোম্পানি করবে)",
          "মেডিকেল ফিটনেস টেস্ট দিন",
          "Emirates ID-এর জন্য আবেদন করুন",
          "রেসিডেন্স ভিসা স্ট্যাম্পিং সম্পন্ন করুন",
        ],
      },
      {
        slug: "tourist-visa",
        name_bn: "ট্যুরিস্ট ভিসা",
        name_en: "Tourist Visa",
        description_bn: "দুবাই ভ্রমণের জন্য ৩০ বা ৬০ দিনের ট্যুরিস্ট ভিসা।",
        duration: "৩০-৬০ দিন",
        cost_bdt: "৳২০,০০০ - ৳৪০,০০০",
        processing_days: "৩-৫ কার্যদিবস",
        documents: touristVisaDocs,
        steps: [
          "অনলাইনে বা এজেন্সির মাধ্যমে আবেদন করুন",
          "প্রয়োজনীয় কাগজপত্র জমা দিন",
          "ভিসা ফি পরিশোধ করুন",
          "ই-ভিসা ইমেইলে পাবেন",
          "প্রিন্ট করে নিয়ে যান",
        ],
      },
    ],
  },
  {
    slug: "saudi-arabia",
    name_bn: "সৌদি আরব",
    name_en: "Saudi Arabia",
    flag: "🇸🇦",
    region: "middle-east",
    popularity: 3,
    processing_days: "৫-১৫ কার্যদিবস",
    cost_bdt: "৳২০,০০০ - ৳১,২০,০০০",
    overview_bn:
      "সৌদি আরবে কাজের ভিসা, হজ্জ ও উমরাহ ভিসা, ট্যুরিস্ট ভিসা — সব ধরনের ভিসার তথ্য, খরচ ও আবেদন প্রক্রিয়া।",
    visa_types: [
      {
        slug: "work-visa",
        name_bn: "ওয়ার্ক ভিসা",
        name_en: "Work Visa",
        description_bn:
          "সৌদি আরবে কাজের ভিসা। রিক্রুটিং এজেন্সি বা সরাসরি কোম্পানির মাধ্যমে আবেদন।",
        duration: "২ বছর (নবায়নযোগ্য)",
        cost_bdt: "৳৪০,০০০ - ৳১,২০,০০০",
        processing_days: "১০-১৫ কার্যদিবস",
        documents: [
          ...workVisaDocs,
          "BMET রেজিস্ট্রেশন",
          "আরবি ভাষার সার্টিফিকেট (কিছু ক্ষেত্রে)",
        ],
        steps: [
          "রিক্রুটিং এজেন্সির মাধ্যমে চাকরি নিশ্চিত করুন",
          "BMET-তে রেজিস্ট্রেশন করুন",
          "মেডিকেল পরীক্ষা সম্পন্ন করুন",
          "ভিসা স্ট্যাম্পিং করুন",
          "ফিঙ্গারপ্রিন্ট ও বায়োমেট্রিক দিন",
          "স্মার্ট কার্ড সংগ্রহ ও যাত্রা",
        ],
      },
      {
        slug: "umrah-visa",
        name_bn: "উমরাহ ভিসা",
        name_en: "Umrah Visa",
        description_bn:
          "উমরাহ পালনের জন্য সৌদি আরবের ই-ভিসা। অনলাইনে সহজেই আবেদন করা যায়।",
        duration: "৯০ দিন",
        cost_bdt: "৳১৫,০০০ - ৳২৫,০০০",
        processing_days: "১-৩ কার্যদিবস",
        documents: [
          "বৈধ পাসপোর্ট",
          "পাসপোর্ট সাইজ ছবি",
          "মেনিনজাইটিস ভ্যাক্সিনেশন সনদ",
          "হোটেল বুকিং",
          "রিটার্ন টিকেট",
        ],
        steps: [
          "visa.mofa.gov.sa থেকে ই-ভিসা আবেদন করুন",
          "কাগজপত্র আপলোড করুন",
          "ফি পরিশোধ করুন",
          "ই-ভিসা ডাউনলোড করুন",
        ],
      },
    ],
  },
  {
    slug: "italy",
    name_bn: "ইতালি",
    name_en: "Italy",
    flag: "🇮🇹",
    region: "europe",
    popularity: 4,
    processing_days: "১৫-৬০ কার্যদিবস",
    cost_bdt: "৳১০,০০০ - ৳৫০,০০০",
    overview_bn:
      "ইতালিতে ওয়ার্ক ভিসা, স্টুডেন্ট ভিসা ও শেনজেন ট্যুরিস্ট ভিসার সম্পূর্ণ গাইড। ইতালি এম্বাসি ঢাকার আবেদন প্রক্রিয়া।",
    visa_types: [
      {
        slug: "work-visa",
        name_bn: "ওয়ার্ক ভিসা",
        name_en: "Work Visa (Nulla Osta)",
        description_bn:
          "ইতালিতে কাজের ভিসার জন্য Nulla Osta (ওয়ার্ক অথরাইজেশন) প্রয়োজন। Decreto Flussi-এর মাধ্যমে আবেদন।",
        duration: "১-২ বছর",
        cost_bdt: "৳২০,০০০ - ৳৫০,০০০",
        processing_days: "৩০-৬০ কার্যদিবস",
        documents: [
          ...workVisaDocs,
          "Nulla Osta (ওয়ার্ক অথরাইজেশন)",
          "ইতালীয় নিয়োগকর্তার চুক্তি",
        ],
        steps: [
          "Decreto Flussi-তে নিয়োগকর্তা আবেদন করবেন",
          "Nulla Osta অনুমোদনের জন্য অপেক্ষা করুন",
          "VFS Global-এর মাধ্যমে ভিসা আবেদন করুন",
          "বায়োমেট্রিক দিন",
          "ভিসার জন্য অপেক্ষা করুন",
          "ইতালিতে পৌঁছে Permesso di Soggiorno আবেদন করুন",
        ],
      },
      {
        slug: "tourist-visa",
        name_bn: "শেনজেন ট্যুরিস্ট ভিসা",
        name_en: "Schengen Tourist Visa",
        description_bn:
          "ইতালি ও ইউরোপের ২৯টি শেনজেন দেশে ভ্রমণের জন্য শেনজেন ভিসা।",
        duration: "৯০ দিন (১৮০ দিনের মধ্যে)",
        cost_bdt: "৳১০,০০০ - ৳২০,০০০",
        processing_days: "১৫-৩০ কার্যদিবস",
        documents: [
          ...touristVisaDocs,
          "শেনজেন ভিসা আবেদন ফর্ম",
          "ট্রাভেল ইন্স্যুরেন্স (€৩০,০০০ কভারেজ)",
        ],
        steps: [
          "VFS Global-এ অ্যাপয়েন্টমেন্ট নিন",
          "আবেদন ফর্ম পূরণ করুন",
          "কাগজপত্র জমা দিন ও বায়োমেট্রিক দিন",
          "ভিসা ফি পরিশোধ করুন",
          "সিদ্ধান্তের জন্য অপেক্ষা করুন",
        ],
      },
    ],
  },
  {
    slug: "australia",
    name_bn: "অস্ট্রেলিয়া",
    name_en: "Australia",
    flag: "🇦🇺",
    region: "oceania",
    popularity: 5,
    processing_days: "৩০-৯০ কার্যদিবস",
    cost_bdt: "৳৩০,০০০ - ৳২,০০,০০০",
    overview_bn:
      "অস্ট্রেলিয়ায় স্টুডেন্ট ভিসা, ওয়ার্ক ভিসা ও ট্যুরিস্ট ভিসার সম্পূর্ণ গাইড। সাবক্লাস ৫০০, ৪৮২, ৬০০ ভিসা তথ্য।",
    visa_types: [
      {
        slug: "student-visa",
        name_bn: "স্টুডেন্ট ভিসা (সাবক্লাস ৫০০)",
        name_en: "Student Visa (Subclass 500)",
        description_bn:
          "অস্ট্রেলিয়ায় পড়াশোনার জন্য সাবক্লাস ৫০০ স্টুডেন্ট ভিসা। IELTS ৬.০+ প্রয়োজন।",
        duration: "কোর্সের মেয়াদ + ২ মাস",
        cost_bdt: "৳৫০,০০০ - ৳২,০০,০০০",
        processing_days: "৩০-৯০ কার্যদিবস",
        documents: [
          ...studentVisaDocs,
          "GTE (Genuine Temporary Entrant) স্টেটমেন্ট",
          "OSHC (স্বাস্থ্য বীমা)",
          "CoE (Confirmation of Enrolment)",
        ],
        steps: [
          "IELTS/PTE পরীক্ষা দিন",
          "বিশ্ববিদ্যালয়ে আবেদন ও CoE সংগ্রহ করুন",
          "OSHC কিনুন",
          "ImmiAccount-এ অনলাইন আবেদন করুন",
          "বায়োমেট্রিক দিন (VFS Global)",
          "মেডিকেল পরীক্ষা সম্পন্ন করুন",
          "ভিসা গ্রান্ট লেটারের জন্য অপেক্ষা করুন",
        ],
      },
      {
        slug: "work-visa",
        name_bn: "ওয়ার্ক ভিসা (সাবক্লাস ৪৮২)",
        name_en: "Temporary Skill Shortage Visa (Subclass 482)",
        description_bn:
          "অস্ট্রেলিয়ায় দক্ষ কর্মীদের জন্য TSS ভিসা। স্পন্সর নিয়োগকর্তা প্রয়োজন।",
        duration: "২-৪ বছর",
        cost_bdt: "৳১,০০,০০০ - ৳২,০০,০০০",
        processing_days: "৬০-৯০ কার্যদিবস",
        documents: [
          ...workVisaDocs,
          "স্কিলস অ্যাসেসমেন্ট",
          "IELTS ৫.০+",
          "স্পন্সরশিপ লেটার",
        ],
        steps: [
          "স্পন্সর নিয়োগকর্তা খুঁজুন",
          "স্কিলস অ্যাসেসমেন্ট করুন",
          "IELTS/PTE দিন",
          "নিয়োগকর্তা নমিনেশন আবেদন করবেন",
          "ImmiAccount-এ ভিসা আবেদন করুন",
          "মেডিকেল ও পুলিশ চেক সম্পন্ন করুন",
        ],
      },
    ],
  },
  {
    slug: "oman",
    name_bn: "ওমান",
    name_en: "Oman",
    flag: "🇴🇲",
    region: "middle-east",
    popularity: 6,
    processing_days: "৫-১০ কার্যদিবস",
    cost_bdt: "৳১৫,০০০ - ৳৮০,০০০",
    overview_bn:
      "ওমানে কাজের ভিসা ও ট্যুরিস্ট ভিসার সম্পূর্ণ তথ্য। ভিসার খরচ, প্রসেসিং টাইম ও আবেদন প্রক্রিয়া।",
    visa_types: [
      {
        slug: "work-visa",
        name_bn: "ওয়ার্ক ভিসা",
        name_en: "Work Visa",
        description_bn:
          "ওমানে কাজ করতে ওয়ার্ক ভিসা প্রয়োজন। স্পন্সর কোম্পানির মাধ্যমে আবেদন।",
        duration: "২ বছর (নবায়নযোগ্য)",
        cost_bdt: "৳৩০,০০০ - ৳৮০,০০০",
        processing_days: "৫-১০ কার্যদিবস",
        documents: workVisaDocs,
        steps: [
          "কোম্পানি থেকে অফার লেটার নিন",
          "মেডিকেল পরীক্ষা করুন",
          "পুলিশ ক্লিয়ারেন্স নিন",
          "ভিসা আবেদন জমা দিন",
          "ভিসা স্ট্যাম্পিং সম্পন্ন করুন",
        ],
      },
    ],
  },
  {
    slug: "canada",
    name_bn: "কানাডা",
    name_en: "Canada",
    flag: "🇨🇦",
    region: "north-america",
    popularity: 7,
    processing_days: "৩০-১২০ কার্যদিবস",
    cost_bdt: "৳২৫,০০০ - ৳৩,০০,০০০",
    overview_bn:
      "কানাডায় ইমিগ্রেশন, স্টুডেন্ট ভিসা ও ওয়ার্ক পারমিটের সম্পূর্ণ গাইড। Express Entry, PGWP ও স্টাডি পারমিট তথ্য।",
    visa_types: [
      {
        slug: "student-visa",
        name_bn: "স্টাডি পারমিট",
        name_en: "Study Permit",
        description_bn:
          "কানাডায় পড়াশোনার জন্য স্টাডি পারমিট। DLI অনুমোদিত প্রতিষ্ঠানে ভর্তি প্রয়োজন।",
        duration: "কোর্সের মেয়াদ + ৯০ দিন",
        cost_bdt: "৳২৫,০০০ - ৳৫০,০০০",
        processing_days: "৬০-১২০ কার্যদিবস",
        documents: [
          ...studentVisaDocs,
          "GIC (Guaranteed Investment Certificate) — CAD $20,635",
          "DLI থেকে Acceptance Letter",
          "Quebec: CAQ (যদি প্রযোজ্য)",
        ],
        steps: [
          "IELTS পরীক্ষা দিন (৬.০+)",
          "DLI অনুমোদিত বিশ্ববিদ্যালয়ে আবেদন করুন",
          "Acceptance Letter পান",
          "GIC খুলুন (CAD $20,635)",
          "অনলাইনে স্টাডি পারমিট আবেদন করুন",
          "বায়োমেট্রিক দিন (VFS Global)",
          "মেডিকেল পরীক্ষা করুন",
        ],
      },
      {
        slug: "work-visa",
        name_bn: "ওয়ার্ক পারমিট",
        name_en: "Work Permit (LMIA)",
        description_bn:
          "কানাডায় কাজের জন্য LMIA-ভিত্তিক ওয়ার্ক পারমিট। নিয়োগকর্তার LMIA অনুমোদন প্রয়োজন।",
        duration: "১-৩ বছর",
        cost_bdt: "৳১,০০,০০০ - ৳৩,০০,০০০",
        processing_days: "৬০-৯০ কার্যদিবস",
        documents: [
          ...workVisaDocs,
          "LMIA অনুমোদন পত্র",
          "কানাডিয়ান নিয়োগকর্তার অফার লেটার",
        ],
        steps: [
          "কানাডিয়ান নিয়োগকর্তা LMIA আবেদন করবেন",
          "LMIA অনুমোদন পান",
          "ওয়ার্ক পারমিট আবেদন করুন",
          "বায়োমেট্রিক ও মেডিকেল সম্পন্ন করুন",
          "ভিসা গ্রান্ট লেটারের জন্য অপেক্ষা করুন",
        ],
      },
    ],
  },
  {
    slug: "uk",
    name_bn: "যুক্তরাজ্য",
    name_en: "United Kingdom",
    flag: "🇬🇧",
    region: "europe",
    popularity: 8,
    processing_days: "১৫-৬০ কার্যদিবস",
    cost_bdt: "৳৩০,০০০ - ৳২,৫০,০০০",
    overview_bn:
      "যুক্তরাজ্যে স্টুডেন্ট ভিসা, Skilled Worker ভিসা ও ট্যুরিস্ট ভিসার সম্পূর্ণ গাইড।",
    visa_types: [
      {
        slug: "student-visa",
        name_bn: "স্টুডেন্ট ভিসা",
        name_en: "Student Visa (Tier 4)",
        description_bn:
          "যুক্তরাজ্যে পড়াশোনার জন্য স্টুডেন্ট ভিসা। CAS নম্বর প্রয়োজন।",
        duration: "কোর্সের মেয়াদ + ৪ মাস",
        cost_bdt: "৳৫০,০০০ - ৳১,৫০,০০০",
        processing_days: "১৫-৩০ কার্যদিবস",
        documents: [
          ...studentVisaDocs,
          "CAS (Confirmation of Acceptance for Studies)",
          "TB টেস্ট রিপোর্ট",
          "ব্যাংকে ২৮ দিন £1,334/মাস দেখাতে হবে",
        ],
        steps: [
          "IELTS পরীক্ষা দিন",
          "বিশ্ববিদ্যালয়ে আবেদন ও CAS সংগ্রহ করুন",
          "TB টেস্ট করুন",
          "অনলাইনে ভিসা আবেদন করুন",
          "VFS Global-এ বায়োমেট্রিক দিন",
          "ভিসা সিদ্ধান্তের জন্য অপেক্ষা করুন",
        ],
      },
    ],
  },
  {
    slug: "singapore",
    name_bn: "সিঙ্গাপুর",
    name_en: "Singapore",
    flag: "🇸🇬",
    region: "southeast-asia",
    popularity: 9,
    processing_days: "৩-১০ কার্যদিবস",
    cost_bdt: "৳২০,০০০ - ৳১,০০,০০০",
    overview_bn:
      "সিঙ্গাপুরে কাজের ভিসা (ওয়ার্ক পারমিট ও S Pass) ও ট্যুরিস্ট ভিসার তথ্য।",
    visa_types: [
      {
        slug: "work-permit",
        name_bn: "ওয়ার্ক পারমিট",
        name_en: "Work Permit",
        description_bn:
          "সিঙ্গাপুরে কম-দক্ষ কর্মীদের জন্য ওয়ার্ক পারমিট। নিয়োগকর্তা আবেদন করেন।",
        duration: "২ বছর (নবায়নযোগ্য)",
        cost_bdt: "৳৩০,০০০ - ৳১,০০,০০০",
        processing_days: "৩-৭ কার্যদিবস",
        documents: workVisaDocs,
        steps: [
          "সিঙ্গাপুরের নিয়োগকর্তা MOM-এ আবেদন করবেন",
          "In-Principle Approval (IPA) পান",
          "মেডিকেল পরীক্ষা করুন",
          "সিঙ্গাপুরে পৌঁছে ওয়ার্ক পারমিট কার্ড সংগ্রহ করুন",
        ],
      },
    ],
  },
  {
    slug: "qatar",
    name_bn: "কাতার",
    name_en: "Qatar",
    flag: "🇶🇦",
    region: "middle-east",
    popularity: 10,
    processing_days: "৫-১৫ কার্যদিবস",
    cost_bdt: "৳২০,০০০ - ৳৯০,০০০",
    overview_bn:
      "কাতারে কাজের ভিসা ও ট্যুরিস্ট ভিসার সম্পূর্ণ তথ্য। ভিসার খরচ ও প্রয়োজনীয় কাগজপত্র।",
    visa_types: [
      {
        slug: "work-visa",
        name_bn: "ওয়ার্ক ভিসা",
        name_en: "Work Visa",
        description_bn:
          "কাতারে কাজের ভিসা। স্পন্সর কোম্পানি ভিসা প্রসেস করে।",
        duration: "২ বছর (নবায়নযোগ্য)",
        cost_bdt: "৳৪০,০০০ - ৳৯০,০০০",
        processing_days: "৫-১৫ কার্যদিবস",
        documents: workVisaDocs,
        steps: [
          "কাতারের কোম্পানি থেকে অফার লেটার নিন",
          "মেডিকেল পরীক্ষা করুন",
          "পুলিশ ক্লিয়ারেন্স নিন",
          "ভিসা স্ট্যাম্পিং সম্পন্ন করুন",
          "কাতারে পৌঁছে QID সংগ্রহ করুন",
        ],
      },
    ],
  },
];

export function getCountryBySlug(slug: string): Country | undefined {
  return countries.find((c) => c.slug === slug);
}

export function getVisaType(
  country: Country,
  visaSlug: string
): VisaType | undefined {
  return country.visa_types.find((v) => v.slug === visaSlug);
}

export function getCountriesByRegion(region: string): Country[] {
  return countries.filter((c) => c.region === region);
}
