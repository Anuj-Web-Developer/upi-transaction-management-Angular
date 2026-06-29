import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { LoginService } from '../../Services/login-service';
import { LoginRequest } from '../../Model/login-request';
import { CommonModule } from '@angular/common';
import { ToastrService} from 'ngx-toastr';


@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

constructor(
  private loginServ: LoginService,
  private toast: ToastrService,
  private router: Router
){}

 login:LoginRequest = {
  email:'',
  password:''
 };

  loginComponent() {
    this.loginServ.loginService(this.login).subscribe({
      next:(data) => {
        console.log(data);
        localStorage.setItem('upitoken',data.token);
        localStorage.setItem('role',data.role);

        this.toast.success("Login seccessful");
        if(data.role === 'ADMIN') {
          this.router.navigate(["/admin"]);
        }
        else if(data.role === 'USER') {
          this.router.navigate(["/user"]);
        }
      },
      error:(err) => {
        this.toast.error("Something went wrong");
      }
    });

  }

}
