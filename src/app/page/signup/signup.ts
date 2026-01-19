import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [CommonModule,RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  name = '';
  email = '';
  password = '';
  phone = '';
  cpass = '';

  setName(event: any){
    this.name = event.target.value;
  }

  setEmail(event: any){
    this.email = event.target.value;
  }

  setPassword(event: any){
    this.password = event.target.value;
  }

  setCpass(event: any){
    this.cpass = event.target.value;
  }

  setPhone(event: any){
    this.phone = event.target.value;
  }

  handleSubmit(){
    if(this.password !== this.cpass){
      alert("Passwords do not match!");
      return;
    }

    console.log("Name: ", this.name);

  }

}
