import { Component } from '@angular/core';
import { RegisterPageComponent } from './features/register/register-page.component';

@Component({
  selector: 'app-root',
  imports: [RegisterPageComponent],
  template: `
    <main class="shell">
      <h1>ShareToLearn · Storybook demo</h1>
      <p class="hint">Thử email <code>taken@example.com</code> để thấy lỗi "email đã tồn tại".</p>
      <app-register-page />
    </main>
  `,
  styles: `
    .shell { max-width: 400px; margin: 48px auto; padding: 0 16px; }
    h1 { font-size: 18px; color: var(--color-muted); margin: 0 0 4px; }
    .hint { margin: 0 0 24px; font-size: 13px; color: var(--color-muted); }
  `,
})
export class App {}
