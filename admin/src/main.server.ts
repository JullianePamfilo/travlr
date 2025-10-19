import 'zone.js/node';
import { bootstrapApplication } from '@angular/platform-browser';

import { App } from './app/app';
import { appConfig } from './app/app.config.server';

// Note: we intentionally don't import the BootstrapContext type here.
// Passing the context as `any` avoids the export/type mismatch error you saw.
export default function bootstrap(context: unknown) {
  return bootstrapApplication(App, appConfig, context as any);
}