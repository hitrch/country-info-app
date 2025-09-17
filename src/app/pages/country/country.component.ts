import { Component, inject, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { CommonModule } from '@angular/common'
import { CountryService } from '../../services/country.service'
import { MatButtonModule } from '@angular/material/button'
import { MatCardModule } from '@angular/material/card'
import { MatListModule } from '@angular/material/list'
import { Holiday } from '../../models/holiday.model'
import { take } from 'rxjs'
import { CountryInfo } from '../../models/country.model'
import { HolidayService } from '../../services/holidaySarvice'
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table'

@Component({
  selector: 'app-country',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatListModule,
    MatTable,
    MatCell,
    MatHeaderCell,
    MatColumnDef,
    MatCellDef,
    MatHeaderCellDef,
    MatHeaderRow,
    MatRow,
    MatRowDef,
    MatHeaderRowDef,
  ],
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.scss'],
})
export class CountryComponent implements OnInit {
  route = inject(ActivatedRoute)
  countryService = inject(CountryService)
  holidayService = inject(HolidayService)
  countryCode!: string
  country?: CountryInfo
  holidays: Holiday[] = []
  year = new Date().getFullYear()
  years: number[] = Array.from({ length: 11 }, (_, i) => 2020 + i)

  displayedColumns: string[] = ['date', 'localName', 'name', 'type']

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.countryCode = params['countryCode']
      this.countryService
        .getCountryInfoByCode(this.countryCode)
        .pipe(take(1))
        .subscribe((country) => {
          this.country = country
        })
    })
    this.loadHolidays()
  }

  loadHolidays() {
    if (!this.countryCode) return
    this.holidayService
      .getHolidays(this.countryCode, this.year)
      .pipe(take(1))
      .subscribe((data) => {
        this.holidays = data
      })
  }

  changeYear(newYear: number) {
    this.year = newYear
    this.loadHolidays()
  }
}
