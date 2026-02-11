import prisma from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET a single order
export async function GET(request, { params }) {
  try {
    const order = await prisma.order.findUnique({
      where: { id: parseInt(params.id) },
      include: {
        user: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// UPDATE an order
export async function PUT(request, { params }) {
  try {
    const body = await request.json();
    const order = await prisma.order.update({
      where: { id: parseInt(params.id) },
      data: {
        status: body.status,
        paymentStatus: body.paymentStatus,
        notes: body.notes,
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
    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
