import { Routes } from '@angular/router';
import { authGuard, publicOnlyGuard } from './auth/auth.guard';
import { LoginComponent } from './auth/login.component';
import { RegisterComponent } from './auth/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RecoveryFormComponent } from './recovery/recovery-form.component';
import { RecoveryHistoryComponent } from './recovery/recovery-history.component';
import { WorkoutFormComponent } from './workouts/workout-form.component';
import { WorkoutHistoryComponent } from './workouts/workout-history.component';

export const appRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'login', component: LoginComponent, canActivate: [publicOnlyGuard] },
  { path: 'register', component: RegisterComponent, canActivate: [publicOnlyGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'workouts', component: WorkoutHistoryComponent, canActivate: [authGuard] },
  { path: 'workouts/new', component: WorkoutFormComponent, canActivate: [authGuard] },
  { path: 'workouts/:id/edit', component: WorkoutFormComponent, canActivate: [authGuard] },
  { path: 'recovery', component: RecoveryHistoryComponent, canActivate: [authGuard] },
  { path: 'recovery/new', component: RecoveryFormComponent, canActivate: [authGuard] },
  { path: 'recovery/:id/edit', component: RecoveryFormComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'dashboard' }
];
