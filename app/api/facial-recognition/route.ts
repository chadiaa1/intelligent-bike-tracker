// API Route: /api/facial-recognition/route.ts
// GET registered owners, POST new owner, DELETE owner

import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import type { FacialRecognitionOwner } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const trackerId = searchParams.get('trackerId');

    if (!trackerId) {
      return NextResponse.json(
        { success: false, error: 'trackerId is required' },
        { status: 400 }
      );
    }

    const owners = await db.getOwners(trackerId);

    return NextResponse.json({
      success: true,
      data: owners,
    });
  } catch (error) {
    console.error('Error fetching owners:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, faceDescriptor, photoUrl } = body;

    if (!name || !faceDescriptor) {
      return NextResponse.json(
        { success: false, error: 'Name and faceDescriptor are required' },
        { status: 400 }
      );
    }

    const owner: FacialRecognitionOwner = {
      id: `owner-${Date.now()}`,
      name,
      email: email || '',
      registeredAt: new Date().toISOString(),
      photoUrl,
      faceDescriptor: Array.isArray(faceDescriptor)
        ? faceDescriptor
        : Array.from(faceDescriptor),
      isActive: true,
    };

    await db.registerOwner(owner);

    return NextResponse.json({
      success: true,
      data: owner,
      message: `${name} registered successfully`,
    });
  } catch (error) {
    console.error('Error registering owner:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const ownerId = searchParams.get('ownerId');

    if (!ownerId) {
      return NextResponse.json(
        { success: false, error: 'ownerId is required' },
        { status: 400 }
      );
    }

    await db.deleteOwner(ownerId);

    return NextResponse.json({
      success: true,
      message: 'Owner deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting owner:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}