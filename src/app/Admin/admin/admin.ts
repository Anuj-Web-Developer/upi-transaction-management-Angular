import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-admin',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {

  constructor(
    private router: Router,
    private toast: ToastrService
  ){}

  logout(){
    this.toast.success("Logout Successfully");
    localStorage.removeItem('upitoken');
    localStorage.removeItem('role');
    this.router.navigate(["/login"]);
  }
}
