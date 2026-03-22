import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class NicknameValidationService {
  isValidNickname(nickname: string): Observable<boolean> {
    const isValid = nickname.toLowerCase().startsWith('a');
    return of(isValid).pipe(delay(500));
  }
}
