import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ButtonComponent } from './button.component';

/**
 * `label` không phải input của component (nội dung nút đi qua <ng-content>),
 * nên ta khai báo thêm trong kiểu Args để Controls vẫn chỉnh được chữ trên nút.
 */
type ButtonArgs = {
  label: string;
  variant: 'primary' | 'secondary' | 'danger';
  size: 'sm' | 'md' | 'lg';
  type: 'button' | 'submit';
  disabled: boolean;
  loading: boolean;
  fullWidth: boolean;
  clicked: (event: MouseEvent) => void;
};

const meta: Meta<ButtonArgs> = {
  title: 'UI/Button',
  component: ButtonComponent,
  decorators: [moduleMetadata({ imports: [ButtonComponent] })],
  args: {
    label: 'Lưu thay đổi',
    variant: 'primary',
    size: 'md',
    type: 'button',
    disabled: false,
    loading: false,
    fullWidth: false,
    clicked: fn(), // spy: Storybook ghi lại mỗi lần event được phát ra (tab Actions)
  },
  argTypes: {
    label: { control: 'text', description: 'Chữ hiển thị trên nút (nội dung <ng-content>)' },
  },
  // Có <ng-content> => cần tự viết template để chèn `label` vào giữa thẻ
  render: (args) => ({
    props: args,
    template: `
      <ui-button
        [variant]="variant"
        [size]="size"
        [type]="type"
        [disabled]="disabled"
        [loading]="loading"
        [fullWidth]="fullWidth"
        (clicked)="clicked($event)"
      >{{ label }}</ui-button>
    `,
  }),
};
export default meta;

type Story = StoryObj<ButtonArgs>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: 'secondary', label: 'Huỷ' },
};

export const Danger: Story = {
  args: { variant: 'danger', label: 'Xoá tài khoản' },
};

export const Small: Story = { args: { size: 'sm' } };

export const Large: Story = { args: { size: 'lg' } };

export const Disabled: Story = { args: { disabled: true } };

export const Loading: Story = {
  args: { loading: true, label: 'Đang lưu...' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button');
    // Đang loading thì phải bị khoá để người dùng không bấm lặp
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
  },
};

/** Story không dùng args: trưng bày tất cả biến thể cạnh nhau để so sánh nhanh. */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap">
        <ui-button variant="primary">Primary</ui-button>
        <ui-button variant="secondary">Secondary</ui-button>
        <ui-button variant="danger">Danger</ui-button>
        <ui-button [disabled]="true">Disabled</ui-button>
        <ui-button [loading]="true">Loading</ui-button>
      </div>
    `,
  }),
};

/** Interaction test: bấm nút và kiểm tra event `clicked` được phát đúng 1 lần. */
export const EmitsClickEvent: Story = {
  args: { label: 'Gửi', clicked: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Gửi' }));
    await expect(args.clicked).toHaveBeenCalledTimes(1);
  },
};

/** Interaction test: nút bị khoá thì bấm vào không phát event. */
export const DisabledDoesNotEmit: Story = {
  args: { disabled: true, label: 'Gửi', clicked: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Gửi' })).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', { name: 'Gửi' }));
    await expect(args.clicked).not.toHaveBeenCalled();
  },
};
