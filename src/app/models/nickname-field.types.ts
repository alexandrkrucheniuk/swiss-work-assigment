export enum NicknameValidationStatus {
  PENDING = 'pending',
  VALID = 'valid',
  INVALID = 'invalid',
}

export interface NicknameRow {
  value: string;
  status: NicknameValidationStatus;
  touched: boolean;
}
