import { inject, Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { Country, CountryInfo } from '../models/country.model'
import { environment } from '../../environments/environment'

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  http = inject(HttpClient)
  private apiUrl = environment.apiBase

  getCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.apiUrl}/AvailableCountries`)
  }

  getCountryInfoByCode(countryCode: string): Observable<CountryInfo> {
    return this.http.get<CountryInfo>(`${this.apiUrl}/CountryInfo/${countryCode}`)
  }
}
