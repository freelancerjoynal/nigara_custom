import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});
const prisma = new PrismaClient({ adapter });

const clients = [
  { slug:'ncw-001', imageUrl:'/client/1.png', sortOrder:1, nameEn:'Dining Partner', nameBn:'ডাইনিং পার্টনার', sectorEn:'Restaurant', sectorBn:'রেস্তোরাঁ', projectEn:'Table-ready branded water', projectBn:'টেবিলের জন্য ব্র্যান্ডেড পানি', labelEn:'Logo with warm accent', labelBn:'উষ্ণ অ্যাকসেন্টসহ লোগো', feedbackEn:'The bottles made our table setup feel instantly more premium.', feedbackBn:'বোতলগুলো আমাদের টেবিল সেটআপকে সঙ্গে সঙ্গে আরও প্রিমিয়াম দেখিয়েছে।', detailEn:'A clean restaurant label that keeps the brand visible from the first welcome to the last course.', detailBn:'একটি পরিচ্ছন্ন রেস্তোরাঁ লেবেল, যা প্রথম স্বাগত থেকে শেষ কোর্স পর্যন্ত ব্র্যান্ডকে দৃশ্যমান রাখে।' },
  { slug:'ncw-002', imageUrl:'/client/2.png', sortOrder:2, nameEn:'Hospitality Partner', nameBn:'হসপিটালিটি পার্টনার', sectorEn:'Hotel & Resort', sectorBn:'হোটেল ও রিসোর্ট', projectEn:'In-room welcome water', projectBn:'রুমের ওয়েলকাম ওয়াটার', labelEn:'Minimal gold detail', labelBn:'মিনিমাল গোল্ড ডিটেইল', feedbackEn:'The design matches our rooms and service perfectly.', feedbackBn:'ডিজাইনটি আমাদের রুম ও সার্ভিসের সাথে একদম মানানসই হয়েছে।', detailEn:'A refined bottle presentation for guest rooms, front desks and welcome amenities.', detailBn:'গেস্ট রুম, ফ্রন্ট ডেস্ক ও ওয়েলকাম অ্যামেনিটির জন্য একটি পরিপাটি বোতল উপস্থাপনা।' },
  { slug:'ncw-003', imageUrl:'/client/3.png', sortOrder:3, nameEn:'Café Partner', nameBn:'ক্যাফে পার্টনার', sectorEn:'Café & Beverage', sectorBn:'ক্যাফে ও বেভারেজ', projectEn:'Counter-side branded bottles', projectBn:'কাউন্টারের জন্য ব্র্যান্ডেড বোতল', labelEn:'Bold logo placement', labelBn:'বোল্ড লোগো প্লেসমেন্ট', feedbackEn:'Guests notice the label before they even open the bottle.', feedbackBn:'মেহমানরা বোতল খোলার আগেই লেবেলটি লক্ষ্য করেন।', detailEn:'A compact, high-contrast label built for busy counters and takeaway service.', detailBn:'ব্যস্ত কাউন্টার ও টেকঅ্যাওয়ে সার্ভিসের জন্য একটি কমপ্যাক্ট, হাই-কনট্রাস্ট লেবেল।' },
  { slug:'ncw-004', imageUrl:'/client/4.png', sortOrder:4, nameEn:'Corporate Partner', nameBn:'কর্পোরেট পার্টনার', sectorEn:'Corporate', sectorBn:'কর্পোরেট', projectEn:'Meeting room water', projectBn:'মিটিং রুমের পানি', labelEn:'Company colours', labelBn:'কোম্পানির রং', feedbackEn:'Our meeting rooms finally feel consistently branded.', feedbackBn:'আমাদের মিটিং রুমগুলো এখন সত্যিই সামঞ্জস্যপূর্ণভাবে ব্র্যান্ডেড মনে হয়।', detailEn:'A practical corporate bottle that turns everyday meetings into a polished brand touchpoint.', detailBn:'একটি ব্যবহারিক কর্পোরেট বোতল, যা দৈনন্দিন মিটিংকেও ব্র্যান্ডের পরিপাটি ছোঁয়া দেয়।' },
  { slug:'ncw-005', imageUrl:'/client/5.png', sortOrder:5, nameEn:'Event Partner', nameBn:'ইভেন্ট পার্টনার', sectorEn:'Event & Occasion', sectorBn:'ইভেন্ট ও অনুষ্ঠান', projectEn:'Celebration water bottles', projectBn:'উৎসবের জন্য ওয়াটার বোতল', labelEn:'Occasion-inspired artwork', labelBn:'অনুষ্ঠান-অনুযায়ী আর্টওয়ার্ক', feedbackEn:'The custom labels made the whole day feel personal.', feedbackBn:'কাস্টম লেবেলগুলো পুরো দিনটাকে আরও ব্যক্তিগত করে তুলেছে।', detailEn:"A memorable favour bottle designed around the event theme and the host's own identity.", detailBn:'ইভেন্টের থিম এবং আয়োজনকারীর পরিচয়ের চারপাশে তৈরি একটি স্মরণীয় ফেভার বোতল।' },
  { slug:'ncw-006', imageUrl:'/client/6.png', sortOrder:6, nameEn:'Boutique Stay', nameBn:'বুটিক স্টে', sectorEn:'Hospitality', sectorBn:'হসপিটালিটি', projectEn:'Boutique guest amenity', projectBn:'বুটিক গেস্ট অ্যামেনিটি', labelEn:'Soft neutral palette', labelBn:'সফট নিউট্রাল প্যালেট', feedbackEn:'Clean, elegant and exactly on brand.', feedbackBn:'পরিষ্কার, মার্জিত এবং একদম ব্র্যান্ডের সাথে মিলে গেছে।', detailEn:'A calm label treatment that complements boutique interiors without competing with them.', detailBn:'একটি শান্ত লেবেল ট্রিটমেন্ট, যা বুটিক ইন্টেরিয়রের সাথে প্রতিযোগিতা না করে বরং তাকে পূরণ করে।' },
  { slug:'ncw-007', imageUrl:'/client/7.png', sortOrder:7, nameEn:'Restaurant Group', nameBn:'রেস্তোরাঁ গ্রুপ', sectorEn:'Restaurant', sectorBn:'রেস্তোরাঁ', projectEn:'Multi-location water branding', projectBn:'একাধিক লোকেশনের ওয়াটার ব্র্যান্ডিং', labelEn:'Consistent group identity', labelBn:'সামঞ্জস্যপূর্ণ গ্রুপ পরিচয়', feedbackEn:'Every detail looked considered and professional.', feedbackBn:'প্রতিটি detallই পরিকল্পিত এবং পেশাদার মনে হয়েছে।', detailEn:'One unified bottle design rolled out across multiple dining locations.', detailBn:'একাধিক ডাইনিং লোকেশনে একই সমন্বিত বোতল ডিজাইন ব্যবহার করা হয়েছে।' },
  { slug:'ncw-008', imageUrl:'/client/8.png', sortOrder:8, nameEn:'Office Partner', nameBn:'অফিস পার্টনার', sectorEn:'Corporate', sectorBn:'কর্পোরেট', projectEn:'Client meeting presentation', projectBn:'ক্লায়েন্ট মিটিং উপস্থাপনা', labelEn:'Sharp typography', labelBn:'শার্প টাইপোগ্রাফি', feedbackEn:'A simple upgrade that clients actually remember.', feedbackBn:'একটি সহজ আপগ্রেড, যা ক্লায়েন্টরা সত্যিই মনে রাখে।', detailEn:'An understated bottle that adds quiet confidence to reception areas and client meetings.', detailBn:'একটি সহজবোধ্য বোতল, যা রিসেপশন এলাকা ও ক্লায়েন্ট মিটিংয়ে নীরব আত্মবিশ্বাস যোগ করে।' },
];

