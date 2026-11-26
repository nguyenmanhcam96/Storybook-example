import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

/**
 * Nút bấm dùng chung của UI kit.
 * Nội dung nút (chữ, icon) truyền qua `<ng-content>`.
 */
@Component({
  selector: 'ui-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.display]': 'fullWidth() ? "block" : "inline-block"' },
  template: `
    <button
      [class]="classes()"
      [attr.type]="type()"
      [disabled]="disabled() || loading()"
      [attr.aria-busy]="loading()"
      (click)="clicked.emit($event)"
    >
      @if (loading()) {
        <span class="spinner" aria-hidden="true"></span>
      }
      <span><ng-content /></span>
    </button>
  `,
  styles: `
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      border: 1px solid transparent;
      border-radius: var(--radius, 8px);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.15s;
    }
    .btn:focus-visible {
      outline: 3px solid #a5b4fc;
      outline-offset: 2px;
    }
    .btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .btn--sm { padding: 6px 12px; font-size: 13px; }
    .btn--md { padding: 10px 18px; font-size: 15px; }
    .btn--lg { padding: 14px 24px; font-size: 17px; }

    .btn--primary { background: var(--color-primary, #4f46e5); color: #fff; }
    .btn--primary:hover:not(:disabled) { background: var(--color-primary-hover, #4338ca); }

    .btn--secondary { background: #fff; color: var(--color-text, #1f2937); border-color: var(--color-border, #d1d5db); }
    .btn--secondary:hover:not(:disabled) { background: var(--color-surface, #f3f4f6); }

    .btn--danger { background: var(--color-danger, #dc2626); color: #fff; }
    .btn--danger:hover:not(:disabled) { background: var(--color-danger-hover, #b91c1c); }

    .spinner {
      width: 14px;
      height: 14px;
      border: 2px solid currentColor;
      border-right-color: transparent;
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `,
})
export class ButtonComponent {
  /** Kiểu hiển thị: `primary` cho hành động chính, `secondary` cho hành động phụ, `danger` cho hành động nguy hiểm. */
  readonly variant = input<'primary' | 'secondary' | 'danger'>('primary');

  /** Kích thước nút. */
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  /** Thuộc tính `type` của thẻ button gốc. Dùng `submit` khi nút nằm trong form. */
  readonly type = input<'button' | 'submit'>('button');

  /** Vô hiệu hóa nút. */
  readonly disabled = input(false);

  /** Đang xử lý: hiện spinner và khóa nút để tránh bấm lặp. */
  readonly loading = input(false);

  /** Nút rộng bằng container cha. */
  readonly fullWidth = input(false);

  /** Phát ra khi người dùng bấm nút (không phát khi nút bị disabled/loading). */
  readonly clicked = output<MouseEvent>();

  protected readonly classes = computed(
    () => `btn btn--${this.variant()} btn--${this.size()}`,
  );
}
