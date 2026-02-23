import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FairsdashComponent } from './fairsdash.component';

describe('FairsdashComponent', () => {
  let component: FairsdashComponent;
  let fixture: ComponentFixture<FairsdashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FairsdashComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FairsdashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
