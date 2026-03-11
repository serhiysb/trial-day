const WEATHER_CODE_LABELS = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow',
  73: 'Moderate snow',
  75: 'Heavy snow',
  80: 'Rain showers',
  81: 'Heavy rain showers',
  82: 'Violent rain showers',
  95: 'Thunderstorm',
};

export default async function (request, context) {
  const city = typeof context.query.city === 'string' ? context.query.city.trim() : '';

  if (!city) {
    return jsonResponse({ error: 'Missing required city query parameter.' }, 400);
  }

  const secretKey = process.env.OPEN_METEO_SECRET_KEY || 'trialday-demo-secret';
  const headers = {
    'x-secret-key': secretKey,
  };

  try {
    const geocodingUrl = new URL('https://geocoding-api.open-meteo.com/v1/search');
    geocodingUrl.searchParams.set('name', city);
    geocodingUrl.searchParams.set('count', '1');
    geocodingUrl.searchParams.set('language', 'en');
    geocodingUrl.searchParams.set('format', 'json');

    const geocodingResponse = await fetch(geocodingUrl.toString(), { headers });
    const geocodingPayload = await geocodingResponse.json();

    if (!geocodingResponse.ok) {
      return jsonResponse(
        { error: geocodingPayload.reason || 'Failed to resolve the requested location.' },
        502
      );
    }

    const location = geocodingPayload.results?.[0];
    if (!location) {
      return jsonResponse({ error: `Location "${city}" was not found.` }, 404);
    }

    const forecastUrl = new URL('https://api.open-meteo.com/v1/forecast');
    forecastUrl.searchParams.set('latitude', String(location.latitude));
    forecastUrl.searchParams.set('longitude', String(location.longitude));
    forecastUrl.searchParams.set(
      'current',
      'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code'
    );
    forecastUrl.searchParams.set('timezone', 'auto');

    const forecastResponse = await fetch(forecastUrl.toString(), { headers });
    const forecastPayload = await forecastResponse.json();

    if (!forecastResponse.ok) {
      return jsonResponse(
        { error: forecastPayload.reason || 'Failed to fetch current weather.' },
        502
      );
    }

    if (!forecastPayload.current) {
      return jsonResponse({ error: 'Current weather payload is missing.' }, 502);
    }

    const current = forecastPayload.current;
    const resolvedName = location.country ? `${location.name}, ${location.country}` : location.name;

    return jsonResponse({
      city,
      resolvedName,
      temperature: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      weatherCode: current.weather_code,
      condition: WEATHER_CODE_LABELS[current.weather_code] || 'Current conditions unavailable',
      proxied: true,
      requestUrl: request.url,
    });
  } catch (error) {
    console.error('[weather-api]', error);
    return jsonResponse({ error: 'Unexpected server error while fetching weather.' }, 500);
  }
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
