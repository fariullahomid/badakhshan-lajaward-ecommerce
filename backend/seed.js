const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  name: String,
  role: String,
  createdAt: Date
});

const productSchema = new mongoose.Schema({
  nameEn: String,
  nameFa: String,
  descEn: String,
  descFa: String,
  price: Number,
  oldPrice: Number,
  category: String,
  image: String,
  rating: Number,
  badgeEn: String,
  badgeFa: String,
  stock: Number,
  sellerId: mongoose.Schema.Types.ObjectId,
  createdAt: Date
});

const User = mongoose.models.User || mongoose.model('User', userSchema);
const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

const seedProducts = [
  { nameFa: 'انگشتر لاجورد سلطنتی', nameEn: 'Royal Lapis Ring', descFa: 'انگشتر نقره با سنگ لاجورد درجه A', descEn: 'Sterling silver ring with Grade A lapis', price: 185, oldPrice: 220, category: 'women', rating: 5, badgeFa: 'پرفروش', badgeEn: 'BESTSELLER', stock: 5 },
  { nameFa: 'گردنبند لاجورد افغان', nameEn: 'Afghan Lapis Necklace', descFa: 'گردنبند طلا ۱۸ عیار با لاجورد اصیل', descEn: '18K gold necklace with authentic lapis', price: 340, category: 'women', rating: 5, badgeFa: 'جدید', badgeEn: 'NEW', stock: 3 },
  { nameFa: 'دستبند لاجورد و نقره', nameEn: 'Lapis & Silver Bracelet', descFa: 'دستبند نقره با مهره‌های لاجورد', descEn: 'Silver bracelet with lapis beads', price: 145, oldPrice: 175, category: 'women', rating: 4, stock: 8 },
  { nameFa: 'انگشتر مردانه لاجورد', nameEn: "Men's Lapis Ring", descFa: 'انگشتر مردانه نقره با لاجورد', descEn: "Men's silver ring with lapis", price: 210, category: 'men', rating: 5, badgeFa: 'پرفروش', badgeEn: 'BESTSELLER', stock: 6 },
  { nameFa: 'تسبیح لاجورد ۳۳ مهره', nameEn: '33-Bead Lapis Tasbih', descFa: 'تسبیح ۳۳ مهره لاجورد طبیعی', descEn: '33-bead natural lapis tasbih', price: 125, category: 'tasbih', rating: 5, badgeFa: 'اصیل', badgeEn: 'AUTHENTIC', stock: 10 },
  { nameFa: 'ست گوشواره و گردنبند', nameEn: 'Earring & Necklace Set', descFa: 'ست کامل گوشواره و گردنبند', descEn: 'Complete lapis set', price: 450, oldPrice: 520, category: 'sets', rating: 5, badgeFa: 'تخفیف', badgeEn: 'SALE', stock: 2 },
  { nameFa: 'اکسسوری دکمه سردست', nameEn: 'Lapis Cufflinks', descFa: 'دکمه سردست نقره با لاجورد', descEn: 'Silver cufflinks with lapis', price: 95, category: 'men', rating: 4, stock: 12 },
  { nameFa: 'تسبیح ۹۹ مهره لاجورد', nameEn: '99-Bead Lapis Tasbih', descFa: 'تسبیح ۹۹ مهره لاجورد درجه A', descEn: 'Grade A 99-bead lapis tasbih', price: 280, oldPrice: 320, category: 'tasbih', rating: 5, badgeFa: 'مجلل', badgeEn: 'LUXURY', stock: 4 },
  { nameFa: 'انگشتر طلا و لاجورد', nameEn: 'Gold & Lapis Ring', descFa: 'انگشتر طلا ۱۸ عیار با لاجورد', descEn: '18K gold ring with lapis', price: 395, category: 'women', rating: 5, badgeFa: 'لوکس', badgeEn: 'LUXURY', stock: 2 },
  { nameFa: 'ست تسبیح و انگشتر', nameEn: 'Tasbih & Ring Set', descFa: 'ست هدیه تسبیح و انگشتر', descEn: 'Gift set of tasbih and ring', price: 320, oldPrice: 380, category: 'sets', rating: 4, badgeFa: 'هدایا', badgeEn: 'GIFT', stock: 5 },
  { nameFa: 'گوشواره لاجورد اشکی', nameEn: 'Teardrop Lapis Earrings', descFa: 'گوشواره نقره با لاجورد اشکی', descEn: 'Silver earrings with teardrop lapis', price: 160, category: 'women', rating: 4, stock: 7 },
  { nameFa: 'تسبیح تزئینی ۶۶ مهره', nameEn: '66-Bead Decorative Tasbih', descFa: 'تسبیح ۶۶ مهره لاجورد', descEn: '66-bead lapis tasbih', price: 195, category: 'tasbih', rating: 5, stock: 6 }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/lajaward');
  
  const hashedPassword = await bcrypt.hash('seller123', 10);
  const seller = await User.findOneAndUpdate(
    { email: 'seller@lajaward.com' },
    { email: 'seller@lajaward.com', password: hashedPassword, name: 'فروشنده', role: 'seller' },
    { upsert: true }
  );
  
  await Product.deleteMany({});
  await Product.create(seedProducts.map(p => ({ ...p, sellerId: seller._id })));
  
  console.log('Seed completed!');
  process.exit();
}

seed();