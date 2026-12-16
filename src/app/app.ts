import { Component, computed, signal } from '@angular/core';
import {
  Language,
  languageFlags,
  languageLabels,
  metadataByLanguage,
  TranslationKey,
  translations,
} from './translations';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly currentYear = new Date().getFullYear();
  protected readonly languages = Object.entries(languageLabels) as [Language, string][];
  protected readonly languageFlags = languageFlags;
  protected readonly language = signal<Language>(this.detectLanguage());
  protected readonly translation = computed(() => translations[this.language()]);

  protected t(key: TranslationKey): string {
    return this.translation()[key];
  }

  protected onLanguageChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.setLanguage(select.value as Language);
  }

  private detectLanguage(): Language {
    if (typeof window === 'undefined') {
      return 'en-GB';
    }

    const stored = window.localStorage.getItem('tallerlei-language');
    if (stored && Object.hasOwn(translations, stored)) {
      this.applyLanguageMetadata(stored as Language);
      return stored as Language;
    }

    const browserLanguages = window.navigator.languages?.length
      ? window.navigator.languages
      : [window.navigator.language];
    const match: Language = browserLanguages.some((language) =>
      language.toLowerCase().startsWith('de'),
    )
      ? 'de'
      : browserLanguages.some((language) => {
          const normalized = language.toLowerCase();
          return normalized.startsWith('zh');
        })
        ? 'zh-CN'
        : 'en-GB';
    this.applyLanguageMetadata(match);
    return match;
  }

  private setLanguage(language: Language): void {
    this.language.set(language);
    window.localStorage.setItem('tallerlei-language', language);
    this.applyLanguageMetadata(language);
  }

  private applyLanguageMetadata(language: Language): void {
    const metadata = metadataByLanguage[language];
    document.documentElement.lang = language;
    document.title = metadata.title;
    document
      .querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute('content', metadata.description);
    document
      .querySelector<HTMLMetaElement>('meta[property="og:locale"]')
      ?.setAttribute('content', metadata.ogLocale);
    document
      .querySelector<HTMLMetaElement>('meta[property="og:title"]')
      ?.setAttribute('content', metadata.title);
    document
      .querySelector<HTMLMetaElement>('meta[property="og:description"]')
      ?.setAttribute('content', metadata.description);
    document
      .querySelector<HTMLMetaElement>('meta[name="twitter:title"]')
      ?.setAttribute('content', metadata.title);
    document
      .querySelector<HTMLMetaElement>('meta[name="twitter:description"]')
      ?.setAttribute('content', metadata.description);
  }
}
