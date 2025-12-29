export const API_CONFIG = {
  IPO_ALERTS: {
    BASE_URL: 'https://api.ipoalerts.in',
    API_KEY: 'db7fe40f542309cf60d635367ed3a737488816fc9a98b9bb34c76d8c63a9d602',
    ENDPOINTS: {
      OPEN_IPOS: '/ipos?status=open',
      CLOSED_IPOS: '/ipos?status=closed&type=EQ&year=2026',
      UPCOMING_IPOS: '/ipos?status=upcoming',
    },
    HEADERS: {
      'Authorization': `Bearer db7fe40f542309cf60d635367ed3a737488816fc9a98b9bb34c76d8c63a9d602`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    }
  },
  RETRY: {
    MAX_ATTEMPTS: 3,
    DELAY: 1000,
  },
  CACHE: {
    DURATION: 3600000, // 1 hour in milliseconds
  }
};

export const DATA_PATHS = {
  IPO_DATA: 'public/data/live-ipo-data.json',
  GMP_OVERRIDES: 'public/data/gmp-overrides.json',
  SUBSCRIPTION_STATUS: 'public/data/subscription-status.json',
  CALENDAR_DATA: 'public/data/calendar-data.json',
  PERFORMANCE_ANALYTICS: 'public/data/performance-analytics.json',
  ADMIN_OVERRIDES: 'public/data/admin-overrides.json',
};