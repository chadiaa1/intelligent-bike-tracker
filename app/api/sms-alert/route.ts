// API Route: /api/sms-alert/route.ts
// POST - Send SMS alert

import { NextRequest, NextResponse } from 'next/server';
import { smsService } from '@/lib/sms-service';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, trackerId, phoneNumber, location, confidence, ownerName, attemptCount } = body;

    if (!type || !phoneNumber) {
      return NextResponse.json(
        { success: false, error: 'type and phoneNumber are required' },
        { status: 400 }
      );
    }

    let success = false;

    switch (type) {
      case 'theft_attempt':
        if (!location || confidence === undefined) {
          return NextResponse.json(
            { success: false, error: 'location and confidence are required for theft_attempt' },
            { status: 400 }
          );
        }
        success = await smsService.sendTheftAlert(phoneNumber, location, confidence);
        break;

      case 'facial_recognition_failed':
        if (!location) {
          return NextResponse.json(
            { success: false, error: 'location is required for facial_recognition_failed' },
            { status: 400 }
          );
        }
        success = await smsService.sendFacialRecognitionFailedAlert(
          phoneNumber,
          attemptCount || 1,
          location
        );
        break;

      case 'access_granted':
        if (!ownerName) {
          return NextResponse.json(
            { success: false, error: 'ownerName is required for access_granted' },
            { status: 400 }
          );
        }
        success = await smsService.sendAccessGrantedConfirmation(phoneNumber, ownerName);
        break;

      default:
        return NextResponse.json(
          { success: false, error: `Unknown alert type: ${type}` },
          { status: 400 }
        );
    }

    if (success) {
      return NextResponse.json({
        success: true,
        message: 'SMS alert sent successfully',
      });
    } else {
      return NextResponse.json(
        { success: false, error: 'Failed to send SMS alert' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error sending SMS alert:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

