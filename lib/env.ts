const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export const env = {
  apiBaseUrl: (apiBaseUrl || 'http://localhost:5000/api/v1').replace(/\/$/, ''),
  studentAppUrl: (process.env.NEXT_PUBLIC_STUDENT_APP_URL || 'http://localhost:3000').replace(/\/$/, ''),
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3002').replace(/\/$/, ''),
} as const;
