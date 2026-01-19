import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  selectedCity = '';

  emergency() {
    alert('Emergency Contact Clicked');
  }

  onCityChange(event: any) {
    this.selectedCity = event.target.value;
  }
}
