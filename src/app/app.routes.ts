import { Routes } from '@angular/router';
import { AuthenticationScreen } from './features/authentication/layout/authentication-screen/authentication-screen';
import { guestGuard } from './core/guards/guest-guard';
import { LoginForm } from './features/authentication/pages/login-form/login-form';
import { Dashboard } from './pages/dashboard/dashboard';
import { MainLayout } from './shared/components/main-layout/main-layout';
import { authGuard } from './core/guards/auth-guards';
import { ControlPanel } from './shared/components/control-panel/control-panel';
import { adminGuard } from './core/guards/admin-guard';
import { ManageUser } from './shared/components/manage-user/manage-user';
import { StepUser } from './shared/components/step-user/step-user';

export const routes: Routes = [
    {
        path: 'auth',
        component: AuthenticationScreen,
        canActivate: [guestGuard],
        children: [
            { path: '', redirectTo: 'login', pathMatch: 'full' },
            { path: 'login', component: LoginForm },
        ]
    },
    {
        path: '',
        component: MainLayout,
        canActivate: [authGuard],
        children: [
            { path: 'dashboard', component: Dashboard },
        ]
    },
    {
        path: '',
        component: MainLayout,
        canActivate: [authGuard],
        children: [
            { path: 'control-panel', component: ControlPanel, canActivate: [adminGuard] },
        ]
    },
    {
        path: '',
        component: MainLayout,
        canActivate: [authGuard],
        children: [
            { path: 'manage-user', component: ManageUser, canActivate: [adminGuard] },
        ]
    },
        {
        path: '',
        component: MainLayout,
        canActivate: [authGuard],
        children: [
            { path: 'step-user/:id', component: StepUser, canActivate: [adminGuard] },
            { path: 'step-user', component: StepUser, canActivate: [adminGuard] },
        ]
    },
    {
        path: '**',
        redirectTo: 'auth/login',
        pathMatch: 'full'

    },
];
