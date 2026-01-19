import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComplainForm } from './complain-form';

describe('ComplainForm', () => {
  let component: ComplainForm;
  let fixture: ComponentFixture<ComplainForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComplainForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComplainForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
