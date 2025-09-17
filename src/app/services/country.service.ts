import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {Country, CountryInfo} from '../models/country.model';
import {environment} from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private apiUrl = environment.apiBase

  constructor(private http: HttpClient) {}

  getCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.apiUrl}/AvailableCountries`)
  }

  getCountryInfoByCode(countryCode: string): Observable<CountryInfo> {
    return this.http.get<CountryInfo>(`${this.apiUrl}/CountryInfo/${countryCode}`)
  }
}
