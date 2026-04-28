import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Muneco } from './muneco';

describe('Muneco', () => {
  let component: Muneco;
  let fixture: ComponentFixture<Muneco>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Muneco],
    }).compileComponents();

    fixture = TestBed.createComponent(Muneco);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
