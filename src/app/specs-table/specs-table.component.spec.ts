import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecsTableComponent } from './specs-table.component';

describe('SpecsTableComponent', () => {
  let component: SpecsTableComponent;
  let fixture: ComponentFixture<SpecsTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpecsTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpecsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
