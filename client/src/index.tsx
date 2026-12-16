import React from 'react';
import ReactDOM from 'react-dom/client';
import posthog from 'posthog-js';
import App from './App';

const posthogToken = process.env.REACT_APP_POSTHOG_PROJECT_TOKEN;
const posthogHost = process.env.REACT_APP_POSTHOG_HOST;

if (posthogToken && posthogHost) {
  posthog.init(posthogToken, {
    api_host: posthogHost,
    defaults: '2025-05-24',
    // Capture uncaught errors and unhandled promise rejections as $exception events
    capture_exceptions: true,
    // Structured logs are sent only via posthogLog (src/posthogLogger.ts); console capture stays off
    logs: {
      serviceName: 'gflynngame-client',
      environment: process.env.NODE_ENV,
    },
  });
} else if (process.env.NODE_ENV === 'development') {
  const missing = !posthogToken
    ? 'REACT_APP_POSTHOG_PROJECT_TOKEN'
    : 'REACT_APP_POSTHOG_HOST';
  console.error(
    `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`
  );
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

