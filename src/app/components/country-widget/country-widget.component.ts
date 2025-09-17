import { Component, inject, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { MatCardModule } from '@angular/material/card'
import { CountryService } from '../../services/country.service'
import { Country } from '../../models/country.model'
import { Holiday } from '../../models/holiday.model'
import { take } from 'rxjs'
import { HolidayService } from '../../services/holidaySarvice'
import { RouterLink } from '@angular/router'

@Component({
  selector: 'app-country-widget',
  standalone: true,
  imports: [CommonModule, MatCardModule, RouterLink],
  templateUrl: './country-widget.component.html',
  styleUrls: ['./country-widget.component.scss'],
})
export class CountryWidgetComponent implements OnInit {
  countryService = inject(CountryService)
  holidayService = inject(HolidayService)
  countries: Country[] = []
  randomCountries: Country[] = []
  nextHolidays: Record<string, Holiday> = {}

  ngOnInit(): void {
    this.loadCountries()
  }

  loadCountries() {
    this.countryService
      .getCountries()
      .pipe(take(1))
      .subscribe((data) => {
        this.countries = data
        this.pickRandomCountries()
        this.loadNextHolidays()
      })
  }

  pickRandomCountries() {
    const shuffled = [...this.countries].sort(() => 0.5 - Math.random())
    this.randomCountries = shuffled.slice(0, 3)
  }

  loadNextHolidays() {
    const currentYear = new Date().getFullYear()
    this.randomCountries.forEach((country) => {
      this.holidayService
        .getHolidays(country.countryCode, currentYear)
        .pipe(take(1))
        .subscribe((holidays) => {
          const nextHoliday = this.getNextHolidayFromArray(holidays)
          if (nextHoliday) {
            this.nextHolidays[country.countryCode] = nextHoliday
          } else {
            // in case no upcoming holidays for current year
            this.holidayService
              .getHolidays(country.countryCode, currentYear + 1)
              .pipe(take(1))
              .subscribe((holidaysOfTheNextYear) => {
                const nextHolidayOfTheNextYear = this.getNextHolidayFromArray(holidaysOfTheNextYear)

                if (nextHolidayOfTheNextYear)
                  this.nextHolidays[country.countryCode] = nextHolidayOfTheNextYear
              })
          }
        })
    })
  }

  getNextHolidayFromArray(holidays: Holiday[]): Holiday {
    const today = new Date()
    return holidays
      .map((h) => ({ ...h, dateObj: new Date(h.date) }))
      .filter((h) => h.dateObj >= today)
      .sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime())[0]
  }
}
