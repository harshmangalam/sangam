import { createRouter } from '@tanstack/react-router'
import * as Sentry from "@sentry/tanstackstart-react";

// Import the generated route tree
import { routeTree } from './routeTree.gen'

// Create a new router instance
export const getRouter = () => {
  const router =  createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  })

  if (!router.isServer) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    // Adds request headers and IP for users, for more info visit:
    // https://docs.sentry.io/platforms/javascript/guides/tanstackstart-react/configuration/options/#sendDefaultPii
    sendDefaultPii: true,
    integrations: [
    ],
    // Enable logs to be sent to Sentry
    enableLogs: true,
  });
}

return router

}