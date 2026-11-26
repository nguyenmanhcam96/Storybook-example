import { HttpErrorResponse } from '@angular/common/http';
import {
  type Meta,
  type StoryObj,
  applicationConfig,
  componentWrapperDecorator,
} from '@storybook/angular';
import { delay, of, throwError } from 'rxjs';
import { expect, userEvent, within } from 'storybook/test';
import { AuthService } from '../../core/auth.service';
import { fillRegisterForm } from './register-form.story-utils';
import { RegisterPageComponent } from './register-page.component';

/**
 * Thay AuthService thật bằng bản mock chỉ với vài dòng.
 * Không cần backend, không cần database, vẫn xem được MỌI kịch bản phản hồi của server.
 */
const withMockAuth = (register: AuthService['register']) =>
  applicationConfig({
    providers: [{ provide: AuthService, useValue: { register } }],
  });

const meta: Meta<RegisterPageComponent> = {
  title: 'Features/Register/Page (mock API)',
  component: RegisterPageComponent,
  parameters: { layout: 'centered' },
  decorators: [
    componentWrapperDecorator((story) => `<div style="width: 380px">${story}</div>`),
  ],
};
export default meta;

type Story = StoryObj<RegisterPageComponent>;

const submit = async (canvasElement: HTMLElement) => {
  await fillRegisterForm(canvasElement);
  await userEvent.click(within(canvasElement).getByRole('button', { name: 'Đăng ký' }));
};

export const Success: Story = {
  decorators: [withMockAuth((payload) => of({ id: 'u_1', email: payload.email }).pipe(delay(300)))],
  play: async ({ canvasElement }) => {
    await submit(canvasElement);
    await expect(await within(canvasElement).findByText(/Đăng ký thành công/)).toBeVisible();
  },
};

export const EmailAlreadyUsed: Story = {
  decorators: [
    withMockAuth(() => throwError(() => new HttpErrorResponse({ status: 409 }))),
  ],
  play: async ({ canvasElement }) => {
    await submit(canvasElement);
    await expect(await within(canvasElement).findByText('Email này đã được đăng ký')).toBeVisible();
  },
};

export const ServerDown: Story = {
  decorators: [
    withMockAuth(() => throwError(() => new HttpErrorResponse({ status: 500 }))),
  ],
  play: async ({ canvasElement }) => {
    await submit(canvasElement);
    await expect(await within(canvasElement).findByText(/Không thể kết nối máy chủ/)).toBeVisible();
  },
};

/** API chậm 1 phút: dùng để mắt thường kiểm tra spinner và nút bị khoá. */
export const SlowNetwork: Story = {
  decorators: [
    withMockAuth((payload) => of({ id: 'u_2', email: payload.email }).pipe(delay(60_000))),
  ],
};
