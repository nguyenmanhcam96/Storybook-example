import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { RegisterPayload } from '../../core/auth.models';
import { ButtonComponent } from '../../ui/button/button.component';
import { InputComponent } from '../../ui/input/input.component';

type FieldName = 'fullName' | 'email' | 'password' | 'confirmPassword' | 'acceptTerms';

const MESSAGES: Record<FieldName, Record<string, string>> = {
  fullName: {
    required: 'Vui lòng nhập họ tên',
    minlength: 'Họ tên tối thiểu 2 ký tự',
  },
  email: {
    required: 'Vui lòng nhập email',
    email: 'Email không đúng định dạng',
  },
  password: {
    required: 'Vui lòng nhập mật khẩu',
    minlength: 'Mật khẩu tối thiểu 8 ký tự',
  },
  confirmPassword: {
    required: 'Vui lòng nhập lại mật khẩu',
    mismatch: 'Mật khẩu nhập lại không khớp',
  },
  acceptTerms: {
    required: 'Bạn cần đồng ý điều khoản để tiếp tục',
  },
};

const passwordsMatch: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return password && confirm && password !== confirm ? { passwordMismatch: true } : null;
};

/**
 * Form đăng ký (presentational): không biết gì về API.
 * Nhận trạng thái qua `input`, báo kết quả ra ngoài qua `output`.
 * Đây là kiểu component "dễ làm story" nhất.
 */
@Component({
  selector: 'app-register-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent],
  template: `
    <form class="form" [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
      <h2 class="title">Tạo tài khoản</h2>

      @if (serverError(); as message) {
        <div class="alert" role="alert">{{ message }}</div>
      }

      <ui-input
        label="Họ và tên"
        formControlName="fullName"
        autocomplete="name"
        [markRequired]="true"
        [error]="errorFor('fullName')"
      />
      <ui-input
        label="Email"
        type="email"
        formControlName="email"
        autocomplete="email"
        placeholder="ban@congty.com"
        [markRequired]="true"
        [error]="errorFor('email')"
      />
      <ui-input
        label="Mật khẩu"
        type="password"
        formControlName="password"
        autocomplete="new-password"
        hint="Tối thiểu 8 ký tự"
        [markRequired]="true"
        [error]="errorFor('password')"
      />
      <ui-input
        label="Nhập lại mật khẩu"
        type="password"
        formControlName="confirmPassword"
        autocomplete="new-password"
        [markRequired]="true"
        [error]="errorFor('confirmPassword')"
      />

      <div>
        <label class="terms">
          <input type="checkbox" formControlName="acceptTerms" />
          Tôi đồng ý với điều khoản sử dụng
        </label>
        @if (errorFor('acceptTerms'); as message) {
          <p class="terms-error" role="alert">{{ message }}</p>
        }
      </div>

      <ui-button type="submit" [loading]="loading()" [fullWidth]="true">Đăng ký</ui-button>
    </form>
  `,
  styles: `
    :host { display: block; }
    .form { display: flex; flex-direction: column; gap: 16px; }
    .title { margin: 0; font-size: 22px; }
    .alert {
      padding: 10px 12px;
      border-radius: var(--radius, 8px);
      background: #fef2f2;
      color: #991b1b;
      border: 1px solid #fecaca;
      font-size: 14px;
    }
    .terms { display: flex; align-items: center; gap: 8px; font-size: 14px; }
    .terms-error { margin: 6px 0 0; font-size: 13px; color: var(--color-danger, #dc2626); }
  `,
})
export class RegisterFormComponent {
  /** Đang gọi API đăng ký: nút chuyển sang trạng thái loading. */
  readonly loading = input(false);

  /** Lỗi chung từ máy chủ (mất mạng, lỗi 500...). Hiện thành banner đầu form. */
  readonly serverError = input<string | null>(null);

  /** Lỗi riêng cho ô email từ máy chủ (vd email đã được đăng ký). */
  readonly emailError = input<string | null>(null);

  /** Phát ra dữ liệu đăng ký khi form hợp lệ và người dùng bấm "Đăng ký". */
  readonly submitted = output<RegisterPayload>();

  protected readonly form = inject(NonNullableFormBuilder).group(
    {
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]],
    },
    { validators: [passwordsMatch] },
  );

  private readonly submitAttempted = signal(false);

  /** Trả về thông báo lỗi để hiển thị, hoặc null nếu chưa cần báo lỗi. */
  protected errorFor(name: FieldName): string | null {
    const control = this.form.controls[name];
    if (!(control.touched || this.submitAttempted())) {
      return null;
    }
    if (name === 'email' && this.emailError()) {
      return this.emailError();
    }
    const firstError = Object.keys(control.errors ?? {})[0];
    if (firstError) {
      return MESSAGES[name][firstError] ?? 'Giá trị không hợp lệ';
    }
    if (name === 'confirmPassword' && this.form.hasError('passwordMismatch')) {
      return MESSAGES.confirmPassword['mismatch'];
    }
    return null;
  }

  protected onSubmit(): void {
    this.submitAttempted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid || this.loading()) {
      return;
    }
    const { fullName, email, password } = this.form.getRawValue();
    this.submitted.emit({ fullName, email, password });
  }
}
