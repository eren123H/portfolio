// Verified against the supplied CV and eren123H/portfolio.
export const profile = {
  name: "Eren Uçar",
  location: "İstanbul, Türkiye",
  focusAreas: ["IT", "Yazılım Geliştirme", "Veri Analizi"],
  summary:
    "2026 Nişantaşı Üniversitesi Yönetim Bilişim Sistemleri mezunuyum. Kurumsal IT stajımda destek süreçleri için web tabanlı Help Desk sistemi geliştirdim. Python, SQL, web teknolojileri ve veri analizi alanlarında öğrendiklerimi gerçek problemlere uygulamaya odaklanıyorum.",
  education: {
    university: "Nişantaşı Üniversitesi",
    degree: "Yönetim Bilişim Sistemleri · Lisans",
    years: "2022–2026",
  },
  language: "İngilizce · B1",
  resume: "./resume/Eren_Ucar_CV.pdf",
  resumePreview: "./resume/cv-preview.webp",
  links: [
    { label: "GitHub", href: "https://github.com/eren123H" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/eren-u%C3%A7ar-0a340024a/",
    },
    { label: "E-posta", href: "mailto:bartineren34@gmail.com" },
  ],
} as const;

export const experiences = [
  {
    company: "Honest Holding",
    role: "Bilgi Teknolojileri Stajyeri",
    year: "2026",
    details: [
      "Kurumsal IT destek süreçleri için Help Desk sistemi geliştirip şirket içi kullanıma sundum.",
      "Sistem/ağ altyapısı, kurumsal yazılımlar ve teknik destek süreçlerinde deneyim kazandım.",
    ],
  },
  {
    company: "SCA Social",
    role: "Proje Yönetimi Stajyeri",
    year: "2025",
    details: [
      "AI destekli teklif ve otomatik yanıt sistemi fikri için kapsam, paydaşlar, riskler ve kilometre taşlarını içeren proje başlatma belgesi hazırladım.",
      "Görevleri, sorumluları ve süreleri Gantt şemasında planladım; organizasyon ve iş süreçlerini belgeledim.",
      "Park doluluk problemi için AI/veri bilimi çözüm önerisi ve bilişim hukuku araştırması hazırladım.",
    ],
  },
] as const;

