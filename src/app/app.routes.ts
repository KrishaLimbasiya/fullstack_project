import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { Signin } from './page/signin/signin';
import { ContactUs } from './page/contact-us/contact-us';
import { Signup } from './page/signup/signup';
import { Feedback } from './page/feedback/feedback';
import { ComplainForm } from './page/complain-form/complain-form';

export const routes: Routes = [
  {
    path: '',
    component: Signin
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'home/contactUs',
    component: ContactUs
  },
  {
    path: 'home/signup',
    component: Signup
  },
  {
    path: 'home/feedback',
    component: Feedback
  },
  {
    path: 'home/complain-form',
    component: ComplainForm
  }
];
