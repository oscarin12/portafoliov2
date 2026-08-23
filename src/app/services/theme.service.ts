import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'theme';
  isDark = signal<boolean>(false);

  constructor() {
    const stored = localStorage.getItem(this.storageKey);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.setDark(stored ? stored === 'dark' : prefersDark);
  }

  toggle() {
    this.setDark(!this.isDark());
  }

  private setDark(value: boolean) {
    this.isDark.set(value);
    document.documentElement.classList.toggle('dark', value);
    localStorage.setItem(this.storageKey, value ? 'dark' : 'light');
  }
}