const services = [
  { number:'01', sortOrder:1, titleEn:'Restaurant Branding', titleBn:'রেস্তোরাঁ ব্র্যান্ডিং', descriptionEn:"Customized water bottles featuring your restaurant's logo and identity to create a professional dining experience.", descriptionBn:'আপনার রেস্তোরাঁর লোগো ও পরিচয় সম্বলিত কাস্টমাইজড পানির বোতল, যা একটি পেশাদার ডাইনিং অভিজ্ঞতা তৈরি করে।' },
  { number:'02', sortOrder:2, titleEn:'Hotel & Hospitality Branding', titleBn:'হোটেল ও আতিথেয়তা ব্র্যান্ডিং', descriptionEn:'Personalized bottled water solutions for hotels, resorts, and hospitality businesses.', descriptionBn:'হোটেল, রিসোর্ট এবং আতিথেয়তা ব্যবসার জন্য পার্সোনালাইজড বোতলজাত পানির সমাধান।' },
  { number:'03', sortOrder:3, titleEn:'Café & Beverage Business Branding', titleBn:'ক্যাফে ও বেভারেজ ব্র্যান্ডিং', descriptionEn:'Give your café a unique identity with customized branded water bottles.', descriptionBn:'কাস্টমাইজড ব্র্যান্ডেড পানির বোতলের মাধ্যমে আপনার ক্যাফেকে একটি আলাদা পরিচয় দিন।' },
  { number:'04', sortOrder:4, titleEn:'Corporate Branding', titleBn:'কর্পোরেট ব্র্যান্ডিং', descriptionEn:'Customized bottled water for offices, meetings, conferences, and corporate events.', descriptionBn:'অফিস, মিটিং, কনফারেন্স এবং কর্পোরেট ইভেন্টের জন্য কাস্টমাইজড বোতলজাত পানি।' },
  { number:'05', sortOrder:5, titleEn:'Event & Occasion Branding', titleBn:'ইভেন্ট ও অনুষ্ঠান ব্র্যান্ডিং', descriptionEn:'Personalized water bottles for weddings, parties, exhibitions, seminars, and special occasions.', descriptionBn:'বিয়ে, পার্টি, প্রদর্শনী, সেমিনার এবং বিশেষ অনুষ্ঠানের জন্য পার্সোনালাইজড পানির বোতল।' },
  { number:'06', sortOrder:6, titleEn:'Custom Label Design', titleBn:'কাস্টম লেবেল ডিজাইন', descriptionEn:'Customized labels featuring your business name, logo, brand colors, and other required information.', descriptionBn:'আপনার ব্যবসার নাম, লোগো, ব্র্যান্ডের রং এবং প্রয়োজনীয় তথ্যসহ কাস্টমাইজড লেবেল।' },
];

