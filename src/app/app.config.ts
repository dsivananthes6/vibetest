import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAuth0 } from '@auth0/auth0-angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAuth0({
      domain: 'dev-pq3j8vdnh1rufwdb.us.auth0.com',
      clientId: 'zirT1BEupfsB7P4enYSiyeQcDPJQZoJj',
      authorizationParams: {
        redirect_uri: window.location.origin,
      },
    }),
  ],
};
