import { Component } from '@angular/core';
import { UserModel } from '../../Model/user';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../Services/admin-service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-create-user',
  imports: [FormsModule, CommonModule],
  templateUrl: './create-user.html',
  styleUrl: './create-user.css',
})
export class CreateUser {

  constructor(
    private adminServ: AdminService,
    private router: Router,
    private toast: ToastrService
  ){}

  user: UserModel = {
    name: '',
    aadhar: '',
    mobile: '',
    email: '',
    password: '',
    accNo: '',
    balance: 0,
    accountType: '',
    status: ''
  };


  createUser() {
    this.adminServ.createUserService(this.user).subscribe({
      next:(data) => {
        this.toast.success(data);
        this.router.navigate(["/admin"]);
      },
      error:(err) => {
        this.toast.error("Something went wrong");
        this.toast.error(err.error);
        console.log(err);
      }
    });
  }

}
