import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FindOutMoreComponent } from './find-out-more.component';

describe('FindOutMoreComponent', () => {
  let component: FindOutMoreComponent;
  let fixture: ComponentFixture<FindOutMoreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FindOutMoreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FindOutMoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
