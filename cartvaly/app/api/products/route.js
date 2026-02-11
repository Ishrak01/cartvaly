import prisma from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET all products
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
        reviews: true,
      },
    });
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST create a new product
export async function POST(request) {
  try {
    const body = await request.json();
    const product = await prisma.product.create({
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description,
        price: body.price,
        discountPrice: body.discountPrice,
        stock: body.stock,
        sku: body.sku,
        image: body.image,
        images: body.images || [],
        categoryId: body.categoryId,
        featured: body.featured || false,
      },
      include: {
        category: true,
      },
    });
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
