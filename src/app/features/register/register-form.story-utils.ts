import { userEvent, within } from 'storybook/test';

export interface RegisterFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

/** Nghỉ giữa các hành động (ms) để người xem kịp theo dõi. */
export const STEP_DELAY = 2000;
/** Khoảng cách giữa mỗi ký tự khi gõ (ms). */
export const TYPING_DELAY = 50;

export const pause = (ms: number = STEP_DELAY) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Helper dùng trong `play` function: gõ dữ liệu vào form giống người dùng thật.
 * Dùng chung cho story của form và của page để khỏi lặp code.
 * Gõ từng ký tự cách nhau TYPING_DELAY, nghỉ STEP_DELAY giữa mỗi ô.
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
  const typeSlowly = async (label: RegExp, text: string) => {
    await userEvent.type(canvas.getByLabelText(label), text, { delay: TYPING_DELAY });
    await pause();
  };

  if (values.fullName) await typeSlowly(/^Họ và tên/, values.fullName);
  if (values.email) await typeSlowly(/^Email/, values.email);
  if (values.password) await typeSlowly(/^Mật khẩu/, values.password);
  if (values.confirmPassword) await typeSlowly(/^Nhập lại mật khẩu/, values.confirmPassword);
  if (values.acceptTerms) {
    await userEvent.click(canvas.getByRole('checkbox'));
    await pause();
  }
}
