import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/init/app';
import { config } from './app/init/app.config.server';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(App, config, context);

export default bootstrap;
