import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListSessionSites } from './list-session-sites';

describe('ListSessionSites', () => {
  let component: ListSessionSites;
  let fixture: ComponentFixture<ListSessionSites>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListSessionSites],
    }).compileComponents();

    fixture = TestBed.createComponent(ListSessionSites);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
