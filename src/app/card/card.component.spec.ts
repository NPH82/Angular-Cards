import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardComponent } from './card.component';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should show its inputs', () => {
    fixture.componentRef.setInput('title', 'Neat Tree');
    fixture.componentRef.setInput('imageUrl', 'assets/tree.jpeg');
    fixture.componentRef.setInput('username', 'nature');
    fixture.componentRef.setInput('content', 'I saw a neat tree today');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.title')?.textContent?.trim()).toBe('Neat Tree');
    expect(el.querySelector('.subtitle')?.textContent?.trim()).toBe('@nature');
    expect(el.querySelector('.content')?.textContent?.trim()).toBe('I saw a neat tree today');
    expect(el.querySelector('img')?.getAttribute('src')).toBe('assets/tree.jpeg');
  });
});
