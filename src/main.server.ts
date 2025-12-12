import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

// Accept the context and pass it as the third argument
export default function bootstrap(context: BootstrapContext) {
  return bootstrapApplication(AppComponent, config, context);
}