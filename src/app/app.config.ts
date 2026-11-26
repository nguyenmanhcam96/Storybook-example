import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { AuthService } from './core/auth.service';
import { FakeAuthService } from './core/fake-auth.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),
    // Demo: dùng backend giả để chạy `ng serve` mà không cần server thật.
    // Dự án thật: xóa dòng này, AuthService sẽ gọi API thật.
    { provide: AuthService, useClass: FakeAuthService },
  ],
};
