require('dotenv').config();
const { PrismaClient } = require('./prisma/generated/index.js');

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
});

async function testConnection() {
  try {
    console.log('🔍 Testing database connection...');
    console.log('Database URL:', process.env.DATABASE_URL);
    
    // Test basic connection
    const result = await prisma.$queryRaw`SELECT 1 as test`;
    console.log('✅ Database connection successful!');
    console.log('Query result:', result);
    
    // Get some stats
    const userCount = await prisma.user.count();
    const productCount = await prisma.product.count();
    const categoryCount = await prisma.category.count();
    const orderCount = await prisma.order.count();
    
    console.log('\n📊 Database Stats:');
    console.log(`  Users: ${userCount}`);
    console.log(`  Products: ${productCount}`);
    console.log(`  Categories: ${categoryCount}`);
    console.log(`  Orders: ${orderCount}`);
    
  } catch (error) {
    console.error('❌ Database connection failed!');
    console.error('Error:', error.message);
    if (error.clientVersion) {
      console.error('Prisma Client Version:', error.clientVersion);
    }
  } finally {
    await prisma.$disconnect();
    console.log('\n✨ Disconnected from database');
    process.exit(0);
  }
}

testConnection();
