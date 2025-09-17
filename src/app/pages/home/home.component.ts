import { Component } from '@angular/core';
import {SearchBoxComponent} from '../../components/search-box/search-box.component';
import {CountryWidgetComponent} from '../../components/country-widget/country-widget.component';

@Component({
  selector: 'app-home',
  imports: [
    SearchBoxComponent,
    CountryWidgetComponent
  ],
  templateUrl: './home.component.html',
  standalone: true,
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
