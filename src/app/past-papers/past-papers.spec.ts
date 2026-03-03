import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PastPapers } from './past-papers';

describe('PastPapers', () => {
  let component: PastPapers;
  let fixture: ComponentFixture<PastPapers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PastPapers],
    }).compileComponents();

    fixture = TestBed.createComponent(PastPapers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
