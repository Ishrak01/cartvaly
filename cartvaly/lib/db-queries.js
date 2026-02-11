import prisma from './prisma';

/**
 * Common database query utilities for the e-commerce application
 */

// ============ PRODUCTS ============

export async function getAllProducts(filters = {}) {
  return prisma.product.findMany({
    where: {
      active: true,
      ...(filters.categoryId && { categoryId: filters.categoryId }),
      ...(filters.featured && { featured: true }),
      ...(filters.search && {
        name: {
          contains: filters.search,
          mode: 'insensitive',
        },
      }),
    },
    include: {
      category: true,
    },
    orderBy: filters.sortBy || { createdAt: 'desc' },
    take: filters.limit,
    skip: filters.skip,
  });
}

export async function getProductById(id) {
  return prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
      reviews: {
        include: {
          user: {
            select: { id: true, name: true, email: true },
          },
        },
      },
    },
  });
}

export async function getProductBySlug(slug) {
  return prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      reviews: {
        include: {
          user: {
            select: { id: true, name: true },
          },
        },
      },
    },
  });
}

export async function getFeaturedProducts(limit = 6) {
  return prisma.product.findMany({
    where: {
      featured: true,
      active: true,
    },
    include: {
      category: true,
    },
    take: limit,
  });
}

export async function searchProducts(query) {
  return prisma.product.findMany({
    where: {
      OR: [
        {
          name: {
            contains: query,
            mode: 'insensitive',
          },
        },
        {
          description: {
            contains: query,
            mode: 'insensitive',
          },
        },
      ],
      active: true,
    },
    include: {
      category: true,
    },
    take: 20,
  });
}

// ============ CATEGORIES ============

export async function getAllCategories() {
  return prisma.category.findMany({
    include: {
      _count: {
        select: { products: true },
      },
    },
  });
}

export async function getCategoryWithProducts(slug) {
  return prisma.category.findUnique({
    where: { slug },
    include: {
      products: {
        where: { active: true },
        include: { category: true },
      },
    },
  });
}

// ============ ORDERS ============

export async function getUserOrders(userId) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

export async function getOrderById(id) {
  return prisma.order.findUnique({
    where: { id },
    include: {
      user: true,
      items: {
        include: {
          product: true,
        },
      },
    },
  });
}

export async function getRecentOrders(limit = 10) {
  return prisma.order.findMany({
    include: {
      user: {
        select: { id: true, email: true, name: true },
      },
      items: {
        include: { product: true },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: limit,
  });
}

// ============ REVIEWS ============

export async function getProductReviews(productId) {
  return prisma.review.findMany({
    where: { productId },
    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

export async function getUserReviews(userId) {
  return prisma.review.findMany({
    where: { userId },
    include: {
      product: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

export async function addReview(userId, productId, rating, comment) {
  return prisma.review.upsert({
    where: {
      userId_productId: { userId, productId },
    },
    update: {
      rating,
      comment,
    },
    create: {
      userId,
      productId,
      rating,
      comment,
    },
    include: {
      user: {
        select: { id: true, name: true },
      },
    },
  });
}

// ============ USERS ============

export async function getUserById(id) {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      phone: true,
      address: true,
      city: true,
      zipCode: true,
      role: true,
      createdAt: true,
    },
  });
}

export async function getUserByEmail(email) {
  return prisma.user.findUnique({
    where: { email },
  });
}

// ============ DASHBOARD STATS ============

export async function getDashboardStats() {
  const [totalProducts, totalOrders, totalRevenue, totalUsers] = await Promise.all([
    prisma.product.count({ where: { active: true } }),
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: {
        totalAmount: true,
      },
    }),
    prisma.user.count({ where: { role: 'customer' } }),
  ]);

  return {
    totalProducts,
    totalOrders,
    totalRevenue: totalRevenue._sum.totalAmount || 0,
    totalUsers,
  };
}

export async function getTopSellingProducts(limit = 5) {
  return prisma.product.findMany({
    include: {
      orderItems: {
        select: { quantity: true },
      },
      category: true,
    },
    orderBy: {
      orderItems: {
        _count: 'desc',
      },
    },
    take: limit,
  });
}

export async function getOrderStats() {
  const statusCounts = await prisma.order.groupBy({
    by: ['status'],
    _count: true,
  });

  return statusCounts;
}

const queries = {
  // Products
  getAllProducts,
  getProductById,
  getProductBySlug,
  getFeaturedProducts,
  searchProducts,
  // Categories
  getAllCategories,
  getCategoryWithProducts,
  // Orders
  getUserOrders,
  getOrderById,
  getRecentOrders,
  // Reviews
  getProductReviews,
  getUserReviews,
  addReview,
  // Users
  getUserById,
  getUserByEmail,
  // Dashboard
  getDashboardStats,
  getTopSellingProducts,
  getOrderStats,
};

export default queries;
