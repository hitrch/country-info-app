import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {Country, CountryInfo} from '../models/country.model';


@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private apiBase = 'https://date.nager.at/api/v3';

  constructor(private http: HttpClient) {}

  getCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.apiBase}/AvailableCountries`);
  }

  getCountryInfoByCode(countryCode: string): Observable<CountryInfo> {
    return this.http.get<CountryInfo>(`${this.apiBase}/CountryInfo/${countryCode}`);
  }
}
