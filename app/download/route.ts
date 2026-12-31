import { NextResponse } from 'next/server';

export function GET() {
  return NextResponse.redirect(
    'https://play.google.com/store/apps/details?id=com.ardaycaawiye.app',
    307
  );
}
