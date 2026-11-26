import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type BadgeTone = 'info' | 'success' | 'warning' | 'danger';

/**
 * Huy hiệu trạng thái nhỏ. Nội dung truyền qua `<ng-content>`.
 * Dùng để demo viết story mới từ đầu (xem badge.stories.ts).
 */
@Component({
  selector: 'ui-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span [class]="classes()"><ng-content /></span>`,
  styles: `
    .badge {
      display: inline-block;
      padding: 2px 10px;
      border-radius: 999px;
      font: 600 12px/1.6 system-ui, sans-serif;
    }
    .badge--info { background: #dbeafe; color: #1e40af; }
    .badge--success { background: #dcfce7; color: #166534; }
    .badge--warning { background: #fef3c7; color: #92400e; }
    .badge--danger { background: #fee2e2; color: #991b1b; }
  `,
})
export class BadgeComponent {
  readonly tone = input<BadgeTone>('info');
  protected readonly classes = computed(() => `badge badge--${this.tone()}`);
}
