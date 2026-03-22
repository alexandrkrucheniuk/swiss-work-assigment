import { Component, Input } from '@angular/core';
import { Building } from '../../services/building/building.service';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
} from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-building-item',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardSubtitle,
    MatIcon,
    MatCardContent,
    MatCardActions,
    SlicePipe,
    RouterLink,
    MatButton,
  ],
  templateUrl: './building-item.component.html',
  styleUrl: './building-item.component.css',
})
export class BuildingItemComponent {
  @Input() building!: Building;
}
