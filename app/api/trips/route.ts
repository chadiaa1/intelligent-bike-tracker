// API Route: /api/trips/route.ts
// GET trip history

import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const trackerId = searchParams.get('trackerId');
    const limit = searchParams.get('limit');

    if (!trackerId) {
      return NextResponse.json(
        { success: false, error: 'trackerId is required' },
        { status: 400 }
      );
    }

    const trips = await db.getTrips(trackerId, limit ? parseInt(limit) : undefined);

    // Calculate statistics
    const stats = {
      totalTrips: trips.length,
      totalDistance: trips.reduce((sum, t) => sum + t.distance, 0),
      totalDuration: trips.reduce((sum, t) => sum + t.duration, 0),
      avgSpeed: trips.length
        ? trips.reduce((sum, t) => sum + t.avgSpeed, 0) / trips.length
        : 0,
      maxSpeed: trips.length ? Math.max(...trips.map((t) => t.maxSpeed)) : 0,
    };

    return NextResponse.json({
      success: true,
      data: trips,
      stats,
    });
  } catch (error) {
    console.error('Error fetching trips:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}