import { Component } from '@angular/core';

@Component({
  selector: 'app-signin',
  imports: [],
  templateUrl: './signin.html',
  styleUrl: './signin.css',
})
export class Signin {
  email = '';
  password = '';

  setemail(event: any) {
    this.email = event.target.value;
  }

  setpassword(event: any) {
    this.password = event.target.value;
  }

  handlesubmit() {
    console.log('Email:', this.email);
    console.log('Password:', this.password);
  }
}
