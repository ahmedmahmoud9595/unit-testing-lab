import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Status } from './status';

describe('Status component', () => {
  let component: Status;
  let fixture: ComponentFixture<Status>;
  let button: HTMLButtonElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Status],
    });

    fixture = TestBed.createComponent(Status);
    component = fixture.componentInstance;
    fixture.detectChanges();

    button = fixture.nativeElement.querySelector('#statusBtn');
  });

  it('should render initial status as "♥ 0" and button not liked', () => {
    expect(button.textContent).toContain('♥');
    expect(button.textContent).toContain('0');

    expect(component.isLiked()).toBeFalse();
    expect(button.classList.contains('liked')).toBeFalse();
  });

  it('should increment status to 1 and mark button as liked when clicked once', () => {
    button.click();
    fixture.detectChanges();

    expect(component.status()).toBe(1);
    expect(component.isLiked()).toBeTrue();

    expect(button.textContent).toContain('1');
    expect(button.classList.contains('liked')).toBeTrue();
  });

  it('should decrement status back to 0 and remove liked class when clicked twice', () => {
    button.click();
    button.click();
    fixture.detectChanges();

    expect(component.status()).toBe(0);
    expect(component.isLiked()).toBeFalse();

    expect(button.textContent).toContain('0');
    expect(button.classList.contains('liked')).toBeFalse();
  });
});
