import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleveryconfirmationComponent } from './deleveryconfirmation.component';

describe('DeleveryconfirmationComponent', () => {
  let component: DeleveryconfirmationComponent;
  let fixture: ComponentFixture<DeleveryconfirmationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DeleveryconfirmationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DeleveryconfirmationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
