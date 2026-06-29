import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AdminService } from '../../Services/admin-service';
import { DepositModel } from '../../Model/deposit';


@Component({
  selector: 'app-deposit',
  imports: [FormsModule, CommonModule],
  templateUrl: './deposit.html',
  styleUrl: './deposit.css',
})
export class Deposit {

  constructor(
    private adminServ: AdminService,
    private toast: ToastrService,
    private router: Router
  ){}

  depositData: DepositModel = {
    accountNo:'',
    balance:0
  }

  deposit() {
    this.adminServ.depositService(this.depositData).subscribe({
      next:(data) => {
        this.toast.success(data);
        this.router.navigate(["/admin"]);
      },
      error:(err) => {
        this.toast.error(err.error);
        console.log(err);
      }
    });
  }

}
