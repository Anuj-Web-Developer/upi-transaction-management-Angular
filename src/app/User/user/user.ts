import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { UserModel } from '../../Model/user';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { DepositModel } from '../../Model/deposit';


@Component({
  selector: 'app-user',
  imports: [RouterOutlet, RouterLink,FormsModule],
  templateUrl: './user.html',
  styleUrl: './user.css',
})

export class User {

  constructor(
    private toast: ToastrService,
    private router: Router
  ){}

  logout(){
    this.toast.success("Logout Successfully");
    localStorage.removeItem('upitoken');
    localStorage.removeItem('role');
    this.router.navigate(["/login"]);
  }

 

}
