import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tdform } from './tdform';

describe('Tdform', () => {
  let component: Tdform;
  let fixture: ComponentFixture<Tdform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tdform],
    }).compileComponents();

    fixture = TestBed.createComponent(Tdform);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
