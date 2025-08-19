import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-accessory-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: 'accessory-card.component.html',
  styleUrls: ['accessory-card.component.scss']
})

export class AccessoryCardComponent {
  @Input() accessories: any;
  @Output() totalAccessory: EventEmitter<any> = new EventEmitter();

  totalItens: any[] = [];

  updateCountValue(option: string, accessory: any): void {
    if (option === 'plus') {
      accessory.quantity++;
      const existingItem = this.totalItens.find(item => item.id === accessory.id);
      if (!existingItem) {
        this.totalItens.push(accessory);
      } else {
        existingItem.quantity = accessory.quantity;
      }

    } else if (option === 'minus') {
      if (accessory.quantity > 0) {
        accessory.quantity--;

        if(accessory.quantity === 0) {
          this.totalItens = this.totalItens.filter(item => item.id !== item.id)
        }
      }
    }

    // console.log(this.totalItens)
    this.totalAccessory.emit(this.totalItens);
  }

}
