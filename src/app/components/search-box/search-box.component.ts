import { Component, inject, OnInit } from '@angular/core'
import { CountryService } from '../../services/country.service'
import { Country } from '../../models/country.model'
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { map, Observable, startWith, take } from 'rxjs'
import { MatAutocomplete, MatAutocompleteTrigger, MatOption } from '@angular/material/autocomplete'
import { MatFormField, MatInput } from '@angular/material/input'
import { AsyncPipe } from '@angular/common'
import { RouterLink } from '@angular/router'

@Component({
  selector: 'app-search-box',
  imports: [
    FormsModule,
    MatFormField,
    MatAutocomplete,
    MatFormField,
    MatOption,
    MatAutocompleteTrigger,
    ReactiveFormsModule,
    MatInput,
    MatFormField,
    AsyncPipe,
    RouterLink,
  ],
  templateUrl: './search-box.component.html',
  standalone: true,
  styleUrl: './search-box.component.scss',
})
export class SearchBoxComponent implements OnInit {
  countries: Country[] = []
  filteredCountries$: Observable<Country[]>
  searchControl: FormControl = new FormControl('')
  countryService = inject(CountryService)

  constructor() {
    this.filteredCountries$ = new Observable()
  }

  ngOnInit(): void {
    this.loadCountries()
    this.filteredCountries$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      map((value: Country) => {
        return this.filter(value)
      })
    )
  }

  loadCountries() {
    this.countryService
      .getCountries()
      .pipe(take(1))
      .subscribe((data) => {
        this.countries = data
        this.searchControl.setValue('')
      })
  }

  filter(value: Country | string): Country[] {
    if (!value) return this.countries
    const filterValue = typeof value == 'object' ? value.name.toLowerCase() : value.toLowerCase()

    return this.countries.filter((c) => c.name.toLowerCase().includes(filterValue))
  }

  displayFn(country: Country): string {
    return country ? country.name : ''
  }
}
