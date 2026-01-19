import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-complain-form',
  imports: [CommonModule],
  templateUrl: './complain-form.html',
  styleUrl: './complain-form.css',
})
export class ComplainForm {
  name = '';
  mobileNo = '';
  address = ''  ;
  issueDate = '';
  title = '';
  description = ''
  category = '';
  city = '';
  pincode = '';
  image = '';

  setName(event: any) {
    this.name = event.target.value;
  }
  setMobileNo(event: any) {
    this.mobileNo = event.target.value;
  }
  setAddress(event: any) {
    this.address = event.target.value;
  }

  setIssueDate(event: any) {
    this.issueDate = event.target.value;
  }

  setTitle(event: any) {
    this.title = event.target.value;
  }
  setDescription(event: any) {
    this.description = event.target.value;
  }
  setCategory(event: any) {
    this.category = event.target.value;
  }
  setcity(event: any) {
    this.city = event.target.value;
  }
  setpincode(event: any) {
    this.pincode = event.target.value;
  }
  setimage(event: any) {
    this.image = event.target.value;
  }

  handleSubmit() {
    console.log("Name: ", this.name);
  }

  addComplaint() {
    // Logic to add complaint goes here
    console.log('Complaint added:');
  }

}
