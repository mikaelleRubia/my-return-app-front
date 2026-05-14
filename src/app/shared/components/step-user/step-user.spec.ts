import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepUser } from './step-user';

describe('StepUser', () => {
  let component: StepUser;
  let fixture: ComponentFixture<StepUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepUser],
    }).compileComponents();

    fixture = TestBed.createComponent(StepUser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
