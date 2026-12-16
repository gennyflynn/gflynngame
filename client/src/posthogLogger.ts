import posthog from 'posthog-js';

// Dedicated PostHog log helper. Only lines sent through this helper are exported
// to PostHog Logs; the app's existing console output is not captured.
// Guarded so a missing PostHog configuration never breaks the app.
type LogAttributes = Record<string, string | number | boolean | null | undefined>;

const enabled = Boolean(
  process.env.REACT_APP_POSTHOG_PROJECT_TOKEN && process.env.REACT_APP_POSTHOG_HOST
);

function send(level: 'info' | 'warn' | 'error', message: string, attributes?: LogAttributes) {
  if (!enabled) return;
  try {
    posthog.logger[level](message, attributes);
  } catch {
    // Logging must never affect the app's own work.
  }
}

export const posthogLog = {
  info: (message: string, attributes?: LogAttributes) => send('info', message, attributes),
  warn: (message: string, attributes?: LogAttributes) => send('warn', message, attributes),
  error: (message: string, attributes?: LogAttributes) => send('error', message, attributes),
};
