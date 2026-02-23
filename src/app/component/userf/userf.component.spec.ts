import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserfComponent } from './userf.component';

describe('UserfComponent', () => {
  let component: UserfComponent;
  let fixture: ComponentFixture<UserfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserfComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
