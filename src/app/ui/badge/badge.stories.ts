import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { BadgeComponent } from './badge.component';

/** `label` đi qua <ng-content> nên không phải input: khai báo thêm để Controls chỉnh được. */
type BadgeArgs = {
  label: string;
  tone: 'info' | 'success' | 'warning' | 'danger';
};

const meta: Meta<BadgeArgs> = {
  title: 'UI/Badge',
  component: BadgeComponent,
  decorators: [moduleMetadata({ imports: [BadgeComponent] })],
  args: { label: 'Mới', tone: 'info' },
  // Có <ng-content> nên phải tự viết template
  render: (args) => ({
    props: args,
    template: `<ui-badge [tone]="tone">{{ label }}</ui-badge>`,
  }),
};
export default meta;

type Story = StoryObj<BadgeArgs>;

/** Story "trống": không có args riêng, chỉ dùng giá trị mặc định của meta. */
export const Blank: Story = {};

// ---- Dùng để viết live khi demo: bỏ comment hoặc gõ thêm ----
// export const Success: Story = { args: { tone: 'success', label: 'Hoàn tất' } };
// export const Danger: Story = { args: { tone: 'danger', label: 'Lỗi' } };
