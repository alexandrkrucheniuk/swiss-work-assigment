import { Component, computed, inject, input, OnInit, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { NicknameRow, NicknameValidationStatus } from '../../models/nickname-field.types';
import { createEmptyNicknameRow, createNicknameRowFromParent } from './utils/nicknames-field.utils';
import { NicknameValidationService } from '../../services/nickname-validation/nickname-validation.service';

@Component({
  selector: 'app-nicknames-field',
  imports: [CommonModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, FormsModule],
  templateUrl: './nicknames-field.component.html',
  styleUrl: './nicknames-field.component.css',
})
export class NicknamesFieldComponent implements OnInit {
  protected readonly NicknameValidationStatus = NicknameValidationStatus;

  private readonly nicknameValidator = inject(NicknameValidationService);

  readonly initialNicknames = input<string[]>([]);
  readonly nicknamesChange = output<string[]>();
  readonly nicknamesValidityChange = output<boolean>();

  readonly nicknameRows = signal<NicknameRow[]>([]);
  readonly nicknames = computed(() => this.nicknameRows().map((row) => row.value));

  ngOnInit(): void {
    this.applyParentNicknameSnapshot(this.initialNicknames());
  }

  addNickname(): void {
    this.nicknameRows.update((prev) => [...prev, createEmptyNicknameRow()]);
    this.emitValuesAndValidity();
  }

  removeNickname(index: number): void {
    this.nicknameRows.update((prev) => prev.filter((_, i) => i !== index));
    this.emitValuesAndValidity();
  }

  onNicknameChange(index: number, value: string): void {
    this.nicknameRows.update((prev) => {
      const next = [...prev];
      const row = next[index];
      if (!row) {
        return prev;
      }
      next[index] = { ...row, value, touched: true };
      return next;
    });
    this.validateRow(index);
    this.emitValuesAndValidity();
  }

  private applyParentNicknameSnapshot(values: readonly string[]): void {
    this.nicknameRows.set(values.map((value) => createNicknameRowFromParent(value)));
    values.forEach((_, index) => this.validateRow(index));
    if (values.length === 0) {
      this.emitValidity();
    }
  }

  private validateRow(index: number): void {
    const row = this.nicknameRows()[index];
    if (!row) {
      return;
    }
    const text = row.value;

    this.nicknameRows.update((prev) => {
      const next = [...prev];
      const current = next[index];
      if (!current) {
        return prev;
      }
      next[index] = { ...current, status: NicknameValidationStatus.PENDING };
      return next;
    });

    this.nicknameValidator.isValidNickname(text).subscribe((isValid) => {
      this.nicknameRows.update((prev) => {
        const current = prev[index];
        if (!current) {
          return prev;
        }
        const next = [...prev];
        next[index] = {
          ...current,
          status: isValid ? NicknameValidationStatus.VALID : NicknameValidationStatus.INVALID,
        };
        return next;
      });
      this.emitValidity();
    });
  }

  private emitValidity(): void {
    const allValid = this.nicknameRows().every((row) => row.status === NicknameValidationStatus.VALID);
    this.nicknamesValidityChange.emit(allValid);
  }

  private emitValuesAndValidity(): void {
    this.nicknamesChange.emit(this.nicknames());
    this.emitValidity();
  }
}
