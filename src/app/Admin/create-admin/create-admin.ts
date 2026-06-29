import { Component } from '@angular/core';
import { AdminService } from '../../Services/admin-service';
import { AdminModel } from '../../Model/admin';
import { CommonModule} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './create-admin.html',
  styleUrl: './create-admin.css',

})
export class CreateAdmin {

  constructor(
    private adminServ: AdminService,
    private toast: ToastrService,
    private router: Router
  ) { }

  adminData: AdminModel = {
    name:'',
    mobile:'',
    aadhar:'',
    email:'',
    password:''
  }
  createAdmin() {
    this.adminServ.createAdminService(this.adminData).subscribe({
      next:(data) => {
        this.toast.success(data);
        this.router.navigate(["/admin"]);
      },
      error:(err) => {
        this.toast.error("Something went wrong");
        console.log(err);
      }
    });
  }

}
