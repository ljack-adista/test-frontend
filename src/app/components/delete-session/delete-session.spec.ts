import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeleteSession } from './delete-session';

describe('DeleteSession', () => {
  let component: DeleteSession;
  let fixture: ComponentFixture<DeleteSession>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteSession],
    }).compileComponents();

    fixture = TestBed.createComponent(DeleteSession);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
