import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, within } from 'storybook/test';
import { InputComponent } from './input.component';

type InputArgs = {
  label: string;
  value: string;
  type: 'text' | 'email' | 'password';
  placeholder: string;
  hint: string;
  error: string | null;
  markRequired: boolean;
  disabled: boolean;
  valueChange: (value: string) => void;
};

const meta: Meta<InputArgs> = {
  title: 'UI/Input',
  component: InputComponent,
  decorators: [moduleMetadata({ imports: [InputComponent] })],
  parameters: { layout: 'centered' },
  args: {
    label: 'Email',
    value: '',
    type: 'text',
    placeholder: 'ban@congty.com',
    hint: '',
    error: null,
    markRequired: false,
    disabled: false,
    valueChange: fn(),
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 320px">
        <ui-input
          [label]="label"
          [value]="value"
          [type]="type"
          [placeholder]="placeholder"
          [hint]="hint"
          [error]="error"
          [markRequired]="markRequired"
          [disabled]="disabled"
          (valueChange)="valueChange($event)"
        />
      </div>
    `,
  }),
};
export default meta;

type Story = StoryObj<InputArgs>;

export const Default: Story = {};

export const WithHint: Story = {
  args: { label: 'Mật khẩu', type: 'password', hint: 'Tối thiểu 8 ký tự', placeholder: '' },
};

export const Required: Story = { args: { markRequired: true } };

export const WithValue: Story = { args: { value: 'cam@example.com' } };

export const WithError: Story = {
  args: { value: 'cam@', error: 'Email không đúng định dạng', markRequired: true },
};

export const Disabled: Story = {
  args: { value: 'khong-the-sua@example.com', disabled: true },
};

/** Interaction test: gõ chữ như người dùng thật rồi kiểm tra event `valueChange`. */
export const TypingEmitsValue: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText(/^Email/), 'cam@example.com');
    await expect(args.valueChange).toHaveBeenLastCalledWith('cam@example.com');
  },
};

/** Interaction test: có lỗi thì thông báo lỗi hiện ra và ô nhập được đánh dấu không hợp lệ. */
export const ShowsErrorMessage: Story = {
  args: { value: 'cam@', error: 'Email không đúng định dạng' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('alert')).toHaveTextContent('Email không đúng định dạng');
    await expect(canvas.getByLabelText(/^Email/)).toHaveAttribute('aria-invalid', 'true');
  },
};
