import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { BoxGroupCarComponent } from 'app/shared/components/box-group-car/box-group-car.component';

import { ReservationHttpService } from '../reservation/services/reservation-http.service';

@Component({
  selector: 'app-reservation-groups',
  standalone: true,
  imports: [
    BoxGroupCarComponent,
    CommonModule
  ],
  templateUrl: 'reservation-groups.component.html',
  styleUrls: ['reservation-groups.component.scss']
})
export class ReservationGroupsComponent implements OnInit {
  groupsAvailables: any[] = [];

  private reservationHttpService = inject(ReservationHttpService);

  ngOnInit(): void {
    this.listGroupsAvailables();
  }

  private listGroupsAvailables(): void {
    this.reservationHttpService.getGroupsAvailable().subscribe(groups => {
      this.groupsAvailables = groups;
      console.log(this.groupsAvailables)
    })
  }
}
