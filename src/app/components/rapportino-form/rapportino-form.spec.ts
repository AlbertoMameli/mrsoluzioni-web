import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportinoForm } from './rapportino-form';

describe('RapportinoForm', () => {
  let component: RapportinoForm;
  let fixture: ComponentFixture<RapportinoForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RapportinoForm],
    }).compileComponents();

    fixture = TestBed.createComponent(RapportinoForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
