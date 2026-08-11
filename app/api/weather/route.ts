import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // 1. Extract query params from incoming request
  const searchParams = request.nextUrl.searchParams;
  const city = searchParams.get('city');

  if (!city) {
    return NextResponse.json({ error: 'City query missing' }, { status: 400 });
  }

  // 2. Build external target URL with server-side environment variable
  const apiKey = process.env.WEATHER_API_KEY;
  const targetUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
  try {
    // 3. Fetch data from external service and cache for 5 minutes
    const res = await fetch(targetUrl, { next: { revalidate: 300 } } as any);
    if (!res.ok) {
      return NextResponse.json({ error: 'City Not Found' }, { status: res.status });
    }

    const rawData = await res.json();
    
    // 4. Return only the data the frontend needs
    return NextResponse.json({
      city: rawData.name,
      temp: rawData.main.temp,
      condition: rawData.weather[0]?.description,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}