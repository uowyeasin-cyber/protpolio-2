// Premium showcase pages, one per project, at /projects/<slug>/.
// Build them with: node tools/build-project-pages.mjs
// The same list is exported to /projects/projects.json so another site
// (for example an agency website) can pull these projects in.
//
// Shape of each entry:
//   slug     URL part: /projects/<slug>/
//   stage    "ready" = complete, sold from its page (Buy button, what you get);
//            "progress" = still being built, shown as a preview with no Buy button
//   n        project name
//   accent   colour used on the page and the cover
//   frame    "phone" or "browser": which device frame holds the live demo
//   demo     address of the runnable demo (inside this site, or an outside live app)
//   external true when the demo is another site: it loads only after a tap
//   shot     screenshot in img/ used inside the cover
//   tags     tech stack chips
//   en / bn  the same text in English and Bangla:
//            kicker, title, em (highlighted end of the title), lead, status,
//            feats [[icon, title, text]...], built [line...], cta [title, text]
//   links    {live, gh, more:[label, href]}
//   buyHref  optional: where "Buy this" goes (default: WhatsApp)
//   agencyProduct  optional: slug of the same product on the agency site
//            (AGENCY_URL/products/<slug>), shown as "Buy this ready-made"
// Agency website (Averroes Solutions), where ready-made products are sold.
const AGENCY_URL = "https://averroessolutions.vercel.app";

