import { Component, Input } from '@angular/core';
import { FindOutMore } from '../../../shared/interfaces';

@Component({
  selector: 'app-find-out-more',
  imports: [],
  templateUrl: './find-out-more.component.html',
  styleUrl: './find-out-more.component.scss'
})
export class FindOutMoreComponent {
  @Input({ required: true }) options!: FindOutMore[];
}
