import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the personal profile and project spotlights', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('I build useful software');
    expect(compiled.textContent).toContain('Finsterwalde Discgolf');
    expect(compiled.textContent).toContain('Kleinanzeigen Deals');
    expect(compiled.textContent).toContain('Portfolio Analyzer');
    expect(compiled.querySelector('a[href="https://discgolf.tallerlei.de/"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/impressum.html"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/datenschutz.html"]')).toBeTruthy();
  });
});