const SHOWCASE = [
  {slug:"amalnama",stage:"ready",n:"Amalnama",accent:"#2FBF8F",frame:"phone",demo:"https://uowyeasin-cyber.github.io/AmalnamaForever/",external:true,shot:"dev-amalnama.webp",
   tags:["PWA","Vanilla JS","Gemini AI","Web Push","6 languages"],
   links:{live:["Install Amalnama","https://uowyeasin-cyber.github.io/AmalnamaForever/"],gh:"AmalnamaForever"},
   en:{kicker:"Flagship app · Averroes AI",title:"Your daily record of",em:"good deeds.",
     lead:"A free, ad-free Islamic companion app: prayer times, the full Quran, authentic hadith, an AI mufti, Qibla, a hifz tracker and family budgets, in one installable app.",
     status:"Live · free for everyone · installable on any phone",
     feats:[["🕌","Prayer times & azan","Accurate times for your location, azan alerts and a countdown to the next prayer."],["📖","Quran & hadith","All 114 surahs and the six authentic hadith collections, readable offline."],["🤖","AI mufti","Ask a question and get an answer with Quran and hadith references."],["💬","Chats & calls","WhatsApp-style chats, groups and group calls that ring even when the app is closed."],["💰","Halal finance","A family budget planner and a zakat calculator."],["🧠","Hifz & routine","Track memorisation and build a daily routine of good habits."]],
     built:["Installable PWA in vanilla JavaScript with no build step","AI answers through Gemini (Firebase AI Logic)","Web Push for calls and reminders","GitHub Actions run checks and refresh the video feed every 6 hours","Six languages"],
     cta:["Want an app like Amalnama?","I build installable, offline-first apps for communities, mosques, schools and businesses."]},
   bn:{kicker:"ফ্ল্যাগশিপ অ্যাপ · Averroes AI",title:"আপনার প্রতিদিনের",em:"আমলের হিসাব।",
     lead:"ফ্রি, বিজ্ঞাপন ছাড়া একটি ইসলামিক অ্যাপ: নামাজের সময়, পুরো কুরআন, সহিহ হাদিস, AI মুফতি, কিবলা, হিফজ ট্র্যাকার আর পরিবারের বাজেট, সব এক অ্যাপে।",
     status:"লাইভ · সবার জন্য ফ্রি · যেকোনো ফোনে ইনস্টল করা যায়",
     feats:[["🕌","নামাজের সময় ও আজান","আপনার এলাকার সঠিক সময়, আজানের অ্যালার্ট আর পরের নামাজের কাউন্টডাউন।"],["📖","কুরআন ও হাদিস","১১৪টি সূরা আর ছয়টি সহিহ হাদিস গ্রন্থ, ইন্টারনেট ছাড়াও পড়া যায়।"],["🤖","AI মুফতি","প্রশ্ন করুন, কুরআন-হাদিসের রেফারেন্সসহ উত্তর পান।"],["💬","চ্যাট ও কল","হোয়াটসঅ্যাপের মতো চ্যাট, গ্রুপ আর গ্রুপ কল, অ্যাপ বন্ধ থাকলেও রিং হয়।"],["💰","হালাল ফাইন্যান্স","পরিবারের বাজেট প্ল্যানার আর যাকাত ক্যালকুলেটর।"],["🧠","হিফজ ও রুটিন","মুখস্থের অগ্রগতি আর প্রতিদিনের ভালো অভ্যাসের রুটিন।"]],
     built:["ভ্যানিলা জাভাস্ক্রিপ্টে বানানো ইনস্টলযোগ্য PWA, কোনো বিল্ড স্টেপ নেই","Gemini (Firebase AI Logic) দিয়ে AI উত্তর","কল ও রিমাইন্ডারের জন্য Web Push","GitHub Actions প্রতি ৬ ঘণ্টায় চেক চালায় ও ভিডিও ফিড আপডেট করে","ছয়টি ভাষা"],
     cta:["Amalnama-র মতো একটি অ্যাপ চান?","কমিউনিটি, মসজিদ, স্কুল আর ব্যবসার জন্য অফলাইনেও চলে এমন অ্যাপ বানিয়ে দিই।"]}},

  {slug:"averroes-code",stage:"ready",n:"Averroes Code",accent:"#8B7CFF",frame:"browser",demo:"https://uowyeasin-cyber.github.io/averroes-code/",external:true,shot:"dev-averroes-code.webp",
   tags:["C · C++ · Python · Java","JS · TS","Pyodide","WebAssembly","Offline"],
   links:{live:["Download Averroes Code","https://uowyeasin-cyber.github.io/averroes-code/"],gh:"uowyeasin-cyber.github.io"},
   en:{kicker:"Desktop & mobile app · Averroes AI",title:"Write, run and learn code.",em:"Even offline.",
     lead:"A free code editor and compiler that works without internet on Windows, Mac, Linux and phones, with 23 video courses in English, Bangla, Hindi and Arabic.",
     status:"Live · free · Windows, Mac, Linux and mobile",
     feats:[["⚡","8 languages, offline","C, C++, Python, Java, JavaScript, TypeScript, HTML and CSS run without internet."],["🎓","23 video courses","From HTML to AI, cloud and DSA, in four languages."],["🧩","Unlimited practice","Practice problems that check your answer instantly."],["🏆","Contests & certificates","Live contests, medals and certificates anyone can verify."]],
     built:["Python runs in the browser through Pyodide (WebAssembly)","C++ and JavaScript run in web workers","One codebase for desktop and phone","Certificates with public verification"],
     cta:["Need a learning platform or an online tool?","I build course platforms, coding tools and web apps that work offline."]},
   bn:{kicker:"ডেস্কটপ ও মোবাইল অ্যাপ · Averroes AI",title:"কোড লিখুন, চালান, শিখুন।",em:"ইন্টারনেট ছাড়াও।",
     lead:"ফ্রি কোড এডিটর ও কম্পাইলার, উইন্ডোজ, ম্যাক, লিনাক্স আর ফোনে ইন্টারনেট ছাড়াই চলে। সাথে ইংরেজি, বাংলা, হিন্দি ও আরবিতে ২৩টি ভিডিও কোর্স।",
     status:"লাইভ · ফ্রি · উইন্ডোজ, ম্যাক, লিনাক্স ও মোবাইল",
     feats:[["⚡","৮টি ভাষা, অফলাইনে","C, C++, Python, Java, JavaScript, TypeScript, HTML ও CSS ইন্টারনেট ছাড়াই চলে।"],["🎓","২৩টি ভিডিও কোর্স","HTML থেকে AI, ক্লাউড আর DSA, চার ভাষায়।"],["🧩","অসীম অনুশীলন","প্র্যাকটিস প্রবলেম, উত্তর সাথে সাথে চেক হয়।"],["🏆","কনটেস্ট ও সার্টিফিকেট","লাইভ কনটেস্ট, মেডেল আর যাচাইযোগ্য সার্টিফিকেট।"]],
     built:["Pyodide (WebAssembly) দিয়ে ব্রাউজারেই Python চলে","C++ ও JavaScript চলে ওয়েব ওয়ার্কারে","ডেস্কটপ আর ফোনের জন্য একটাই কোডবেস","পাবলিক যাচাইসহ সার্টিফিকেট"],
     cta:["লার্নিং প্ল্যাটফর্ম বা অনলাইন টুল দরকার?","কোর্স প্ল্যাটফর্ম, কোডিং টুল আর অফলাইনে চলা ওয়েব অ্যাপ বানিয়ে দিই।"]}},

  {slug:"sunnah-store",agencyProduct:"ecommerce-studio",stage:"ready",buyHref:"/ecommerce-studio/",n:"Sunnah Store",accent:"#E8B04A",frame:"browser",demo:"https://sunnahstore.vercel.app/",external:true,shot:"dev-sunnah.webp",
   tags:["Next.js 16","Prisma 6","PostgreSQL","Stripe · PayPal · SSLCommerz"],
   links:{live:["Visit Sunnah Store","https://sunnahstore.vercel.app/"],gh:"sunnah-store",more:["Buy this store app: E-commerce Studio","/ecommerce-studio/"]},
   en:{kicker:"Full-stack e-commerce · live",title:"A complete online shop,",em:"ready to sell.",
     lead:"A storefront and an admin panel. Customers pay by card, PayPal, bKash, Nagad or cash on delivery, and every order is booked with a courier automatically.",
     status:"Live · taking real orders",
     feats:[["🛍️","Storefront & admin","A fast shop plus a full admin panel for products, orders, offers and reports."],["💳","Every way to pay","Stripe cards and FPX, PayPal and SSLCommerz (bKash, Nagad), confirmed on the server."],["🚚","Courier on autopilot","Steadfast booking and tracking in Bangladesh, Ship24 everywhere else, with email updates."],["🌍","Four languages","English, Bangla, Hindi and right-to-left Arabic."],["📈","Grow sales","Reviews, offers, ads, social campaigns, store credit and product view analytics."]],
     built:["Next.js App Router with cached catalogue reads","Prisma 6 on PostgreSQL, 9 migrations","Orders marked paid only after server-side confirmation","A cron job emails customers tracking updates"],
     cta:["Want a store like this?","Buy the same app as E-commerce Studio, with 12 one-click themes, or get a custom store built."]},
   bn:{kicker:"ফুল-স্ট্যাক ই-কমার্স · লাইভ",title:"একটি পূর্ণাঙ্গ অনলাইন শপ,",em:"বিক্রির জন্য তৈরি।",
     lead:"স্টোরফ্রন্ট আর অ্যাডমিন প্যানেল। গ্রাহক কার্ড, PayPal, বিকাশ, নগদ বা ক্যাশ অন ডেলিভারিতে দিতে পারে, আর প্রতিটি অর্ডার নিজে থেকেই কুরিয়ারে বুক হয়।",
     status:"লাইভ · আসল অর্ডার নিচ্ছে",
     feats:[["🛍️","শপ ও অ্যাডমিন","দ্রুত শপ আর প্রোডাক্ট, অর্ডার, অফার ও রিপোর্টের পুরো অ্যাডমিন প্যানেল।"],["💳","সব পেমেন্ট","Stripe কার্ড ও FPX, PayPal আর SSLCommerz (বিকাশ, নগদ), সার্ভারে নিশ্চিত হয়।"],["🚚","অটো কুরিয়ার","বাংলাদেশে Steadfast বুকিং ও ট্র্যাকিং, বাকি দেশে Ship24, ইমেইলে আপডেট।"],["🌍","চার ভাষা","ইংরেজি, বাংলা, হিন্দি আর ডান-থেকে-বাম আরবি।"],["📈","বিক্রি বাড়ান","রিভিউ, অফার, বিজ্ঞাপন, সোশ্যাল ক্যাম্পেইন, স্টোর ক্রেডিট আর অ্যানালিটিক্স।"]],
     built:["Next.js App Router, ক্যাশ করা ক্যাটালগ","PostgreSQL-এ Prisma 6, ৯টি মাইগ্রেশন","সার্ভারে নিশ্চিত হওয়ার পরই অর্ডার পেইড হয়","ক্রন জব গ্রাহককে ট্র্যাকিং ইমেইল পাঠায়"],
     cta:["এমন একটি স্টোর চান?","ই-কমার্স স্টুডিও (E-commerce Studio) হিসেবে একই অ্যাপ ১২টি থিমসহ কিনুন, অথবা কাস্টম স্টোর বানিয়ে নিন।"]}},

  {slug:"ai-agent-front-desk",agencyProduct:"ai-front-desk",stage:"progress",n:"AI Agent Front Desk",accent:"#22C3E6",frame:"browser",demo:"/demo/ai-agent.html",shot:"dev-ai-agent.webp",
   tags:["AI agent","Tool calling","WhatsApp","Automation"],
   links:{live:["Open full screen","/demo/ai-agent.html"]},
   en:{kicker:"AI agents & automation · live prototype",title:"An AI that runs",em:"your front desk.",
     lead:"It answers questions, books tables, takes delivery orders, tracks riders and hands angry customers to a manager, while a live panel shows every step and tool it uses.",
     status:"In progress · working prototype, try it here",
     feats:[["🗓️","Books and orders","Fills booking details over several messages, one short question at a time."],["🛠️","Uses real tools","Availability, bookings, orders, payment links, courier tracking and Google Sheets."],["🙋","Knows when to hand over","Passes complaints or unsure cases to a person instead of guessing."],["🌐","English and Bangla","Replies in the customer's language."],["⚙️","Six automations","Booking reminders, missed-call replies, nightly reports, review alerts, stock reorders and CRM leads."]],
     built:["Intent detection and slot filling","Tool calls shown step by step in a live panel","Human handover rules","Ready to connect to WhatsApp, Sheets and a CRM"],
     cta:["Want an AI agent for your business?","Restaurants, shops, clinics and agencies: I build agents that answer, book and follow up for you."]},
   bn:{kicker:"AI এজেন্ট ও অটোমেশন · লাইভ প্রোটোটাইপ",title:"একটি AI যে চালায়",em:"আপনার ফ্রন্ট ডেস্ক।",
     lead:"প্রশ্নের উত্তর দেয়, টেবিল বুক করে, ডেলিভারি অর্ডার নেয়, রাইডার ট্র্যাক করে আর রাগী গ্রাহককে ম্যানেজারের কাছে দেয়। লাইভ প্যানেলে প্রতিটি ধাপ দেখা যায়।",
     status:"কাজ চলছে · চালু প্রোটোটাইপ, এখানেই দেখুন",
     feats:[["🗓️","বুকিং ও অর্ডার","কয়েকটি মেসেজে, একবারে একটি ছোট প্রশ্ন করে বুকিংয়ের তথ্য নেয়।"],["🛠️","আসল টুল ব্যবহার করে","খালি টেবিল, বুকিং, অর্ডার, পেমেন্ট লিংক, কুরিয়ার ট্র্যাকিং আর Google Sheets।"],["🙋","কখন মানুষকে দিতে হয় জানে","অভিযোগ বা অনিশ্চিত হলে আন্দাজ না করে মানুষের কাছে দেয়।"],["🌐","ইংরেজি ও বাংলা","গ্রাহকের ভাষায় উত্তর দেয়।"],["⚙️","ছয়টি অটোমেশন","বুকিং রিমাইন্ডার, মিসড কলের উত্তর, রাতের রিপোর্ট, রিভিউ অ্যালার্ট, স্টক অর্ডার আর CRM লিড।"]],
     built:["ইনটেন্ট বোঝা আর তথ্য সংগ্রহ","লাইভ প্যানেলে ধাপে ধাপে টুল কল","মানুষের কাছে হস্তান্তরের নিয়ম","হোয়াটসঅ্যাপ, Sheets আর CRM-এর সাথে যুক্ত করার জন্য তৈরি"],
     cta:["আপনার ব্যবসার জন্য AI এজেন্ট চান?","রেস্টুরেন্ট, দোকান, ক্লিনিক আর এজেন্সির জন্য এমন এজেন্ট বানিয়ে দিই যে উত্তর দেয়, বুক করে আর ফলো-আপ করে।"]}},

  {slug:"campus-islamic-society",stage:"progress",n:"Campus Islamic Society website",accent:"#D9A441",frame:"browser",demo:"/demo/campus-islamic-society.html",shot:"dev-cis.webp",
   tags:["Next.js 16","React 19","TypeScript","Tailwind 4"],
   links:{live:["Open full screen","/demo/campus-islamic-society.html"]},
   en:{kicker:"Next.js community site · live prototype",title:"A society website with",em:"a live prayer clock.",
     lead:"A starter website for a university Islamic society. The night-sky and brass theme reads as well after Maghrib as at noon.",
     status:"In progress · working prototype, try it here",
     feats:[["🕰️","Live prayer times","From JAKIM e-Solat, fetched on the server and refreshed every hour."],["⏳","Next-prayer countdown","With a 24-hour sky-colour timeline."],["🛟","Never blank","Falls back to sample times if the prayer API is down."],["📅","Events & committee","Values, upcoming events, committee and a WhatsApp join band."]],
     built:["Next.js 16 and React 19 with TypeScript","Tailwind 4 styling","All content edited from one site.ts file","Planned next: Supabase events and a page per event"],
     cta:["Need a website for your club, mosque or society?","Fast, readable sites that members actually use, with events and a join button."]},
   bn:{kicker:"Next.js কমিউনিটি সাইট · লাইভ প্রোটোটাইপ",title:"সোসাইটির ওয়েবসাইট,",em:"লাইভ নামাজের ঘড়িসহ।",
     lead:"বিশ্ববিদ্যালয়ের ইসলামিক সোসাইটির জন্য একটি স্টার্টার ওয়েবসাইট। রাতের আকাশ আর পিতলের থিম, মাগরিবের পরেও দুপুরের মতোই পড়া যায়।",
     status:"কাজ চলছে · চালু প্রোটোটাইপ, এখানেই দেখুন",
     feats:[["🕰️","লাইভ নামাজের সময়","JAKIM e-Solat থেকে সার্ভারে আনা, প্রতি ঘণ্টায় আপডেট।"],["⏳","পরের নামাজের কাউন্টডাউন","২৪ ঘণ্টার আকাশের রঙের টাইমলাইনসহ।"],["🛟","কখনো ফাঁকা না","API বন্ধ থাকলে নমুনা সময় দেখায়।"],["📅","ইভেন্ট ও কমিটি","মূল্যবোধ, আসন্ন ইভেন্ট, কমিটি আর হোয়াটসঅ্যাপে যোগ দেওয়ার অংশ।"]],
     built:["TypeScript সহ Next.js 16 ও React 19","Tailwind 4 স্টাইলিং","সব কনটেন্ট একটি site.ts ফাইল থেকে","পরের ধাপ: Supabase ইভেন্ট আর প্রতিটি ইভেন্টের পেজ"],
     cta:["ক্লাব, মসজিদ বা সোসাইটির ওয়েবসাইট দরকার?","দ্রুত, পড়তে সহজ সাইট, ইভেন্ট আর যোগ দেওয়ার বাটনসহ।"]}},

  {slug:"campusearn",stage:"progress",n:"CampusEarn",accent:"#5B8CFF",frame:"browser",demo:"/demo/campusearn.html",shot:"dev-campusearn.webp",
   tags:["Node.js","SQLite","Firestore","REST API"],
   links:{live:["Open full screen","/demo/campusearn.html"]},
   en:{kicker:"Full-stack marketplace · live prototype",title:"Part-time jobs for students,",em:"right on campus.",
     lead:"A student job marketplace that connects university students with flexible work on and around campus, with separate student, job-giver and admin workspaces.",
     status:"In progress · working prototype, try it here",
     feats:[["🎒","Student workspace","Profiles, job search, applications and earnings."],["🏢","Job-giver workspace","Post jobs, review applicants and pay."],["🛡️","Admin & verification","Verify students and employers, keep the market safe."],["📴","Works offline","A local copy keeps working when the server is down."]],
     built:["Dependency-free Node.js server with a small REST API","Related SQLite tables for profiles, jobs, applications, payments and verification","Optional Cloud Firestore as the main store, SQLite as a cache"],
     cta:["Have a marketplace idea?","Jobs, rentals, services or tutors: I build two-sided marketplaces with admin panels."]},
   bn:{kicker:"ফুল-স্ট্যাক মার্কেটপ্লেস · লাইভ প্রোটোটাইপ",title:"শিক্ষার্থীদের পার্ট-টাইম কাজ,",em:"ক্যাম্পাসেই।",
     lead:"বিশ্ববিদ্যালয়ের শিক্ষার্থীদের ক্যাম্পাসের ভেতরে ও আশেপাশে ফ্লেক্সিবল কাজের সাথে যুক্ত করে। শিক্ষার্থী, কাজদাতা আর অ্যাডমিনের আলাদা ওয়ার্কস্পেস।",
     status:"কাজ চলছে · চালু প্রোটোটাইপ, এখানেই দেখুন",
     feats:[["🎒","শিক্ষার্থীর অংশ","প্রোফাইল, কাজ খোঁজা, আবেদন আর আয়।"],["🏢","কাজদাতার অংশ","কাজ পোস্ট, আবেদন দেখা আর পেমেন্ট।"],["🛡️","অ্যাডমিন ও যাচাই","শিক্ষার্থী ও কাজদাতা যাচাই করে মার্কেট নিরাপদ রাখে।"],["📴","অফলাইনেও চলে","সার্ভার বন্ধ থাকলে লোকাল কপি দিয়ে চলে।"]],
     built:["কোনো ডিপেনডেন্সি ছাড়া Node.js সার্ভার ও ছোট REST API","প্রোফাইল, কাজ, আবেদন, পেমেন্ট ও যাচাইয়ের SQLite টেবিল","মূল স্টোর হিসেবে Cloud Firestore (ঐচ্ছিক), SQLite ক্যাশ"],
     cta:["মার্কেটপ্লেসের আইডিয়া আছে?","চাকরি, ভাড়া, সার্ভিস বা টিউটর: অ্যাডমিন প্যানেলসহ মার্কেটপ্লেস বানিয়ে দিই।"]}},

  {slug:"cloudeats",stage:"progress",n:"CloudEats",accent:"#FF8A3D",frame:"browser",demo:"/demo/cloudeats.html",shot:"dev-cloudeats.webp",
   tags:["Docker","MySQL","Redis","MongoDB","Express","Jest"],
   links:{live:["Open full screen","/demo/cloudeats.html"]},
   en:{kicker:"Cloud & DevOps · live demo",title:"From one server",em:"to microservices.",
     lead:"A food ordering platform split from one Express server into separate services, with a demo storefront, Nasi Lemak Paradise, in front of it.",
     status:"In progress · services being split out",
     feats:[["🧱","Separate services","User, menu and order services behind an Express API gateway with JWT checks."],["🗄️","Right database for each job","MySQL for users and menus, Redis for sessions, MongoDB for orders."],["🐳","One command to run","Docker Compose with healthchecks, named volumes and a private network."],["✅","Tested before every commit","A 13-case Jest suite and a Husky pre-commit hook."]],
     built:["Started as a monolith: Express, MySQL and bcrypt passwords","API gateway with JWT","Docker Compose for the whole stack","In progress: moving menu routes out of the monolith"],
     cta:["Is your app getting slow as it grows?","I split, containerise and test backends so they scale safely."]},
   bn:{kicker:"ক্লাউড ও DevOps · লাইভ ডেমো",title:"একটি সার্ভার থেকে",em:"মাইক্রোসার্ভিসে।",
     lead:"একটি ফুড অর্ডারিং প্ল্যাটফর্ম, একটি Express সার্ভার থেকে আলাদা আলাদা সার্ভিসে ভাগ করা। সামনে ডেমো শপ Nasi Lemak Paradise।",
     status:"কাজ চলছে · সার্ভিসগুলো আলাদা করা হচ্ছে",
     feats:[["🧱","আলাদা সার্ভিস","ইউজার, মেনু আর অর্ডার সার্ভিস, JWT চেকসহ Express API গেটওয়ের পেছনে।"],["🗄️","প্রতিটি কাজে সঠিক ডেটাবেস","ইউজার ও মেনুতে MySQL, সেশনে Redis, অর্ডারে MongoDB।"],["🐳","এক কমান্ডে চালু","হেলথচেক, ভলিউম আর প্রাইভেট নেটওয়ার্কসহ Docker Compose।"],["✅","প্রতি কমিটের আগে টেস্ট","১৩টি কেসের Jest টেস্ট আর Husky প্রি-কমিট হুক।"]],
     built:["শুরু মনোলিথ দিয়ে: Express, MySQL আর bcrypt পাসওয়ার্ড","JWT সহ API গেটওয়ে","পুরো স্ট্যাক Docker Compose-এ","চলছে: মেনু রাউট মনোলিথ থেকে সরানো"],
     cta:["অ্যাপ বড় হতে হতে ধীর হয়ে যাচ্ছে?","ব্যাকএন্ড ভাগ করে, কন্টেইনারে রেখে আর টেস্ট করে নিরাপদে বড় করি।"]}},

  {slug:"online-food-ordering",stage:"progress",n:"Online Food Ordering System",accent:"#FF6B5B",frame:"browser",demo:"/demo/food-ordering.html",shot:"dev-food-ordering.webp",
   tags:["Java","UML","OOSAD","Web frontend"],
   links:{live:["Open full screen","/demo/food-ordering.html"],gh:"OnlineFoodOrderingSystem"},
   en:{kicker:"University group project · live demo",title:"Food ordering,",em:"designed the right way.",
     lead:"A food ordering system analysed and designed the object-oriented way, with full UML documentation, a Java console app and a companion web frontend.",
     status:"University project · design and prototype",
     feats:[["📐","Full UML","Use case, class and sequence diagrams."],["☕","Java app","A console app built straight from the class model."],["🍔","Web frontend","Browse the menu, fill the cart and place an order."]],
     built:["Object-oriented analysis and design (OOSAD)","Java classes mapped one-to-one from the class diagram","A web frontend for customers"],
     cta:["Need software planned properly before it's built?","Requirements, UML and a working prototype, so there are no surprises later."]},
   bn:{kicker:"বিশ্ববিদ্যালয়ের গ্রুপ প্রজেক্ট · লাইভ ডেমো",title:"ফুড অর্ডারিং,",em:"সঠিক নিয়মে ডিজাইন করা।",
     lead:"অবজেক্ট-ওরিয়েন্টেড পদ্ধতিতে বিশ্লেষণ ও ডিজাইন করা ফুড অর্ডারিং সিস্টেম, পুরো UML ডকুমেন্টেশন, জাভা কনসোল অ্যাপ আর একটি ওয়েব ফ্রন্টএন্ডসহ।",
     status:"বিশ্ববিদ্যালয়ের প্রজেক্ট · ডিজাইন ও প্রোটোটাইপ",
     feats:[["📐","পুরো UML","ইউজ কেস, ক্লাস আর সিকোয়েন্স ডায়াগ্রাম।"],["☕","জাভা অ্যাপ","ক্লাস মডেল থেকে সরাসরি বানানো কনসোল অ্যাপ।"],["🍔","ওয়েব ফ্রন্টএন্ড","মেনু দেখা, কার্টে রাখা আর অর্ডার দেওয়া।"]],
     built:["অবজেক্ট-ওরিয়েন্টেড বিশ্লেষণ ও ডিজাইন (OOSAD)","ক্লাস ডায়াগ্রাম থেকে হুবহু জাভা ক্লাস","গ্রাহকের জন্য ওয়েব ফ্রন্টএন্ড"],
     cta:["বানানোর আগে সফটওয়্যারের সঠিক পরিকল্পনা দরকার?","রিকোয়ারমেন্ট, UML আর চালু প্রোটোটাইপ, যাতে পরে কোনো চমক না থাকে।"]}},

  {slug:"tic-tac-toe",agencyProduct:"tic-tac-toe-unbeatable-ai",stage:"ready",n:"Tic Tac Toe: Unbeatable AI",accent:"#FF5C8A",frame:"browser",demo:"/demo/tictactoe.html",shot:"demo-tictactoe.jpg",
   tags:["JavaScript","Minimax","CSS animation"],
   links:{live:["Play full screen","/demo/tictactoe.html"]},
   en:{kicker:"Browser game · playable",title:"An AI that",em:"never loses.",
     lead:"Tic Tac Toe against an AI you can't beat, so a draw earns points. Levels go on forever, with ranks from Rookie to Conqueror.",
     status:"Playable · no download",
     feats:[["🧠","Minimax AI","It always plays the best possible move."],["🏅","Endless levels","Points for draws and rank titles as you climb."],["🎨","Five themes","City, ocean, desert, snow and space, changing as you level up."],["🪶","One small file","A single HTML file with no libraries."]],
     built:["Minimax game-tree search","CSS animations for every theme","Vanilla JavaScript, no libraries"],
     cta:["Want a game for your brand or class?","Quiz games, promo games and learning games that run in any browser."]},
   bn:{kicker:"ব্রাউজার গেম · খেলা যায়",title:"একটি AI যে",em:"কখনো হারে না।",
     lead:"এমন AI-এর বিরুদ্ধে টিক ট্যাক টো যাকে হারানো যায় না, তাই ড্র করলেই পয়েন্ট। লেভেল শেষ হয় না, Rookie থেকে Conqueror পর্যন্ত র‍্যাংক।",
     status:"খেলা যায় · ডাউনলোড লাগে না",
     feats:[["🧠","মিনিম্যাক্স AI","সবসময় সেরা চালটাই দেয়।"],["🏅","অসীম লেভেল","ড্র করলে পয়েন্ট, উপরে উঠলে র‍্যাংক।"],["🎨","পাঁচটি থিম","শহর, সাগর, মরুভূমি, বরফ আর মহাকাশ, লেভেলের সাথে বদলায়।"],["🪶","একটি ছোট ফাইল","কোনো লাইব্রেরি ছাড়া একটি HTML ফাইল।"]],
     built:["মিনিম্যাক্স গেম-ট্রি সার্চ","প্রতিটি থিমে CSS অ্যানিমেশন","লাইব্রেরি ছাড়া ভ্যানিলা জাভাস্ক্রিপ্ট"],
     cta:["আপনার ব্র্যান্ড বা ক্লাসের জন্য গেম চান?","কুইজ, প্রোমো আর শেখার গেম, যেকোনো ব্রাউজারে চলে।"]}},

  {slug:"animated-login",agencyProduct:"animated-login-sign-up",stage:"ready",n:"Animated login & sign-up",accent:"#9B5CFF",frame:"browser",demo:"/demo/login.html",shot:"demo-login.jpg",
   tags:["HTML","CSS","JavaScript"],
   links:{live:["Open full screen","/demo/login.html"]},
   en:{kicker:"UI component · live demo",title:"A login screen people",em:"enjoy using.",
     lead:"A login and registration screen where a curved panel slides across to swap between the two forms.",
     status:"Complete · ready to use",
     feats:[["🎞️","Smooth slide","Pure CSS transitions with timed delays."],["🔘","One toggle","A single class change in JavaScript drives the whole animation."],["🔐","Ready to wire up","Social sign-in buttons and form validation."]],
     built:["HTML and CSS transitions","Tiny JavaScript, no libraries","Works on phones and desktops"],
     cta:["Want your app's screens to feel this polished?","UI/UX design and front-end build for apps, dashboards and sign-up flows."]},
   bn:{kicker:"UI কম্পোনেন্ট · লাইভ ডেমো",title:"এমন লগইন স্ক্রিন যা",em:"ব্যবহার করতে ভালো লাগে।",
     lead:"লগইন আর রেজিস্ট্রেশন স্ক্রিন, যেখানে একটি বাঁকা প্যানেল সরে গিয়ে দুই ফর্মের মধ্যে বদলায়।",
     status:"সম্পূর্ণ · ব্যবহারের জন্য তৈরি",
     feats:[["🎞️","মসৃণ স্লাইড","শুধু CSS ট্রানজিশন, সময় মিলিয়ে।"],["🔘","একটি টগল","জাভাস্ক্রিপ্টে একটি ক্লাস বদলেই পুরো অ্যানিমেশন।"],["🔐","যুক্ত করার জন্য তৈরি","সোশ্যাল সাইন-ইন বাটন আর ফর্ম যাচাই।"]],
     built:["HTML ও CSS ট্রানজিশন","খুব ছোট জাভাস্ক্রিপ্ট, লাইব্রেরি নেই","ফোন আর কম্পিউটারে চলে"],
     cta:["আপনার অ্যাপের স্ক্রিন এমন সুন্দর চান?","অ্যাপ, ড্যাশবোর্ড আর সাইন-আপের UI/UX ডিজাইন ও ফ্রন্টএন্ড।"]}},

  {slug:"portfolio-studio",agencyProduct:"portfolio-studio",stage:"ready",n:"Portfolio Studio",accent:"#5B8CFF",frame:"browser",demo:"/",shot:"dev-portfolio.webp",
   tags:["HTML","CSS","JavaScript","Vercel","Visual editor"],
   links:{live:["Open the live site","/"],gh:"protpolio-2"},
   en:{kicker:"Portfolio website · live",title:"A portfolio you can",em:"edit by clicking.",
     lead:"This site: light and dark themes, case studies, a printable résumé, a filterable work archive and a private editor so the owner can change anything without code.",
     status:"Live · the site you're on",
     feats:[["✏️","Click-to-edit","Change text, photos, colours and layout, then publish."],["🕘","Version history","Roll back any change."],["🖼️","Case studies","A page and gallery for each project."],["🔎","Search-ready","Open Graph, schema, sitemap and fast pages."]],
     built:["No framework and no build step","Four small Vercel functions and Vercel Blob","Hash-based pages with smooth transitions"],
     cta:["Want a portfolio like this one?","Your own domain, light and dark themes, case studies and a private editor. Ready in about a week."]},
   bn:{kicker:"পোর্টফোলিও ওয়েবসাইট · লাইভ",title:"এমন পোর্টফোলিও যা",em:"ক্লিক করেই এডিট করা যায়।",
     lead:"এই সাইটটাই: লাইট ও ডার্ক থিম, কেস স্টাডি, প্রিন্টযোগ্য রেজিউমে, ফিল্টার করা কাজের আর্কাইভ আর একটি প্রাইভেট এডিটর, কোড ছাড়াই সব বদলানো যায়।",
     status:"লাইভ · আপনি যে সাইটে আছেন",
     feats:[["✏️","ক্লিক করে এডিট","লেখা, ছবি, রং আর লেআউট বদলে পাবলিশ করুন।"],["🕘","ভার্সন হিস্ট্রি","যেকোনো পরিবর্তন ফিরিয়ে নিন।"],["🖼️","কেস স্টাডি","প্রতিটি প্রজেক্টের পেজ আর গ্যালারি।"],["🔎","সার্চের জন্য তৈরি","Open Graph, schema, sitemap আর দ্রুত পেজ।"]],
     built:["কোনো ফ্রেমওয়ার্ক বা বিল্ড স্টেপ নেই","চারটি ছোট Vercel ফাংশন আর Vercel Blob","মসৃণ ট্রানজিশনসহ হ্যাশ-ভিত্তিক পেজ"],
     cta:["এমন একটি পোর্টফোলিও চান?","নিজের ডোমেইন, লাইট ও ডার্ক থিম, কেস স্টাডি আর প্রাইভেট এডিটর। প্রায় এক সপ্তাহে তৈরি।"]}},
];

