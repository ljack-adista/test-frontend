import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateSessionSite } from './create-session-site';

describe('CreateSessionSite', () => {
  let component: CreateSessionSite;
  let fixture: ComponentFixture<CreateSessionSite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateSessionSite],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateSessionSite);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
