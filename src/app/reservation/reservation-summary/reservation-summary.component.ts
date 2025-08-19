import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { CarouselModule } from 'primeng/carousel';
import {MatDividerModule} from '@angular/material/divider';



@Component({
  selector: 'app-reservation-summary',
  standalone: true,
  imports: [
    CommonModule,
    CarouselModule,
    MatDividerModule,
    MatButtonModule,
  ],
  templateUrl: './reservation-summary.component.html',
  styleUrls: ['./reservation-summary.component.scss']
})
export class ReservationSummaryComponent implements OnInit {
  @Input() dataGroup: any;
  @Input() accessorys: any;
  @Input() additionals: any;


  constructor() { }

  ngOnInit() {
  }

}
