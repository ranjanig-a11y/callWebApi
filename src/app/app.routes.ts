import { Routes } from '@angular/router';
import { RegisterComponent } from './register-component/register-component';
import { HomeComponent } from './home-component/home-component';
import { EmployeeComponent } from './employee-component/employee-component';
import { LoginComponent } from './login-component/login-component';
import { LogoutComponent } from './logout-component/logout-component';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent},
    { path: 'register', component: RegisterComponent },
    { path: 'employee', component: EmployeeComponent },
    { path:'login',component:LoginComponent},
    {path:'logout',component:LogoutComponent}
   
];
