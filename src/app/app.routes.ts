import { Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    data: { disabledSearch: false, overlapSearch: true }
  },
  {
    path: 'reserva',
    loadChildren: () => import('./reservation/reservation.routes').then(m => m.reservationRoutes),
    data: { disabledSearch: true }
  }
  // {
  //   path: 'cadastro',
  //   component: RegisterComponent,
  //   data: {disabledSearch: true}
  // },
  // {
  //   path: 'login',
  //   component: SignInComponent,
  //   data: {disabledSearch: true}
  // },
  // {
  //   path: 'register',
  //   component: SignInComponent,
  //   data: {disabledSearch: true}
  // },
  // {
  //   path: 'grupos-de-carros',
  //   component: GroupOfCarsComponent,
  //   data: {disabledSearch: true}
  // },
  // {
  //   path: 'reservas/passo-2',
  //   component: ReservationGroupsComponent,
  //   data: {disabledSearch: true}
  // },
  // {
  //   path: 'reservas/passo-3',
  //   component: ReservationComponent,
  //   data: {disabledSearch: true}
  // }
];
