import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import buildingsData from '../../../assets/data/buildings.json';

export interface Building {
  id: string;
  address: string;
  description: string;
  currentNicknames: string[];
}

@Injectable({ providedIn: 'root' })
export class BuildingService {
  buildings: Building[] = buildingsData;

  getBuildings(): Observable<Building[]> {
    return of(this.buildings);
  }

  getBuildingById(id: string): Observable<Building | undefined> {
    const building = this.buildings.find(b => b.id === id);
    return of(building);
  }
}
