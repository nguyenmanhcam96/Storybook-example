import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError, timer, mergeMap } from 'rxjs';
import { RegisterPayload, RegisterResult } from './auth.models';
import { AuthService } from './auth.service';

/**
 * Backend giả để chạy `ng serve` mà không cần server.
 * Thử email `taken@example.com` để thấy lỗi "email đã tồn tại".
 */
@Injectable()
export class FakeAuthService implements Pick<AuthService, 'register'> {
  register(payload: RegisterPayload): Observable<RegisterResult> {
    if (payload.email.toLowerCase() === 'taken@example.com') {
      return timer(600).pipe(
        mergeMap(() => throwError(() => new HttpErrorResponse({ status: 409 }))),
      );
    }
    return of({ id: crypto.randomUUID(), email: payload.email }).pipe(delay(800));
  }
}
