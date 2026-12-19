// Portfolio content. Edit here, then run "node build.js" to regenerate the project pages and home-page cards.
//
// contact: full https links (WhatsApp as https://wa.me/<number>); empty strings are hidden.
// showreel: a YouTube link; when set, the "Watch Showreel" button appears in the hero.
// projects: shown in this order. Each project has:
//   slug      lowercase-words-with-hyphens; becomes projects/<slug>.html
//   title, brand, company, role, year
//             (for a music video, brand is the artist and is labelled "Artist")
//   category  commercials | music | brand | field
//   video     YouTube link, or a Facebook video's own address (…/videos/123…, /reel/123…, /watch/?v=123…);
//             Facebook share links (/share/v/…, fb.watch) can't be embedded: open one and copy where it lands
//   image     optional still, relative to the site root (e.g. "assets/stills/nass-video.jpg") or an https URL;
//             needed for videos that are not on YouTube. For a Facebook video, use a frame of the video at its
//             full size: the still's shape becomes the player's shape
//   story     optional write-up shown on the project page; line breaks are kept
//   ar        the Arabic title, brand, company, role and story
window.PORTFOLIO = {
  "showreel": "",
  "contact": {
    "whatsapp": "https://wa.me/967774600592",
    "email": "Ahmed.a.alnasiri@gmail.com",
    "instagram": "https://www.instagram.com/ahmed.alnasiri/",
    "facebook": "https://www.facebook.com/ahmed.alnasiri.384146",
    "linkedin": ""
  },
  "projects": [
    {
      "slug": "hiya-wa-hiya",
      "title": "Hiya wa Hiya",
      "brand": "Flousak Wallet",
      "company": "",
      "role": "Production Manager",
      "year": "2026",
      "category": "commercials",
      "video": "https://youtu.be/lMW9XSe0LfU",
      "ar": {
        "title": "هي وهي",
        "brand": "محفظة فلوسك",
        "company": "",
        "role": "مدير إنتاج"
      }
    },
    {
      "slug": "eid-and-eidiya",
      "title": "Eid & Eidiya",
      "brand": "Al Nasr Solar",
      "company": "Kaf Media",
      "role": "Production Manager",
      "year": "2026",
      "category": "commercials",
      "video": "https://youtu.be/FbJQlKXFDU0",
      "ar": {
        "title": "عيد وعيديه",
        "brand": "النصر سولار لحلول الطاقة",
        "company": "كاف ميديا",
        "role": "مدير إنتاج"
      }
    },
    {
      "slug": "habbeit-nass",
      "title": "Habbeit Nass",
      "brand": "Saleh Al-Bakri",
      "company": "Self-produced",
      "role": "Visual Producer",
      "year": "2026",
      "category": "music",
      "video": "https://youtu.be/BherImp9iNs",
      "ar": {
        "title": "حبيت ناس",
        "brand": "صالح البكري",
        "company": "إنتاج شخصي",
        "role": "منتج بصري"
      }
    },
    {
      "slug": "energy-and-health",
      "title": "Energy and Health for Everyone",
      "brand": "Al Jaadi Trading",
      "company": "Rawaa Media",
      "role": "Producer",
      "year": "2026",
      "category": "commercials",
      "video": "https://www.facebook.com/reel/2060664811454671/",
      "image": "assets/stills/energy-and-health.jpg",
      "ar": {
        "title": "طاقة وصحة لكل الناس",
        "brand": "الجعدي للتجارة",
        "company": "روائع ميديا",
        "role": "منتج"
      }
    },
    {
      "slug": "kamaria-ghee",
      "title": "Kamaria Ghee",
      "brand": "Kamaria",
      "company": "Shibrain",
      "role": "Production Manager",
      "year": "2025",
      "category": "commercials",
      "video": "https://youtu.be/VchkmIm5Q2Y",
      "ar": {
        "title": "سمن القمرية",
        "brand": "القمرية Kamaria",
        "company": "شبرين",
        "role": "مدير إنتاج"
      }
    },
    {
      "slug": "albakary-milk",
      "title": "Albakary Milk: From Dawn to Dusk",
      "brand": "Albakary Brand",
      "company": "Dot Notion",
      "role": "Assistant Director",
      "year": "2025",
      "category": "commercials",
      "video": "https://youtu.be/6VSgU-qgGBk",
      "ar": {
        "title": "من الصبح للمغيب حليب بقري افضل رفيق",
        "brand": "Albakary Brand",
        "company": "Dot Notion",
        "role": "مساعد مخرج"
      }
    },
    {
      "slug": "ramadan-yemen-mobile",
      "title": "Ramadan 2024",
      "brand": "Yemen Mobile",
      "company": "Fuse Media",
      "role": "Production Manager",
      "year": "2024",
      "category": "commercials",
      "video": "https://youtu.be/e0XkE_5eXVc",
      "ar": {
        "title": "رمضان 2024 يمن موبايل",
        "brand": "يمن موبايل",
        "company": "Fuse Media",
        "role": "مدير إنتاج"
      }
    },
    {
      "slug": "eid-al-adha-yemen-mobile",
      "title": "Eid Al-Adha Campaign",
      "brand": "Yemen Mobile",
      "company": "Pixo",
      "role": "Production Manager",
      "year": "2024",
      "category": "commercials",
      "video": "https://youtu.be/axgc0QciXuw",
      "ar": {
        "title": "إعلان عيد الأضحى",
        "brand": "يمن موبايل",
        "company": "Pixo",
        "role": "مدير إنتاج"
      }
    },
    {
      "slug": "no-queues",
      "title": "No Trips, No Queues",
      "brand": "Tadhamon Bank",
      "company": "Lamasat Advertising",
      "role": "Production Manager & Assistant Director",
      "year": "2024",
      "category": "commercials",
      "video": "https://youtu.be/2dDbP2n1rm8",
      "ar": {
        "title": "من غير مشاوير ولا تنتظر في طوابير",
        "brand": "بنك التضامن",
        "company": "Lamasat Advertising",
        "role": "مدير إنتاج ومساعد مخرج"
      }
    },
    {
      "slug": "sabafon-4g",
      "title": "Life Moves Faster with Sabafon 4G",
      "brand": "Sabafon",
      "company": "Pure Media",
      "role": "Line Producer",
      "year": "2024",
      "category": "commercials",
      "video": "https://youtu.be/4IkUZ4CufLQ",
      "ar": {
        "title": "عيش سريع وانسى التقطيع... مع فورجي من سبأفون",
        "brand": "سبأفون",
        "company": "Pure Media",
        "role": "منتج تنفيذي ميداني"
      }
    },
    {
      "slug": "lega-soap",
      "title": "LEGA Soap: Cleanliness and Savings",
      "brand": "LEGA",
      "company": "Dot Notion",
      "role": "Line Producer",
      "year": "2024",
      "category": "commercials",
      "video": "https://youtu.be/wvDQP94o2QY",
      "ar": {
        "title": "صابون LEGA ملك النظافة والتوفير",
        "brand": "ليجا - LEGA",
        "company": "Dot Notion",
        "role": "منتج تنفيذي ميداني"
      }
    },
    {
      "slug": "nass-video",
      "title": "Nass",
      "brand": "Nass",
      "company": "Al Bakt",
      "role": "Assistant Director",
      "year": "2024",
      "category": "commercials",
      "video": "https://www.facebook.com/nassye.co/videos/531473596723681/",
      "image": "assets/stills/nass-video.jpg",
      "ar": {
        "title": "ناس",
        "brand": "ناس",
        "company": "الباكت",
        "role": "مساعد مخرج"
      }
    },
    {
      "slug": "hello-eid",
      "title": "Hello, Eid!",
      "brand": "Yemen Mobile",
      "company": "Meem Graphics",
      "role": "Production Manager",
      "year": "2023",
      "category": "commercials",
      "video": "https://youtu.be/8jNc3Mw6pdY",
      "ar": {
        "title": "ألو ألو يا عيد",
        "brand": "يمن موبايل",
        "company": "ميم جيرافيكس",
        "role": "مدير إنتاج"
      }
    },
    {
      "slug": "hajara",
      "title": "Hajara wa Ya Bajra",
      "brand": "Yemen Kuwait Bank and Yemen Kuwait Islamic Bank",
      "company": "Lamasat Advertising",
      "role": "Line Producer",
      "year": "2023",
      "category": "commercials",
      "video": "https://youtu.be/Ctgyo48xDFo",
      "ar": {
        "title": "حجرة ويابجره",
        "brand": "بنك اليمن والكويت وبنك اليمن والكويت الإسلامي",
        "company": "Lamasat Advertising",
        "role": "منتج تنفيذي ميداني"
      }
    },
    {
      "slug": "today-is-eid",
      "title": "Today Is Eid",
      "brand": "Al Kuraimi Islamic Microfinance Bank",
      "company": "",
      "role": "Line Producer",
      "year": "2023",
      "category": "commercials",
      "video": "https://youtu.be/HbeE_rafbOw",
      "ar": {
        "title": "اليوم عيد",
        "brand": "بنك الكريمي للتمويل الأصغر الإسلامي",
        "company": "",
        "role": "منتج تنفيذي ميداني"
      }
    },
    {
      "slug": "wahed-plans",
      "title": "Wahed Plans Campaign",
      "brand": "Sabafon",
      "company": "Pure Media",
      "role": "Line Producer",
      "year": "2023",
      "category": "commercials",
      "video": "https://youtu.be/Fxg_aevaPwg",
      "ar": {
        "title": "إعلان باقات واحد",
        "brand": "سبأفون",
        "company": "Pure Media",
        "role": "منتج تنفيذي ميداني"
      }
    },
    {
      "slug": "above-circumstances",
      "title": "Rise Above the Odds",
      "brand": "Tadhamon Bank",
      "company": "Lamasat Advertising",
      "role": "Line Producer",
      "year": "2022",
      "category": "commercials",
      "video": "https://youtu.be/qmbpxzKOMKg",
      "ar": {
        "title": "انت فوق الظروف",
        "brand": "بنك التضامن",
        "company": "Lamasat Advertising",
        "role": "منتج تنفيذي ميداني"
      }
    },
    {
      "slug": "fasting-with-purpose",
      "title": "Fasting with Purpose",
      "brand": "TeleYemen",
      "company": "Media Max",
      "role": "Production Manager",
      "year": "2022",
      "category": "commercials",
      "video": "https://youtu.be/YKyzPE4LolU",
      "ar": {
        "title": "لتصوم جوارحنا",
        "brand": "TELYEMEN",
        "company": "ميديا ماكس",
        "role": "مدير إنتاج"
      }
    }
  ]
};
