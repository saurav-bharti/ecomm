import { Routes } from '@angular/router';

import { LoginComponent } from './layout/auth/login/login.component';
import { SignupComponent } from './layout/auth/signup/signup.component';

export const routes: Routes = [

    {
        path: 'login',
        component: LoginComponent
    },

    {
        path: 'signup',
        component: SignupComponent
    }

];