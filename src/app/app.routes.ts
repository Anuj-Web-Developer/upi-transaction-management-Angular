import { Routes } from '@angular/router';
import { User } from './User/user/user';
import { Transfer } from './User/transfer/transfer';
import { CreateUser } from './User/create-user/create-user';
import { Admin } from './Admin/admin/admin';
import { CreateAdmin } from './Admin/create-admin/create-admin';
import { Deposit } from './Admin/deposit/deposit';
import { Login } from './Login/login/login';



export const routes: Routes = [
    

    {path:'user', component:User,
        children:[
            {path:'transfer', component:Transfer}
        ]
    },
    {path:'admin', component:Admin,
        children:[
            {path:'createAdmin', component:CreateAdmin},
            {path:'createUser', component:CreateUser},
            {path:'deposit', component:Deposit}
        ]
    },
   {path:'', component:Login},
   {path:'login', component:Login},
   
];
