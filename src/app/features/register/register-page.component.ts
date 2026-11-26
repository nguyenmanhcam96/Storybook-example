import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { RegisterPayload, RegisterResult } from '../../core/auth.models';
import { AuthService } from '../../core/auth.service';
import { RegisterFormComponent } from './register-form.component';

/**
 * Trang đăng ký (container): nối form với AuthService.
 * Trong Storybook ta thay AuthService bằng mock để xem được mọi kịch bản server.
 */
@Component({
  selector: 'app-register-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RegisterFormComponent],
  template: `
    <app-register-form
      [loading]="loading()"
      [serverError]="serverError()"
      [emailError]="emailError()"
      (submitted)="register($event)"
    />
    @if (result(); as r) {
      <p class="success" role="status">Đăng ký thành công! Chào mừng {{ r.email }}</p>
    }
  `,
  styles: `
    .success {
      margin: 16px 0 0;
      padding: 10px 12px;
      border-radius: var(--radius, 8px);
      background: #f0fdf4;
      color: #166534;
      border: 1px solid #bbf7d0;
      font-size: 14px;
    }
  `,
})
export class RegisterPageComponent {
  private readonly auth = inject(AuthService);

  protected readonly loading = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly emailError = signal<string | null>(null);
  protected readonly result = signal<RegisterResult | null>(null);

  protected register(payload: RegisterPayload): void {
    this.loading.set(true);
    this.serverError.set(null);
    this.emailError.set(null);
    this.result.set(null);

    this.auth
      .register(payload)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => this.result.set(res),
        error: (err: HttpErrorResponse) => {
          if (err.status === 409) {
            this.emailError.set('Email này đã được đăng ký');
          } else {
            this.serverError.set('Không thể kết nối máy chủ, vui lòng thử lại sau.');
          }
        },
      });
  }
}
