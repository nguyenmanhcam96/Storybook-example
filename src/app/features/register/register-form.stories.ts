import { type Meta, type StoryObj, componentWrapperDecorator } from '@storybook/angular';
import { expect, fn, userEvent, within } from 'storybook/test';
import { RegisterPayload } from '../../core/auth.models';
import { RegisterFormComponent } from './register-form.component';
import { fillRegisterForm } from './register-form.story-utils';

type RegisterFormArgs = {
  loading: boolean;
  serverError: string | null;
  emailError: string | null;
  submitted: (payload: RegisterPayload) => void;
};

const meta: Meta<RegisterFormArgs> = {
  title: 'Features/Register/Form',
  component: RegisterFormComponent,
  parameters: { layout: 'centered' },
  // Bọc mỗi story trong khung rộng 380px, giống chỗ nó nằm trong app thật
  decorators: [
    componentWrapperDecorator((story) => `<div style="width: 380px">${story}</div>`),
  ],
  args: {
    loading: false,
    serverError: null,
    emailError: null,
    submitted: fn(),
  },
};
export default meta;

type Story = StoryObj<RegisterFormArgs>;

const submitButton = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: 'Đăng ký' });

/** Trạng thái ban đầu khi người dùng mới mở trang. */
export const Empty: Story = {};

/** Bấm "Đăng ký" khi chưa nhập gì: phải thấy lỗi và KHÔNG gửi dữ liệu đi. */
export const ShowsValidationErrors: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(submitButton(canvasElement));
    const canvas = within(canvasElement);
    await expect(await canvas.findByText('Vui lòng nhập họ tên')).toBeVisible();
    await expect(await canvas.findByText('Vui lòng nhập email')).toBeVisible();
    await expect(args.submitted).not.toHaveBeenCalled();
  },
};

export const PasswordMismatch: Story = {
  play: async ({ canvasElement, args }) => {
    await fillRegisterForm(canvasElement, { confirmPassword: '87654321' });
    await userEvent.click(submitButton(canvasElement));
    await expect(
      await within(canvasElement).findByText('Mật khẩu nhập lại không khớp'),
    ).toBeVisible();
    await expect(args.submitted).not.toHaveBeenCalled();
  },
};

/** Đang chờ API: nút phải bị khoá để tránh gửi lặp. */
export const Loading: Story = {
  args: { loading: true },
  play: async ({ canvasElement }) => {
    await expect(submitButton(canvasElement)).toBeDisabled();
  },
};

export const ServerError: Story = {
  args: { serverError: 'Không thể kết nối máy chủ, vui lòng thử lại sau.' },
};

/** Server trả 409: lỗi hiện ngay tại ô email, không phải banner chung. */
export const EmailAlreadyUsed: Story = {
  args: { emailError: 'Email này đã được đăng ký' },
  play: async ({ canvasElement }) => {
    await fillRegisterForm(canvasElement);
    await userEvent.click(submitButton(canvasElement));
    await expect(
      await within(canvasElement).findByText('Email này đã được đăng ký'),
    ).toBeVisible();
  },
};

/** Luồng thành công: điền hợp lệ -> bấm Đăng ký -> output `submitted` mang đúng dữ liệu. */
export const SubmitsValidData: Story = {
  play: async ({ canvasElement, args }) => {
    await fillRegisterForm(canvasElement);
    await userEvent.click(submitButton(canvasElement));
    await expect(args.submitted).toHaveBeenCalledWith({
      fullName: 'Nguyen Van A',
      email: 'a@example.com',
      password: '12345678',
    });
  },
};
