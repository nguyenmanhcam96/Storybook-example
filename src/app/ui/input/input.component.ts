import { ChangeDetectionStrategy, Component, computed, forwardRef, input, model } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextId = 0;

/**
 * Ô nhập liệu có label, gợi ý (hint) và thông báo lỗi.
 * Dùng được cả độc lập (`[value]`) lẫn với Reactive Forms (`formControlName`).
 */
@Component({
  selector: 'ui-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => InputComponent), multi: true },
  ],
  template: `
    <div class="field">
      <label class="label" [attr.for]="inputId">
        {{ label() }}
        @if (markRequired()) {
          <span class="req" aria-hidden="true">*</span>
        }
      </label>
      <input
        class="control"
        [class.control--error]="!!error()"
        [id]="inputId"
        [attr.type]="type()"
        [attr.placeholder]="placeholder() || null"
        [attr.autocomplete]="autocomplete()"
        [value]="value()"
        [disabled]="disabled()"
        [attr.aria-invalid]="!!error()"
        [attr.aria-describedby]="describedBy()"
        (input)="onInput($event)"
        (blur)="onTouched()"
      />
      @if (error(); as message) {
        <p class="message message--error" [id]="errorId" role="alert">{{ message }}</p>
      } @else if (hint()) {
        <p class="message" [id]="hintId">{{ hint() }}</p>
      }
    </div>
  `,
  styles: `
    :host { display: block; }
    .field { display: flex; flex-direction: column; gap: 6px; }
    .label { font-size: 14px; font-weight: 600; color: var(--color-text, #1f2937); }
    .req { color: var(--color-danger, #dc2626); margin-left: 2px; }
    .control {
      padding: 10px 12px;
      font: inherit;
      border: 1px solid var(--color-border, #d1d5db);
      border-radius: var(--radius, 8px);
      background: #fff;
      color: var(--color-text, #1f2937);
    }
    .control:focus-visible { outline: 3px solid #a5b4fc; outline-offset: 1px; border-color: var(--color-primary, #4f46e5); }
    .control:disabled { background: var(--color-surface, #f3f4f6); cursor: not-allowed; }
    .control--error { border-color: var(--color-danger, #dc2626); }
    .message { margin: 0; font-size: 13px; color: var(--color-muted, #6b7280); }
    .message--error { color: var(--color-danger, #dc2626); }
  `,
})
export class InputComponent implements ControlValueAccessor {
  /** Nhãn hiển thị phía trên ô nhập. */
  readonly label = input.required<string>();

  /** Giá trị hiện tại. Dùng `[(value)]` để binding hai chiều. */
  readonly value = model('');

  /** Loại ô nhập. */
  readonly type = input<'text' | 'email' | 'password'>('text');

  /** Chữ gợi ý mờ khi ô trống. */
  readonly placeholder = input('');

  /** Dòng hướng dẫn nhỏ bên dưới (ẩn khi đang có lỗi). */
  readonly hint = input('');

  /** Thông báo lỗi. Có giá trị thì ô chuyển sang trạng thái lỗi và đọc được bởi screen reader. */
  readonly error = input<string | null>(null);

  /** Hiện dấu * bắt buộc cạnh nhãn (chỉ là dấu hiệu, validate do form đảm nhiệm). */
  readonly markRequired = input(false);

  /** Gợi ý autofill cho trình duyệt (vd `email`, `new-password`). */
  readonly autocomplete = input('off');

  /** Vô hiệu hóa ô nhập. Form tự bật/tắt qua `setDisabledState`. */
  readonly disabled = model(false);

  protected readonly inputId = `ui-input-${nextId++}`;
  protected readonly errorId = `${this.inputId}-error`;
  protected readonly hintId = `${this.inputId}-hint`;

  protected readonly describedBy = computed(() =>
    this.error() ? this.errorId : this.hint() ? this.hintId : null,
  );

  private onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected onInput(event: Event): void {
    const next = (event.target as HTMLInputElement).value;
    this.value.set(next);
    this.onChange(next);
  }

  // --- ControlValueAccessor: cầu nối với Reactive Forms ---
  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }
}
