import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeleteSessionSite } from './delete-session-site';

describe('DeleteSessionSite', () => {
  let component: DeleteSessionSite;
  let fixture: ComponentFixture<DeleteSessionSite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteSessionSite],
    }).compileComponents();

    fixture = TestBed.createComponent(DeleteSessionSite);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
