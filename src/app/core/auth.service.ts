import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { RegisterPayload, RegisterResult } from './auth.models';

/** Service gọi API thật. Trong Storybook ta thay nó bằng bản mock, không cần backend. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  register(payload: RegisterPayload): Observable<RegisterResult> {
    return this.http.post<RegisterResult>('/api/auth/register', payload);
  }
}