const products = [
  { sortOrder:1, titleEn:'Clear Bottle Look', titleBn:'ক্লিয়ার বোতলের লুক', noteEn:'Clean, minimal branding that fits any table setting.', noteBn:'পরিষ্কার, মিনিমাল ব্র্যান্ডিং যা যেকোনো টেবিল সেটিংয়ে মানায়।', imageUrl:'/pictures/1.jpeg', accent:'blue' },
  { sortOrder:2, titleEn:'Label-Focused Design', titleBn:'লেবেল-ফোকাসড ডিজাইন', noteEn:'Showcase your logo, colors and business message with clarity.', noteBn:'আপনার লোগো, রং এবং ব্যবসার বার্তা স্পষ্টভাবে তুলে ধরুন।', imageUrl:'/pictures/3.jpeg', accent:'gold' },
  { sortOrder:3, titleEn:'Event-Ready Bottles', titleBn:'ইভেন্ট-রেডি বোতল', noteEn:'Great for weddings, launches, corporate events and celebrations.', noteBn:'বিয়ে, লঞ্চ, কর্পোরেট ইভেন্ট এবং উদযাপনের জন্য দারুণ।', imageUrl:'/pictures/7.jpeg', accent:'mint' },
];

const posts = [
  { slug:'restaurants', sortOrder:1, imageUrl:'/pictures/reference/project-hotel.png', titleEn:'Restaurants', titleBn:'রেস্তোরাঁ', excerptEn:'Custom bottle branding that fits your space, service, and story.', excerptBn:'আপনার জায়গা, সার্ভিস এবং গল্পের সাথে মানানসই কাস্টম বোতল ব্র্যান্ডিং।', bodyEn:'Custom bottle branding that fits your space, service, and story.\n\nA branded water bottle on every table gives your restaurant a polished, memorable identity. From logo placement to label colors, every detail can reflect the experience you want guests to feel.', bodyBn:'আপনার জায়গা, সার্ভিস এবং গল্পের সাথে মানানসই কাস্টম বোতল ব্র্যান্ডিং।\n\nপ্রতিটি টেবিলে ব্র্যান্ডেড পানির বোতল আপনার রেস্তোরাঁকে একটি পরিপাটি ও স্মরণীয় পরিচয় দেয়। লোগোর অবস্থান থেকে লেবেলের রং পর্যন্ত প্রতিটি detall আপনার অভিজ্ঞতার সাথে মিল রাখতে পারে।' },
  { slug:'hotels-cafes', sortOrder:2, imageUrl:'/pictures/reference/project-corporate.png', titleEn:'Hotels & Cafés', titleBn:'হোটেল ও ক্যাফে', excerptEn:'Custom bottle branding that fits your space, service, and story.', excerptBn:'আপনার জায়গা, সার্ভিস এবং গল্পের সাথে মানানসই কাস্টম বোতল ব্র্যান্ডিং।', bodyEn:'Custom bottle branding that fits your space, service, and story.\n\nHotels and cafés thrive on details. A custom-labeled water bottle adds a premium touch to guest rooms, counters, and tables while keeping your brand present in every moment.', bodyBn:'আপনার জায়গা, সার্ভিস এবং গল্পের সাথে মানানসই কাস্টম বোতল ব্র্যান্ডিং।\n\nহোটেল ও ক্যাফের সৌন্দর্য ছোট detallেই। কাস্টম লেবেলের পানির বোতল গেস্ট রুম, কাউন্টার ও টেবিলে একটি প্রিমিয়াম ছোঁয়া যোগ করে এবং আপনার ব্র্যান্ডকে সবসময় সামনে রাখে।' },
  { slug:'corporate-offices', sortOrder:3, imageUrl:'/pictures/reference/project-event.png', titleEn:'Corporate Offices', titleBn:'কর্পোরেট অফিস', excerptEn:'Custom bottle branding that fits your space, service, and story.', excerptBn:'আপনার জায়গা, সার্ভিস এবং গল্পের সাথে মানানসই কাস্টম বোতল ব্র্যান্ডিং।', bodyEn:'Custom bottle branding that fits your space, service, and story.\n\nIn meetings, receptions, and corporate events, branded water bottles communicate professionalism. They make your workplace feel consistent, thoughtful, and ready for clients.', bodyBn:'আপনার জায়গা, সার্ভিস এবং গল্পের সাথে মানানসই কাস্টম বোতল ব্র্যান্ডিং।\n\nমিটিং, রিসেপশন এবং কর্পোরেট ইভেন্টে ব্র্যান্ডেড পানির বোতল পেশাদারিত্ব প্রকাশ করে। এটি আপনার কর্মপরিবেশকে সামঞ্জস্যপূর্ণ, যত্নশীল এবং ক্লায়েন্ট-রেডি করে তোলে।' },
  { slug:'weddings-events', sortOrder:4, imageUrl:'/pictures/reference/project-exhibition.png', titleEn:'Weddings & Events', titleBn:'বিয়ে ও ইভেন্ট', excerptEn:'Custom bottle branding that fits your space, service, and story.', excerptBn:'আপনার জায়গা, সার্ভিস এবং গল্পের সাথে মানানসই কাস্টম বোতল ব্র্যান্ডিং।', bodyEn:'Custom bottle branding that fits your space, service, and story.\n\nPersonalized bottles make celebrations feel special. Whether it is a wedding, seminar, or launch event, custom labels turn a simple bottle into a memorable detail.', bodyBn:'আপনার জায়গা, সার্ভিস এবং গল্পের সাথে মানানসই কাস্টম বোতল ব্র্যান্ডিং।\n\nপার্সোনালাইজড বোতল উদযাপনকে বিশেষ করে তোলে। বিয়ে, সেমিনার বা লঞ্চ ইভেন্ট—যাই হোক, কাস্টম লেবেল একটি সাধারণ বোতলকেও স্মরণীয় detayলে পরিণত করে।' },
];

