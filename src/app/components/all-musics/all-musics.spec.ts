import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllMusics } from './all-musics';

describe('AllMusics', () => {
  let component: AllMusics;
  let fixture: ComponentFixture<AllMusics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllMusics]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllMusics);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
