import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FindOutMoreComponent } from './shared/find-out-more/find-out-more.component';
import { FindOutMore } from '../shared/interfaces';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, FindOutMoreComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  cardDataFindOutMore: FindOutMore[] = [
    {
      icon: 'pi pi-ticket',
      title: 'Programa Milhas',
      description: 'O jeito mais simples de economizar nas próximas viagens.',
      buttonText: 'Saiba mais',
      buttonLink: '/milhas'
    },
    {
      icon: 'pi pi-shield',
      title: 'Retirada Rápida',
      description: 'O jeito mais rápido e seguro de retirar um carro onde você estiver!',
      buttonText: 'Saiba mais',
      buttonLink: '/retirada-rapida'
    }
  ];
}
