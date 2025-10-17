import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstructonsComponent } from './instructons.component';

describe('InstructonsComponent', () => {
  let component: InstructonsComponent;
  let fixture: ComponentFixture<InstructonsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InstructonsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InstructonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
