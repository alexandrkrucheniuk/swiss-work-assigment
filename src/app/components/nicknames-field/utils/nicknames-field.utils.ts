import { NicknameRow, NicknameValidationStatus } from '../../../models/nickname-field.types';

export function createNicknameRowFromParent(value: string): NicknameRow {
  return {
    value,
    status: NicknameValidationStatus.PENDING,
    touched: true,
  };
}

export function createEmptyNicknameRow(): NicknameRow {
  return {
    value: '',
    status: NicknameValidationStatus.INVALID,
    touched: false,
  };
}
