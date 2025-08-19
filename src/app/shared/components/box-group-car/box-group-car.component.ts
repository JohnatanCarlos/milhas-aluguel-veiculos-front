import { animate, state, style, transition, trigger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { EventService } from 'app/reservation/services/event.service';
import { CarouselModule } from 'primeng/carousel';

@Component({
  selector: 'app-box-group-car',
  standalone: true,
  imports: [
    CommonModule,
    CarouselModule,
    MatButtonModule
  ],
  templateUrl: 'box-group-car.component.html',
  styleUrls: ['box-group-car.component.scss'],
  animations: [
    trigger('flipState', [
      state('active', style({
        transform: 'rotateY(179deg)'
      })),
      state('inactive', style({
        transform: 'rotateY(0)'
      })),
      transition('active => inactive', animate('500ms ease-out')),
      transition('inactive => active', animate('500ms ease-in'))
    ])
  ]
})
export class BoxGroupCarComponent implements OnInit {
  @Input() dataGroups: any;
  @Input() showValue = true;
  @Input() showBtnSelectGroup = true;

  flippedCards: boolean[] = [];
  flippedBox = false;

  details: any;
  allDetails = [
    {
      icon: 'icon-door',
      descricao: '4 portas',
      codigoAcessorio: 1
    },
    {
      icon: 'pi-bolt',
      descricao: 'Ar-condicionado',
      codigoAcessorio: 2
    },
    {
      icon: 'pi-moon',
      descricao: 'Vidro elétrico',
      codigoAcessorio: 3
    },
    {
      icon: 'pi-sun',
      descricao: 'Trava elétrica',
      codigoAcessorio: 4
    },
    {
      icon: 'pi-at',
      descricao: 'Air bag',
      codigoAcessorio: 5
    },
    {
      icon: 'pi-stop',
      descricao: 'Dir. Hidráulica',
      codigoAcessorio: 6
    },
    {
      icon: 'pi-qrcode',
      descricao: 'ABS',
      codigoAcessorio: 7
    },
    {
      icon: 'pi-qrcode',
      descricao: 'Automatico',
      codigoAcessorio: 8
    },
    {
      icon: 'pi-code',
      descricao: 'Eletrico',
      codigoAcessorio: 9
    },
  ];


  constructor(private router: Router, private eventService: EventService) { }

  ngOnInit(): void {
    this.details = this.allDetails.filter(detail => {
      return this.dataGroups.detalhes.some((d: any) => detail.codigoAcessorio === d.codigoAcessorio);
    });
  }

  nextStep(groupId: any): void {
    this.eventService.sendGroupId(groupId);
    this.router.navigate(['reserva/passo-3']);
  }

  onFlipBox(): void {
    this.flippedBox = !this.flippedBox;
  }
}
