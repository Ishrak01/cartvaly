import prisma from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET all orders (admin)
export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: {
          select: { id: true, email: true, name: true },
        },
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
    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST create a new order
export async function POST(request) {
  try {
    const body = await request.json();
    const orderNumber = `ORD-${Date.now()}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: body.userId,
        totalAmount: body.totalAmount,
        shippingAddress: body.shippingAddress,
        shippingCity: body.shippingCity,
        shippingZipCode: body.shippingZipCode,
        paymentMethod: body.paymentMethod,
        items: {
          createMany: {
            data: body.items, // Array of { productId, quantity, price }
          },
        },
      },
      include: {
        user: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
