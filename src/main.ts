import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { register as registerSwiperElement } from 'swiper/element/bundle';
import { App } from './app/app';

registerSwiperElement();
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