// Products that already have their own sales page. Listed on the /projects/ hub too.
const SHOWCASE_LINKED = [
  {n:"Easy Life",stage:"live",href:"https://github.com/uowyeasin-cyber/super-note/releases/latest/download/easy-life-beta.apk",accent:"#5B8CFF",shot:"dev-easy-life.webp",en:{kicker:"New app · Android",p:"Say it once, the AI does the rest: voice notes, reminders, money tracking and messages in Bangla and English."},bn:{kicker:"নতুন অ্যাপ · অ্যান্ড্রয়েড",p:"একবার বলুন, বাকিটা AI করবে: বাংলা ও ইংরেজিতে ভয়েস নোট, রিমাইন্ডার, টাকার হিসাব আর মেসেজ।"}},
  {n:"E-commerce Studio",stage:"ready",href:"/ecommerce-studio/",accent:"#E8B04A",shot:"dev-sunnah.webp",en:{kicker:"Ready-made store app",p:"The Sunnah Store app for your business: shop, admin panel, payments, couriers and 12 themes."},bn:{kicker:"রেডিমেড স্টোর অ্যাপ",p:"আপনার ব্যবসার জন্য Sunnah Store অ্যাপ: শপ, অ্যাডমিন, পেমেন্ট, কুরিয়ার আর ১২টি থিম।"}},
];

// Address of a project's showcase page, by its name in DEV (data/content.js), or "".
const SHOWCASE_ALIAS = {"This portfolio":"portfolio-studio","CloudEats: from monolith to microservices":"cloudeats"};
function showcasePage(name){
  const slug = SHOWCASE_ALIAS[name] || (SHOWCASE.find((p) => p.n === name) || {}).slug;
  return slug ? `/projects/${slug}/` : "";
}

// Agency product page for a DEV project (by its name in data/content.js), or "".
// Only finished projects that are for sale get one.
function agencyProductUrl(name){
  const slug = SHOWCASE_ALIAS[name] || (SHOWCASE.find((p) => p.n === name) || {}).slug;
  const p = SHOWCASE.find((x) => x.slug === slug);
  return p && p.agencyProduct && p.stage === "ready" ? `${AGENCY_URL}/products/${p.agencyProduct}` : "";
}