const gallery = [
  { sortOrder:1, src:'/pictures/1.jpeg', altEn:'Custom branded water bottle presentation, close-up view', altBn:'কাস্টম ব্র্যান্ডেড পানির বোতলের ক্লোজ-আপ উপস্থাপনা', titleEn:'The Bottle, Reimagined', titleBn:'বোতল, নতুনভাবে', captionEn:'A close look at how a bottle becomes part of your brand.', captionBn:'একটি বোতল কীভাবে আপনার ব্র্যান্ডের অংশ হয়ে ওঠে তার কাছ থেকে দেখা।', width:1247, height:1261 },
  { sortOrder:2, src:'/pictures/2.jpeg', altEn:'Branded drinking water bottle design showcase', altBn:'ব্র্যান্ডেড পানির বোতলের ডিজাইন শোকেস', titleEn:'Your Label, Your Identity', titleBn:'আপনার লেবেল, আপনার পরিচয়', captionEn:'Your business name, logo and colors — made visible on every bottle.', captionBn:'আপনার ব্যবসার নাম, লোগো ও রং—প্রতিটি বোতলে দৃশ্যমান।', width:854, height:1281 },
  { sortOrder:3, src:'/pictures/3.jpeg', altEn:'Customized water bottle label mockup', altBn:'কাস্টমাইজড পানির বোতলের লেবেল মকআপ', titleEn:'Designed Around You', titleBn:'আপনাকে ঘিরে ডিজাইন', captionEn:"Label concepts shaped around each client's own brand identity.", captionBn:'প্রতিটি ক্লায়েন্টের নিজস্ব ব্র্যান্ড পরিচয়ের চারপাশে গড়া লেবেল কনসেপ্ট।', width:1024, height:1536 },
  { sortOrder:4, src:'/pictures/4.jpeg', altEn:'Personalized bottled water product photograph', altBn:'পার্সোনালাইজড বোতলজাত পানির পণ্যের ছবি', titleEn:'Made for Hospitality', titleBn:'হসপিটালিটির জন্য তৈরি', captionEn:'A professional detail for restaurants, hotels and cafés.', captionBn:'রেস্তোরাঁ, হোটেল ও ক্যাফের জন্য একটি পেশাদার detayল।', width:854, height:1281 },
  { sortOrder:5, src:'/pictures/5.jpeg', altEn:'Bottled water branding preview', altBn:'বোতলজাত পানির ব্র্যান্ডিং প্রিভিউ', titleEn:'Cool, Clean, Consistent', titleBn:'ঠান্ডা, পরিচ্ছন্ন, সামঞ্জস্যপূর্ণ', captionEn:'Mountain-cold presentation with a label that speaks for your business.', captionBn:'পাহাড়ি ঠান্ডা উপস্থাপনা, সঙ্গে এমন লেবেল যা আপনার ব্যবসার হয়ে কথা বলে।', width:788, height:1278 },
  { sortOrder:6, src:'/pictures/6.jpeg', altEn:'Custom water bottle branding concept', altBn:'কাস্টম পানির বোতল ব্র্যান্ডিং কনসেপ্ট', titleEn:'For Every Occasion', titleBn:'যেকোনো অনুষ্ঠানের জন্য', captionEn:'From corporate meetings to special events, every bottle can carry your mark.', captionBn:'কর্পোরেট মিটিং থেকে বিশেষ অনুষ্ঠান—প্রতিটি বোতলই আপনার ছাপ বহন করতে পারে।', width:854, height:1281 },
  { sortOrder:7, src:'/pictures/7.jpeg', altEn:'Chilled customized water bottle photograph', altBn:'ঠান্ডা কাস্টমাইজড পানির বোতলের ছবি', titleEn:'Chilled to Impress', titleBn:'মুগ্ধ করতে ঠান্ডা', captionEn:'The cold, crisp feeling that makes a branded bottle memorable.', captionBn:'ঠান্ডা, সতেজ অনুভূতি যা একটি ব্র্যান্ডেড বোতলকে স্মরণীয় করে তোলে।', width:854, height:1281 },
  { sortOrder:8, src:'/pictures/8.jpeg', altEn:'Custom water bottle brand showcase detail', altBn:'কাস্টম পানির বোতল ব্র্যান্ড শোকেসের detayল', titleEn:'Your Brand. Your Bottle.', titleBn:'আপনার ব্র্যান্ড। আপনার বোতল।', captionEn:'A simple idea that turns everyday water into a branding experience.', captionBn:'একটি সহজ ধারণা, যা দৈনন্দিন পানিকে ব্র্যান্ডিং অভিজ্ঞতায় বদলে দেয়।', width:457, height:1125 },
];

