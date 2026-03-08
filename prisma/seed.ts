// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'clothing' },
      update: {},
      create: {
        name: 'Clothing',
        slug: 'clothing',
        description: 'Premium apparel for every occasion',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'accessories' },
      update: {},
      create: {
        name: 'Accessories',
        slug: 'accessories',
        description: 'Elevate any outfit with our curated accessories',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'home-living' },
      update: {},
      create: {
        name: 'Home & Living',
        slug: 'home-living',
        description: 'Transform your space with premium home goods',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'beauty' },
      update: {},
      create: {
        name: 'Beauty',
        slug: 'beauty',
        description: 'Luxury skincare and beauty products',
      },
    }),
  ]);

  console.log(`✅ Created ${categories.length} categories`);

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@luxe.store' },
    update: {},
    create: {
      email: 'admin@luxe.store',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Create demo user
  const userPassword = await bcrypt.hash('user1234', 12);
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@luxe.store' },
    update: {},
    create: {
      email: 'demo@luxe.store',
      name: 'Demo User',
      password: userPassword,
      role: 'USER',
    },
  });

  // Create cart for demo user
  await prisma.cart.upsert({
    where: { userId: demoUser.id },
    update: {},
    create: { userId: demoUser.id },
  });

  console.log(`✅ Created admin (admin@luxe.store / admin123) and demo user (demo@luxe.store / user1234)`);

  // Create products
  const products = [
    {
      name: 'Premium Leather Tote Bag',
      slug: 'premium-leather-tote-bag',
      description: 'Crafted from full-grain vegetable-tanned leather. Handmade by skilled artisans.',
      price: 285.00,
      comparePrice: 380.00,
      sku: 'LTB-001',
      stock: 12,
      images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600'],
      categoryId: categories[1].id,
      featured: true,
      tags: ['leather', 'tote', 'handcrafted'],
    },
    {
      name: 'Cashmere Blend Sweater',
      slug: 'cashmere-blend-sweater',
      description: 'Ultra-soft cashmere blend for exceptional warmth and comfort.',
      price: 195.00,
      comparePrice: null,
      sku: 'CBS-001',
      stock: 25,
      images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600'],
      categoryId: categories[0].id,
      featured: true,
      tags: ['cashmere', 'sweater', 'knitwear'],
    },
    {
      name: 'Silk Evening Blouse',
      slug: 'silk-evening-blouse',
      description: '100% pure silk blouse, perfect for evening occasions.',
      price: 145.00,
      comparePrice: 195.00,
      sku: 'SEB-001',
      stock: 0,
      images: ['https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600'],
      categoryId: categories[0].id,
      featured: false,
      tags: ['silk', 'blouse', 'evening'],
    },
    {
      name: 'Marble Coffee Table',
      slug: 'marble-coffee-table',
      description: 'Elegant marble top coffee table with brass accents.',
      price: 899.00,
      comparePrice: null,
      sku: 'MCT-001',
      stock: 5,
      images: ['https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600'],
      categoryId: categories[2].id,
      featured: true,
      tags: ['marble', 'furniture', 'living room'],
    },
    {
      name: 'Rose Gold Watch',
      slug: 'rose-gold-watch',
      description: 'Swiss movement timepiece with rose gold case and leather strap.',
      price: 450.00,
      comparePrice: 600.00,
      sku: 'RGW-001',
      stock: 8,
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'],
      categoryId: categories[1].id,
      featured: true,
      tags: ['watch', 'rose gold', 'swiss'],
    },
    {
      name: 'Artisan Scented Candle',
      slug: 'artisan-scented-candle',
      description: 'Hand-poured soy wax candle with cedarwood and vanilla notes.',
      price: 48.00,
      comparePrice: null,
      sku: 'ASC-001',
      stock: 50,
      images: ['https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600'],
      categoryId: categories[2].id,
      featured: false,
      tags: ['candle', 'home fragrance', 'artisan'],
    },
    {
      name: 'Vitamin C Serum',
      slug: 'vitamin-c-serum',
      description: '20% Vitamin C brightening serum with hyaluronic acid.',
      price: 85.00,
      comparePrice: 110.00,
      sku: 'VCS-001',
      stock: 30,
      images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600'],
      categoryId: categories[3].id,
      featured: false,
      tags: ['skincare', 'vitamin c', 'serum'],
    },
    {
      name: 'Structured Blazer',
      slug: 'structured-blazer',
      description: 'Tailored blazer in Italian wool blend. A wardrobe essential.',
      price: 320.00,
      comparePrice: null,
      sku: 'SBL-001',
      stock: 15,
      images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600'],
      categoryId: categories[0].id,
      featured: true,
      tags: ['blazer', 'tailored', 'wool'],
    },
    {
      name: 'Minimalist Ceramic Vase',
      slug: 'minimalist-ceramic-vase',
      description: 'Hand-thrown matte ceramic vase. Perfect for dried florals.',
      price: 65.00,
      comparePrice: 85.00,
      sku: 'MCV-002',
      stock: 40,
      images: ['https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600'],
      categoryId: categories[2].id,
      featured: false,
      tags: ['ceramics', 'home decor', 'minimalist'],
    },
    {
      name: 'Classic Oxford Shirt',
      slug: 'classic-oxford-shirt',
      description: '100% cotton oxford shirt in a relaxed, timeless fit.',
      price: 115.00,
      comparePrice: null,
      sku: 'COS-003',
      stock: 80,
      images: ['https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=600'],
      categoryId: categories[0].id,
      featured: false,
      tags: ['shirt', 'oxford', 'cotton'],
    },
    {
      name: 'Hydrating Face Cream',
      slug: 'hydrating-face-cream',
      description: 'Rich moisturizing cream with squalane and ceramides.',
      price: 60.00,
      comparePrice: 75.00,
      sku: 'HFC-004',
      stock: 45,
      images: ['https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=600'],
      categoryId: categories[3].id,
      featured: false,
      tags: ['skincare', 'moisturizer', 'beauty'],
    },
    {
      name: 'Leather Crossbody Bag',
      slug: 'leather-crossbody-bag',
      description: 'Compact crossbody bag made from supple Italian leather.',
      price: 240.00,
      comparePrice: null,
      sku: 'LCB-005',
      stock: 22,
      images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600'],
      categoryId: categories[1].id,
      featured: true,
      tags: ['leather', 'bag', 'accessories'],
    },
    {
      name: 'Luxury Fragrance Set',
      slug: 'luxury-fragrance-set',
      description: 'A discovery set of 5 miniature luxury perfumes.',
      price: 120.00,
      comparePrice: 150.00,
      sku: 'LFS-006',
      stock: 18,
      images: ['https://images.unsplash.com/photo-1594035910387-fea47726f84d?w=600'],
      categoryId: categories[3].id,
      featured: true,
      tags: ['beauty', 'fragrance', 'perfume', 'gift'],
    },
    {
      name: 'Premium Silk Sleep Mask',
      slug: 'premium-silk-sleep-mask',
      description: 'Block out light entirely with this frictionless pure silk sleep mask.',
      price: 45.00,
      comparePrice: null,
      sku: 'SSM-007',
      stock: 60,
      images: ['https://images.unsplash.com/photo-1629853378564-945f782c5d10?w=600'],
      categoryId: categories[1].id,
      featured: false,
      tags: ['accessories', 'silk', 'sleep'],
    },
    {
      name: 'Geometric Golden Earrings',
      slug: 'geometric-golden-earrings',
      description: 'Abstract golden hoop earrings, lightweight and elegant.',
      price: 185.00,
      comparePrice: null,
      sku: 'GGE-008',
      stock: 12,
      images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600'],
      categoryId: categories[1].id,
      featured: true,
      tags: ['jewelry', 'earrings', 'gold'],
    },
    {
      name: 'Heavyweight Cotton Hoodie',
      slug: 'heavyweight-cotton-hoodie',
      description: 'Oversized luxury streetwear hoodie made from 500gsm cotton.',
      price: 135.00,
      comparePrice: 160.00,
      sku: 'HCH-009',
      stock: 35,
      images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600'],
      categoryId: categories[0].id,
      featured: false,
      tags: ['clothing', 'hoodie', 'streetwear', 'cotton'],
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  console.log(`✅ Created ${products.length} products`);
  console.log('🌱 Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
