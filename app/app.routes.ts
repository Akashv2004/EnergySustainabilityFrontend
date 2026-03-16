import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Register } from './pages/register/register';
import { Appliances } from './pages/appliances/appliances';
import { Sensors } from './pages/sensors/sensors';
import { alerts} from './pages/alerts/alerts';
import { Settings } from './pages/settings/settings';

export const routes: Routes = [
    { path: "", component: Login },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'dashboard', component: Dashboard },
    { path: 'appliances', component: Appliances },
    { path: 'sensors', component: Sensors },
    { path: 'alerts', component:alerts },
    {path:'settings',component:Settings}
];
