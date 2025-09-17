import { inject, Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { Holiday } from '../models/holiday.model'
import { environment } from '../../environments/environment'

@Injectable({
  providedIn: 'root',
})
export class HolidayService {
  http = inject(HttpClient)
  private apiUrl = environment.apiBase

  getHolidays(countryCode: string, year: number): Observable<Holiday[]> {
    return this.http.get<Holiday[]>(`${this.apiUrl}/PublicHolidays/${year}/${countryCode}`)
  }
}
