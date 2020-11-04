import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DeactivateRequestComponent } from './deactivate-request.component';

describe('DeactivateRequestComponent', () => {
  let component: DeactivateRequestComponent;
  let fixture: ComponentFixture<DeactivateRequestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DeactivateRequestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DeactivateRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
