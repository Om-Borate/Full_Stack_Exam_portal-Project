import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadquizzComponent } from './loadquizz.component';

describe('LoadquizzComponent', () => {
  let component: LoadquizzComponent;
  let fixture: ComponentFixture<LoadquizzComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoadquizzComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LoadquizzComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
