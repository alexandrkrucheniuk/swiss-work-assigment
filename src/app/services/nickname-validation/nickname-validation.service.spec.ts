import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { NicknameValidationService } from './nickname-validation.service';

describe('NicknameValidationService', () => {
  let service: NicknameValidationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NicknameValidationService);
  });

  it('returns true for nicknames that start with "a"', async () => {
    const result = await firstValueFrom(service.isValidNickname('alpha'));
    expect(result).toBe(true);
  });

  it('returns true for uppercase A as first letter', async () => {
    const result = await firstValueFrom(service.isValidNickname('Atlas'));
    expect(result).toBe(true);
  });

  it('returns false when nickname does not start with "a"', async () => {
    const result = await firstValueFrom(service.isValidNickname('gherkin'));
    expect(result).toBe(false);
  });
});
