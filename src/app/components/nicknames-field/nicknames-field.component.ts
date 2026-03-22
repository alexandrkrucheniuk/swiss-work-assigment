import { Component, effect, inject, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { NicknameValidationService } from '../../services/nickname-validation/nickname-validation.service';

@Component({
  selector: 'app-nicknames-field',
  imports: [CommonModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, FormsModule],
  templateUrl: './nicknames-field.component.html',
  styleUrl: './nicknames-field.component.css',
})
export class NicknamesFieldComponent {
  private readonly nicknameValidationService = inject(NicknameValidationService);
  private lastSyncedInputKey: string | null = null;

  readonly initialNicknames = input<string[]>([]);

  readonly nicknamesChange = output<string[]>();
  readonly nicknamesValidityChange = output<boolean>();

  nicknames = signal<string[]>([]);
  validationState = signal<Array<'pending' | 'valid' | 'invalid'>>([]);
  touchedState = signal<boolean[]>([]);
  private validationRunIds: number[] = [];

  constructor() {
    effect(() => {
      const initialValues = [...this.initialNicknames()];
      const inputKey = initialValues.join('\u0000');

      if (inputKey === this.lastSyncedInputKey) {
        return;
      }
      this.lastSyncedInputKey = inputKey;

      this.nicknames.set(initialValues);
      this.validationState.set(initialValues.map(() => 'pending'));
      this.touchedState.set(initialValues.map(() => true));
      initialValues.forEach((_, index) => this.validateNicknameAt(index));
      if (initialValues.length === 0) {
        this.emitNicknameValidity();
      }
    });
  }

  addNickname() {
    this.nicknames.update(list => [...list, '']);
    this.validationState.update(list => [...list, 'invalid']);
    this.touchedState.update(list => [...list, false]);
    this.notifyParent();
  }

  removeNickname(index: number) {
    this.nicknames.update(list => list.filter((_, i) => i !== index));
    this.validationState.update(list => list.filter((_, i) => i !== index));
    this.touchedState.update(list => list.filter((_, i) => i !== index));
    this.validationRunIds.splice(index, 1);
    this.notifyParent();
  }

  updateValue(index: number, value: string) {
    this.nicknames.update(list => {
      const newList = [...list];
      newList[index] = value;
      return newList;
    });
    this.validationState.update(list => {
      const next = [...list];
      next[index] = 'pending';
      return next;
    });
    this.touchedState.update(list => {
      const next = [...list];
      next[index] = true;
      return next;
    });
    this.validateNicknameAt(index);
    this.notifyParent();
  }

  private validateNicknameAt(index: number) {
    const currentValue = this.nicknames()[index] ?? '';
    const nextRunId = (this.validationRunIds[index] ?? 0) + 1;
    this.validationRunIds[index] = nextRunId;

    this.nicknameValidationService.isValidNickname(currentValue).subscribe((isValid) => {
        if (this.validationRunIds[index] !== nextRunId) {
          return;
        }

        this.validationState.update((list) => {
          if (index >= list.length) {
            return list;
          }

          const next = [...list];
          next[index] = isValid ? 'valid' : 'invalid';
          return next;
        });

        this.emitNicknameValidity();
      });
  }

  getStatus(index: number): 'pending' | 'valid' | 'invalid' {
    return this.validationState()[index] ?? 'invalid';
  }

  isTouched(index: number): boolean {
    return this.touchedState()[index] ?? false;
  }

  private emitNicknameValidity() {
    const states = this.validationState();
    const allValid = states.every((state) => state === 'valid');
    this.nicknamesValidityChange.emit(allValid);
  }

  private notifyParent() {
    this.nicknamesChange.emit(this.nicknames());
    this.emitNicknameValidity();
  }
}
