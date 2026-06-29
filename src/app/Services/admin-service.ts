import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { UserModel } from '../Model/user';
import { AdminModel } from '../Model/admin';
import { DepositModel } from '../Model/deposit';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

     http = inject(HttpClient);

     // url:string = "Http://localhost:8081";
     url:string = "https://upi-transaction-management-springboot.onrender.com";
     
    createUserService(user:UserModel) {
        return this.http.post(`${this.url}/user/createUser`,user,{responseType:'text'})
     }

     createAdminService(admin:AdminModel) {
          return this.http.post(`${this.url}/admin/createAdmin`,admin,{responseType:'text'});
     }

     depositService(deposit: DepositModel) {
          return this.http.post(`${this.url}/admin/deposite/${deposit.accountNo}/${deposit.balance}`,{},{responseType:'text'});
     }
}
 