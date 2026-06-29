import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { UserService } from '../../Services/user-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepositModel } from '../../Model/deposit';


@Component({
  selector: 'app-transfer',
  imports: [CommonModule, FormsModule],
  templateUrl: './transfer.html',
  styleUrl: './transfer.css',
})
export class Transfer {

  constructor(
    private router:Router,
    private toast:ToastrService,
    private userServ:UserService
  ){}

  transferData: DepositModel = {
    accountNo:'',
    balance:0
  }

  transfer() {
    this.userServ.transferService(this.transferData)?.subscribe({
      next:(data) => {
        this.toast.success(data);
        this.router.navigate(["/user"]);
      },
      error:(err) => {
        this.toast.error("Something went wrong");
        console.log(err);
      }
    });
  }
}
