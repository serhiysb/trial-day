import * as React from 'react';
import styled from 'styled-components';

type WeatherProps = {
  city?: string;
};

type WeatherResponse = {
  city: string;
  resolvedName: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  condition: string;
};

const WEATHER_CODE_LABELS: Record<number, string> = {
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

export function Weather({ city = 'Kyiv' }: WeatherProps) {
  const [query, setQuery] = React.useState(city);
  const [selectedCity, setSelectedCity] = React.useState(city);
  const [weather, setWeather] = React.useState<WeatherResponse | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let isCancelled = false;

    async function loadWeather() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(selectedCity)}`);
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.error || 'Failed to load weather.');
        }

        if (!isCancelled) {
          setWeather(payload);
        }
      } catch (loadError) {
        if (!isCancelled) {
          setWeather(null);
          setError(loadError instanceof Error ? loadError.message : 'Failed to load weather.');
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadWeather();

    return () => {
      isCancelled = true;
    };
  }, [selectedCity]);

  React.useEffect(() => {
    setQuery(city);
    setSelectedCity(city);
  }, [city]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextCity = query.trim();
    if (!nextCity || nextCity === selectedCity) {
      return;
    }

    setSelectedCity(nextCity);
  }

  if (isLoading) {
    return (
      <WeatherCard>
        <WeatherSearchForm
          query={query}
          onQueryChange={setQuery}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
        <WeatherLabel>Current weather</WeatherLabel>
        <WeatherCity>{selectedCity}</WeatherCity>
        <WeatherStatus>Loading latest data...</WeatherStatus>
      </WeatherCard>
    );
  }

  if (error) {
    return (
      <WeatherCard>
        <WeatherSearchForm
          query={query}
          onQueryChange={setQuery}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
        <WeatherLabel>Current weather</WeatherLabel>
        <WeatherCity>{selectedCity}</WeatherCity>
        <WeatherError>{error}</WeatherError>
      </WeatherCard>
    );
  }

  if (!weather) {
    return null;
  }

  return (
    <WeatherCard>
      <WeatherSearchForm
        query={query}
        onQueryChange={setQuery}
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />
      <WeatherLabel>Current weather</WeatherLabel>
      <WeatherCity>{weather.resolvedName}</WeatherCity>
      <WeatherCondition>{weather.condition}</WeatherCondition>

      <WeatherTemperature>
        {Math.round(weather.temperature)}
        <WeatherUnit>°C</WeatherUnit>
      </WeatherTemperature>

      <WeatherDetails>
        <span>Humidity: {weather.humidity}%</span>
        <span>Wind: {weather.windSpeed} km/h</span>
      </WeatherDetails>
    </WeatherCard>
  );
}

const WeatherCard = styled.div`
  max-width: 360px;
  padding: 20px;
  border-radius: 16px;
  background: linear-gradient(135deg, #1d4ed8 0%, #0f172a 100%);
  color: #ffffff;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.16);
`;

const WeatherLabel = styled.p`
  margin: 0;
  font-size: 14px;
  opacity: 0.82;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

const WeatherCity = styled.h3`
  margin: 10px 0 4px;
  font-size: 28px;
  line-height: 1.1;
`;

const WeatherCondition = styled.p`
  margin: 0;
  font-size: 16px;
  opacity: 0.9;
`;

const WeatherStatus = styled.p`
  margin: 14px 0 0;
  font-size: 16px;
  opacity: 0.9;
`;

const WeatherError = styled.p`
  margin: 14px 0 0;
  font-size: 16px;
  color: #fecaca;
`;

type WeatherSearchFormProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
};

function WeatherSearchForm({
  query,
  onQueryChange,
  onSubmit,
  isLoading,
}: WeatherSearchFormProps) {
  return (
    <SearchForm onSubmit={onSubmit}>
      <SearchInput
        type="text"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Enter city"
      />
      <SearchButton
        type="submit"
        disabled={isLoading}
      >
        Show
      </SearchButton>
    </SearchForm>
  );
}

const SearchForm = styled.form`
  display: flex;
  gap: 8px;
  margin-bottom: 18px;
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 0;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 10px;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  outline: none;

  &::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }
`;

const SearchButton = styled.button`
  border: none;
  border-radius: 10px;
  padding: 10px 14px;
  background: #ffffff;
  color: #0f172a;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    cursor: default;
    opacity: 0.7;
  }
`;

const WeatherTemperature = styled.div`
  margin-top: 18px;
  font-size: 44px;
  font-weight: 700;
  line-height: 1;
`;

const WeatherUnit = styled.span`
  font-size: 24px;
  vertical-align: top;
`;

const WeatherDetails = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 18px;
  font-size: 14px;
  opacity: 0.9;
  flex-wrap: wrap;
`;