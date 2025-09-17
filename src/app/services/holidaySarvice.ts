import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {Holiday} from '../models/holiday.model';


@Injectable({
  providedIn: 'root'
})
export class HolidayService {
  private apiBase = 'https://date.nager.at/api/v3';

  constructor(private http: HttpClient) {}

  getHolidays(countryCode: string, year: number): Observable<Holiday[]> {
    return this.http.get<Holiday[]>(`${this.apiBase}/PublicHolidays/${year}/${countryCode}`);
  }
}
