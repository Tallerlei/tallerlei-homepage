import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  afterEach(() => {
    localStorage.removeItem('tallerlei-language');
    document.documentElement.lang = 'en';
  });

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
    expect(compiled.textContent).toContain('Storyforge');
    expect(compiled.textContent).toContain('Portfolio Analyzer');
    expect(compiled.querySelector('a[href="https://discgolf.tallerlei.de/"]')).toBeTruthy();
    expect(
      compiled.querySelector('a[href="https://tallerlei.github.io/storyforge-rpg/"]'),
    ).toBeTruthy();
    expect(
      compiled.querySelector('a[href="https://github.com/Tallerlei/storyforge-rpg"]'),
    ).toBeTruthy();
    expect(compiled.querySelector('a[href="/impressum.html"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/datenschutz.html"]')).toBeTruthy();
  });

  it('should use a supported saved language and update the document metadata', () => {
    localStorage.setItem('tallerlei-language', 'de');
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(document.documentElement.lang).toBe('de');
    expect(compiled.querySelector('h1')?.textContent).toContain('Ich entwickle nützliche Software');
    expect(document.title).toContain('Programmierer Finsterwalde & Elbe-Elster');
    expect(compiled.querySelector('select')?.getAttribute('aria-label')).toBe('Sprache');
    expect(compiled.querySelector<HTMLSelectElement>('select')?.value).toBe('de');
  });

  it('should fall back to UK English for unsupported browser languages', () => {
    spyOnProperty(window.navigator, 'languages', 'get').and.returnValue(['fr-FR']);
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    expect(document.documentElement.lang).toBe('en-GB');
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain(
      'I build useful software',
    );
  });

  it('should keep embedded app previews in their original language', () => {
    localStorage.setItem('tallerlei-language', 'zh-CN');
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.deals-media')?.textContent).toContain('Opportunity monitor');
    expect(compiled.querySelector('.deals-media')?.textContent).toContain('Market window');
    expect(compiled.querySelector('.storyforge-media')?.textContent).toContain('ENGINE BEREIT');
    expect(compiled.querySelector('.storyforge-media')?.textContent).toContain(
      'LEGENDEN DES ARDENWALDS',
    );
    expect(compiled.querySelector('.analyzer-media')?.textContent).toContain('Concentration signal');
    expect(compiled.querySelector('.analyzer-media')?.textContent).toContain('Portfolio value');
  });
});
