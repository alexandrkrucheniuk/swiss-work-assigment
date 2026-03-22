import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { form, FormField, required, disabled } from '@angular/forms/signals';
import { Building } from '../../../models/building.model';
import { BuildingService } from '../../../services/building/building.service';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardTitle
} from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/list';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { NicknamesFieldComponent } from '../../../components/nicknames-field/nicknames-field.component';

@Component({
  selector: 'app-building-edit-page',
  imports: [
    MatCardActions,
    MatButton,
    MatDivider,
    MatCard,
    MatCardTitle,
    MatCardContent,
    MatCardHeader,
    MatFormField,
    MatLabel,
    MatInput,
    ReactiveFormsModule,
    RouterLink,
    FormField,
    NicknamesFieldComponent,
  ],
  templateUrl: './building-edit-page.component.html',
  styleUrl: './building-edit-page.component.scss',
})
export class BuildingEditPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly buildingService = inject(BuildingService);

  readonly buildingModel = signal<Building>({
    id: '',
    address: '',
    description: '',
    currentNicknames: [],
  });

  readonly buildingForm = form(this.buildingModel, (schemaPath) => {
    disabled(schemaPath.id);
    required(schemaPath.address, { message: 'Address is required' });
    required(schemaPath.description, { message: 'Description is required' });
  });

  readonly nicknamesValid = signal(true);

  constructor() {
    const buildingId = this.route.snapshot.paramMap.get('id');

    if (buildingId) {
      this.buildingService
        .getBuildingById(buildingId)
        .pipe(takeUntilDestroyed())
        .subscribe((building) => {
          if (building) {
            this.buildingForm.id().value.set(building.id);
            this.buildingForm.address().value.set(building.address);
            this.buildingForm.description().value.set(building.description);
            this.buildingForm.currentNicknames().value.set(building.currentNicknames);
          }
        });
    }
  }

  onSave(): void {
    if (this.buildingForm().valid()) {
      console.log('Save', this.buildingForm().value());
    }
  }

  onNicknamesChange(nicknames: string[]): void {
    this.buildingForm.currentNicknames().value.set(nicknames);
  }

  onNicknamesValidityChange(isValid: boolean): void {
    this.nicknamesValid.set(isValid);
  }
}
