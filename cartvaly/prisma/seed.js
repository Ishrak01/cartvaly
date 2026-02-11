import prisma from '../lib/prisma.js';

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.review.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // Create Categories
  const electronics = await prisma.category.create({
    data: {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Electronic devices and gadgets',
      image: '/images/electronics.jpg',
    },
  });

  const fashion = await prisma.category.create({
    data: {
      name: 'Fashion',
      slug: 'fashion',
      description: 'Clothing and accessories',
      image: '/images/fashion.jpg',
    },
  });

  const home = await prisma.category.create({
    data: {
      name: 'Home',
      slug: 'home',
      description: 'Home and living products',
      image: '/images/home.jpg',
    },
  });

  // Create Users
  const user1 = await prisma.user.create({
    data: {
      email: 'john@example.com',
      password: 'hashed_password_here', // Use bcrypt in production
      name: 'John Doe',
      phone: '1234567890',
      address: '123 Main St',
      city: 'New York',
      zipCode: '10001',
      role: 'customer',
    },
  });

  const admin = await prisma.user.create({
    data: {
      email: 'admin@cartvaly.com',
      password: 'hashed_password_here',
      name: 'Admin User',
      phone: '9876543210',
      address: '456 Admin Ave',
      city: 'New York',
      zipCode: '10002',
      role: 'admin',
    },
  });

  // Create Products
  const product1 = await prisma.product.create({
    data: {
      name: 'Wireless Headphones',
      slug: 'wireless-headphones',
      description: 'High-quality wireless headphones with noise cancellation',
      price: 199.99,
      discountPrice: 149.99,
      stock: 50,
      sku: 'WH-001',
      image: '/images/headphones.jpg',
      images: ['/images/headphones-1.jpg', '/images/headphones-2.jpg'],
      rating: 4.5,
      featured: true,
      categoryId: electronics.id,
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: 'Cotton T-Shirt',
      slug: 'cotton-tshirt',
      description: 'Comfortable 100% cotton t-shirt',
      price: 29.99,
      stock: 200,
      sku: 'TS-001',
      image: '/images/tshirt.jpg',
      images: ['/images/tshirt-1.jpg'],
      rating: 4.2,
      featured: true,
      categoryId: fashion.id,
    },
  });

  const product3 = await prisma.product.create({
    data: {
      name: 'Coffee Maker',
      slug: 'coffee-maker',
      description: 'Automatic coffee maker with timer',
      price: 89.99,
      discountPrice: 74.99,
      stock: 30,
      sku: 'CM-001',
      image: '/images/coffee-maker.jpg',
      images: ['/images/coffee-maker-1.jpg', '/images/coffee-maker-2.jpg'],
      rating: 4.7,
      featured: true,
      categoryId: home.id,
    },
  });

  // Create Orders
  const order1 = await prisma.order.create({
    data: {
      orderNumber: `ORD-${Date.now()}`,
      userId: user1.id,
      status: 'delivered',
      totalAmount: 224.98,
      shippingAddress: '123 Main St',
      shippingCity: 'New York',
      shippingZipCode: '10001',
      paymentStatus: 'paid',
      paymentMethod: 'credit_card',
      items: {
        createMany: {
          data: [
            {
              productId: product1.id,
              quantity: 1,
              price: 149.99,
            },
            {
              productId: product2.id,
              quantity: 1,
              price: 29.99,
            },
          ],
        },
      },
    },
  });

  // Create Reviews
  await prisma.review.create({
    data: {
      userId: user1.id,
      productId: product1.id,
      rating: 5,
      comment: 'Excellent headphones! Great sound quality and comfortable to wear.',
    },
  });

  await prisma.review.create({
    data: {
      userId: user1.id,
      productId: product2.id,
      rating: 4,
      comment: 'Good quality t-shirt. Fits perfectly.',
    },
  });

  console.log('✅ Database seeded successfully!');
  console.log(`📦 Created ${3} categories`);
  console.log(`👥 Created ${2} users`);
  console.log(`🛍️  Created ${3} products`);
  console.log(`📋 Created ${1} order with ${2} items`);
  console.log(`⭐ Created ${2} reviews`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
