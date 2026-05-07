const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/badakhshan_lajaward';

const INITIAL_PRODUCTS = [
  { nameFa: 'انگشتر لاجورد سلطنتی', nameEn: 'Royal Lapis Ring', category: 'women', price: 185, oldPrice: 220, rating: 5, badgeFa: 'پرفروش', badgeEn: 'BESTSELLER', descFa: 'انگشتر نقره با سنگ لاجورد درجه A از معادن سار-ای-سنگ، طرح دست‌تراش فیروزه‌ای', descEn: 'Sterling silver ring with Grade A lapis from Sar-e-Sang mines, hand-carved turquoise motif' },
  { nameFa: 'گردنبند لاجورد افغان', nameEn: 'Afghan Lapis Necklace', category: 'women', price: 340, oldPrice: null, rating: 5, badgeFa: 'جدید', badgeEn: 'NEW', descFa: 'گردنبند طلا ۱۸ عیار با لاجورد اصیل بدخشان و زنجیر بافت دستی', descEn: '18K gold necklace with authentic Badakhshan lapis and hand-woven chain' },
  { nameFa: 'دستبند لاجورد و نقره', nameEn: 'Lapis & Silver Bracelet', category: 'women', price: 145, oldPrice: 175, rating: 4, badgeFa: null, badgeEn: null, descFa: 'دستبند نقره با مهره‌های لاجورد طبیعی و قفل مگنتی استیل', descEn: 'Silver bracelet with natural lapis beads and stainless steel magnetic clasp' },
  { nameFa: 'انگشتر مردانه لاجورد', nameEn: "Men's Lapis Ring", category: 'men', price: 210, oldPrice: null, rating: 5, badgeFa: 'پرفروش', badgeEn: 'BESTSELLER', descFa: 'انگشتر مردانه نقره با لاجورد درشت و حکاکی خطاطی', descEn: "Men's silver ring with bold lapis stone and calligraphic engraving" },
  { nameFa: 'تسبیح لاجورد ۳۳ مهره', nameEn: '33-Bead Lapis Tasbih', category: 'tasbih', price: 125, oldPrice: null, rating: 5, badgeFa: 'اصیل', badgeEn: 'AUTHENTIC', descFa: 'تسبیح ۳۳ مهره لاجورد طبیعی با استرکاک نقره‌کوب', descEn: '33-bead natural lapis tasbih with silver-knotted tassel' },
  { nameFa: 'ست گوشواره و گردنبند', nameEn: 'Earring & Necklace Set', category: 'sets', price: 450, oldPrice: 520, rating: 5, badgeFa: 'تخفیف', badgeEn: 'SALE', descFa: 'ست کامل گوشواره و گردنبند لاجورد با جعبه چوبی گواهی', descEn: 'Complete lapis earring & necklace set with wooden certificate box' },
  { nameFa: 'اکسسوری دکمه سردست', nameEn: 'Lapis Cufflinks', category: 'men', price: 95, oldPrice: null, rating: 4, badgeFa: null, badgeEn: null, descFa: 'دکمه سردست نقره با لاجورد گرد و روکش رودیوم', descEn: 'Silver cufflinks with round lapis and rhodium plating' },
  { nameFa: 'تسبیح ۹۹ مهره لاجورد', nameEn: '99-Bead Lapis Tasbih', category: 'tasbih', price: 280, oldPrice: 320, rating: 5, badgeFa: 'مجلل', badgeEn: 'LUXURY', descFa: 'تسبیح ۹۹ مهره لاجورد درجه A با جعبه مخمل و گواهی', descEn: 'Grade A 99-bead lapis tasbih with velvet box and certificate' },
  { nameFa: 'انگشتر طلا و لاجورد', nameEn: 'Gold & Lapis Ring', category: 'women', price: 395, oldPrice: null, rating: 5, badgeFa: 'لوکس', badgeEn: 'LUXURY', descFa: 'انگشتر طلا ۱۸ عیار با لاجورد بیضی و هاله الماس micro-pave', descEn: '18K gold ring with oval lapis and diamond micro-pave halo' },
  { nameFa: 'ست تسبیح و انگشتر', nameEn: 'Tasbih & Ring Set', category: 'sets', price: 320, oldPrice: 380, rating: 4, badgeFa: 'هدایا', badgeEn: 'GIFT', descFa: 'ست هدیه تسبیح ۳۳ مهره و انگشتر لاجورد در جعبه چرم', descEn: 'Gift set of 33-bead tasbih and lapis ring in leather box' },
  { nameFa: 'گوشواره لاجورد اشکی', nameEn: 'Teardrop Lapis Earrings', category: 'women', price: 160, oldPrice: null, rating: 4, badgeFa: null, badgeEn: null, descFa: 'گوشواره نقره با لاجورد اشکی و قلاب طلا', descEn: 'Silver earrings with teardrop lapis and gold hooks' },
  { nameFa: 'تسبیح تزئینی ۶۶ مهره', nameEn: '66-Bead Decorative Tasbih', category: 'tasbih', price: 195, oldPrice: null, rating: 5, badgeFa: null, badgeEn: null, descFa: 'تسبیح ۶۶ مهره لاجورد با مهره‌های طلایی جداکننده', descEn: '66-bead lapis tasbih with gold separator beads' },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    const created = await Product.insertMany(INITIAL_PRODUCTS);
    console.log(`Seeded ${created.length} products`);

    await mongoose.disconnect();
    console.log('Done');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seed();
