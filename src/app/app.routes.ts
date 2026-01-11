import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Portfolio } from './portfolio/portfolio';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        component: Home,
      },
      {
        path: 'services',
        component: Portfolio,
      },
      {
        path: 'about',
        component: About,
      },
      {
        path: 'contact',
        component: Contact,
      },
    ],
  },
];
