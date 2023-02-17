import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Dlf1Component } from './dlf1.component';

describe('Dlf1Component', () => {
  let component: Dlf1Component;
  let fixture: ComponentFixture<Dlf1Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Dlf1Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Dlf1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