async function main() {
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      whatsappNumber: '01740813738',
      whatsappNumberIntl: '+8801740813738',
      phone: '01740813738',
      phoneIntl: '+8801740813738',
      addressEn: 'Bangla Motor, Kazi Nazrul Islam Avenue, Dhaka, Bangladesh',
      addressBn: 'বাংলা মোটর, কাজী নজরুল ইসলাম এভিনিউ, ঢাকা, বাংলাদেশ',
      contactEmail: 'contact@niagaracustombd.com',
    },
  });

  for (const c of clients) await prisma.clientStory.upsert({ where: { slug: c.slug }, update: c, create: c });
  for (const s of services) {
    const existing = await prisma.service.findFirst({ where: { number: s.number, titleEn: s.titleEn } });
    if (!existing) await prisma.service.create({ data: s });
  }
  for (const p of products) {
    const existing = await prisma.product.findFirst({ where: { titleEn: p.titleEn } });
    if (!existing) await prisma.product.create({ data: p });
  }
  for (const p of posts) await prisma.blogPost.upsert({ where: { slug: p.slug }, update: p, create: p });
  for (const g of gallery) {
    const existing = await prisma.galleryImage.findFirst({ where: { src: g.src } });
    if (!existing) await prisma.galleryImage.create({ data: g });
  }
  await prisma.keepAlive.upsert({ where: { id: 1 }, update: { pingedAt: new Date() }, create: { id: 1, pingedAt: new Date() } });
  console.log('Seed complete');
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
