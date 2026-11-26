import { userEvent, within } from 'storybook/test';

export interface RegisterFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

/**
 * Helper dùng trong `play` function: gõ dữ liệu vào form giống người dùng thật.
 * Dùng chung cho story của form và của page để khỏi lặp code.
 */
export async function fillRegisterForm(
  root: HTMLElement,
  overrides: Partial<RegisterFormValues> = {},
): Promise<void> {
  const values: RegisterFormValues = {
    fullName: 'Nguyen Van A',
    email: 'a@example.com',
    password: '12345678',
    confirmPassword: '12345678',
    acceptTerms: true,
    ...overrides,
  };
  const canvas = within(root);

  if (values.fullName) await userEvent.type(canvas.getByLabelText(/^Họ và tên/), values.fullName);
  if (values.email) await userEvent.type(canvas.getByLabelText(/^Email/), values.email);
  if (values.password) await userEvent.type(canvas.getByLabelText(/^Mật khẩu/), values.password);
  if (values.confirmPassword) {
    await userEvent.type(canvas.getByLabelText(/^Nhập lại mật khẩu/), values.confirmPassword);
  }
  if (values.acceptTerms) await userEvent.click(canvas.getByRole('checkbox'));
}
