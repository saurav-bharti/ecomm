import { Routes } from '@angular/router';

import { LoginComponent } from './layout/login/login.component';
import { SignupComponent } from './layout/signup/signup.component';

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