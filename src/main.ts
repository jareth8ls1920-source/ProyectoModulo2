import {
  bootstrapApplication,
  provideNativeScriptHttpClient,
  provideNativeScriptRouter,
  runNativeScriptAngularApp,
  registerElement,
} from '@nativescript/angular';
import { provideZonelessChangeDetection } from '@angular/core';
import { withInterceptorsFromDi } from '@angular/common/http';
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

// Registro del elemento del plugin "pull to refresh" para poder usar
// <PullToRefresh> directamente en las plantillas de Angular.
registerElement('PullToRefresh', () => PullToRefresh);

runNativeScriptAngularApp({
  appModuleBootstrap: () => {
    return bootstrapApplication(AppComponent, {
      providers: [
        provideNativeScriptHttpClient(withInterceptorsFromDi()),
        provideNativeScriptRouter(routes),
        provideZonelessChangeDetection(),
      ],
    });
  },
});