export const projects = [
  {
    id: "ai-workforce",
    title: "AI Workforce",
    category: "E-ticaret · Full-stack",
    summary:
      "Küçük mağazalar için e-ticaret paneli. Satış panosu, sipariş takibi, satış hızına göre stok uyarısı ve Gemini ile ürün metni yazan bir SEO aracı içeriyor. Yapay zekâ metinleri kodla kontrol edilip kullanıcı onayına sunuluyor. Örnek verili mağaza hesap açmadan gezilebiliyor.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Gemini API",
      "Tailwind CSS",
    ],
    demo: "https://ai-workforce-two-ashy.vercel.app",
    image: "./projects/ai-workforce.webp",
    imageAlt:
      "AI Workforce satış panosu: ciro, sipariş sayısı ve günlük ciro grafiği",
    imageCaption: "Örnek mağazanın satış panosu",
  },
  {
    id: "randevu-defteri",
    title: "Randevu Defteri",
    category: "Berber randevusu · Full-stack",
    summary:
      "Berberler için telefonda da çalışan randevu ve kasa defteri. Gün, hafta ve ay takvimi, boş saat önerisi, nakit ve veresiye takibi, yazarak ya da konuşarak randevu ekleme içeriyor. Kayıtlar satır bazlı erişim kurallarıyla korunuyor. Hazır verili deneme hesabıyla gezilebiliyor.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL / RLS",
      "Playwright",
    ],
    demo: "https://randevu-defteri-smoky.vercel.app",
    image: "./projects/randevu-defteri.webp",
    imageAlt:
      "Randevu Defteri hafta takvimi: günlere dağılmış saç ve sakal randevuları",
    imageCaption: "Örnek verili hafta takvimi",
  },
  {
    id: "sini-qr-menu",
    title: "Sini QR Menü",
    category: "Restoran · Full-stack",
    summary:
      "Restoranlar için QR menü ve sipariş sistemi. Müşteri masadaki kodu okutup üç dilde menüyü geziyor, alerjene göre süzüyor ve sipariş veriyor; sipariş mutfak ekranına düşüyor. Menü, masa ve rapor yönetimi panelden yapılıyor. Panel, örnek verili salt okunur deneme hesabıyla gezilebiliyor.",
    technologies: ["Preact", "Vite", "Supabase", "PostgreSQL", "Playwright"],
    demo: "https://sini-qr-menu.vercel.app/?demo",
    image: "./projects/sini-qr-menu.webp",
    imageAlt:
      "Sini QR Menü açılış ekranı: mavi pötikare örtü üzerinde yemek tabaklarıyla dolu dönen sini",
    imageCaption: "Kaydırdıkça dönen açılış ekranı",
  },
  {
    id: "helpdesk",
    title: "IT Help Desk System",
    category: "Kurumsal IT · Full-stack",
    summary:
      "Honest Holding IT stajımda şirket içi kullanım için geliştirdiğim destek sistemi. Rol bazlı erişim, talep atama ve takip, dosya ekleri, bildirimler ve iç notlar; SLA, CSAT ve iş yükü raporları içeriyor.",
    technologies: [
      "React / Vite",
      "Node.js / Express",
      "SQLite",
      "JWT",
      "bcrypt",
    ],
    repository: "https://github.com/eren123H/it-helpdesk",
    image: "./projects/helpdesk.webp",
    imageAlt: "IT Help Desk uygulamasının giriş ekranı",
    imageCaption: "Uygulama ekranı",
  },
  {
    id: "national-team",
    title: "Milli Takımın 635 Maçı",
    category: "Veri analizi · SQL",
    summary:
      "A Milli Takım’ın 1923-2024 arasındaki 635 maçını SQL ile inceleyen etkileşimli site. İç saha avantajı, rakip gücüne göre teknik direktörler ve en iyi dönemler gibi soruları cevaplıyor; her grafiğin altında onu üreten SQL sorgusu var. Excel’de yaptığımız ekip çalışmasından yola çıktım.",
    technologies: ["Python / pandas", "SQL / DuckDB", "TypeScript", "Vite"],
    demo: "https://eren123h.github.io/milli-takim-635/",
    image: "./projects/milli-takim.webp",
    imageAlt:
      "Milli takımın 635 maçını galibiyet ve mağlubiyet çizgileriyle gösteren şerit grafik",
    imageCaption: "Her çizgi bir maç",
  },
  {
    id: "payroll",
    title: "Personel Maaş Takip Sistemi",
    category: "Web uygulaması · Veritabanı",
    summary:
      "Personel ve maaş kaydı oluşturma/güncelleme, bölüm bazlı personel listeleme, iletişim raporu ve yıllık maaş grafiği içeren veritabanı bağlantılı web uygulaması.",
    technologies: ["ASP.NET Web Forms", "C#", "SQL Server"],
    repository: "https://github.com/eren123H/Personel-Maas-Takip",
    image: "./projects/personel.webp",
    imageAlt:
      "Personel Maaş Takip uygulamasının kullanıcı kılavuzundan ana ekran",
    imageCaption: "Kullanıcı kılavuzundan ekran",
  },
] as const;

/** Where a project card leads: the live demo if there is one, else the repository. */
export function projectLink(project: (typeof projects)[number]) {
  return "demo" in project
    ? { href: project.demo, label: "Canlı demoyu aç" }
    : { href: project.repository, label: "GitHub’da incele" };
}

export const skillGroups = [
  {
    title: "Yazılım ve web",
    skills: [
      "JavaScript",
      "C#",
      "React",
      "Node.js",
      "Express",
      "ASP.NET Web Forms",
      "HTML / CSS",
    ],
    evidence: "Help Desk ve Personel Maaş Takip uygulamaları.",
  },
  {
    title: "Veri ve veritabanı",
    skills: [
      "Python",
      "SQL",
      "Pandas",
      "Scikit-learn",
      "Excel",
      "SQLite",
      "SQL Server",
      "Veritabanı tasarımı",
    ],
    evidence: "Milli Takım veri analizi, Help Desk ve Personel Maaş Takip veritabanları.",
  },
  {
    title: "IT ve proje süreçleri",
    skills: [
      "Teknik destek",
      "Temel ağ/sistem bilgisi",
      "Gantt",
      "Proje başlatma belgesi",
      "Dokümantasyon",
    ],
    evidence: "Honest Holding ve SCA Social stajları.",
  },
  {
    title: "Geliştirme araçları",
    skills: ["Git / GitHub", "VS Code", "Visual Studio", "Jupyter"],
    evidence: "Web uygulamaları, veri analizi ve notebook çalışmaları.",
  },
] as const;
