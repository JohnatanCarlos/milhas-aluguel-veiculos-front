import { Routes } from "@angular/router";
import { ReservationComponent } from "./reservation.component";
import { ReservationGroupsComponent } from "../reservation-groups/reservation-groups.component";

export const reservationRoutes: Routes = [
  {
    path: '',
    children: [
      { path: 'passo-2', component: ReservationGroupsComponent },
      { path: 'passo-3', component: ReservationComponent },
    ],
  },
];
