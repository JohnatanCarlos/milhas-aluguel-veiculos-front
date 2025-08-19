import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-additional-card',
  imports: [CommonModule],
  standalone: true,
  templateUrl: 'additional-card.component.html',
  styleUrls: ['additional-card.component.scss']
})

export class AdditionalCardComponent {
  @Input() additionals: any;
  @Output() totalAditional: EventEmitter<any> = new EventEmitter();

  selectedItems: any[] = [];


  handleCheckboxChange(event: any, additional: any): void {
    if (event.target.checked) {
      this.selectedItems.push(additional);
    } else {
      this.selectedItems = this.selectedItems.filter(item => item !== additional);
    }
    // console.log(this.selectedItems)
    this.totalAditional.emit(this.selectedItems)
  }
}
