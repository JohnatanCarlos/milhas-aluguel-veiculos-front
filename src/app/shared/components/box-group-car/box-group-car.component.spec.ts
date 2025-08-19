/* tslint:disable:no-unused-variable */
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoxGroupCarComponent } from './box-group-car.component';

describe('BoxGroupCarComponent', () => {
  let component: BoxGroupCarComponent;
  let fixture: ComponentFixture<BoxGroupCarComponent>;

  beforeEach((() => {
    TestBed.configureTestingModule({
      declarations: [ BoxGroupCarComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BoxGroupCarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
