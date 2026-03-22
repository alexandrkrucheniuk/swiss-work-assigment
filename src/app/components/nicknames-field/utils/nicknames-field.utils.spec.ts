import { NicknameValidationStatus } from '../../../models/nickname-field.types';
import { createEmptyNicknameRow, createNicknameRowFromParent } from './nicknames-field.utils';

describe('nicknames-field.utils', () => {
  it('createNicknameRowFromParent maps value and initial validation state', () => {
    const row = createNicknameRowFromParent('alpha');
    expect(row.value).toBe('alpha');
    expect(row.status).toBe(NicknameValidationStatus.PENDING);
    expect(row.touched).toBe(true);
  });

  it('createEmptyNicknameRow is invalid and untouched until user types', () => {
    const row = createEmptyNicknameRow();
    expect(row.value).toBe('');
    expect(row.status).toBe(NicknameValidationStatus.INVALID);
    expect(row.touched).toBe(false);
  });
});
