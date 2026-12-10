import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { CardComponent } from './card/card.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent, CardComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render one card per post', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const cards = fixture.nativeElement.querySelectorAll('app-card');
    expect(cards.length).toBe(3);
  });

  it('should pass each post into its card', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const titles = Array.from(
      fixture.nativeElement.querySelectorAll('.title') as NodeListOf<HTMLElement>,
    ).map((el) => el.textContent?.trim());
    expect(titles).toEqual(['Neat Tree', 'Snowy Mountain', 'Mountain Biking']);
    const images = Array.from(
      fixture.nativeElement.querySelectorAll('img') as NodeListOf<HTMLImageElement>,
    ).map((el) => el.getAttribute('src'));
    expect(images).toEqual(['assets/tree.jpeg', 'assets/mountain.jpeg', 'assets/biking.jpeg']);
  });
});
