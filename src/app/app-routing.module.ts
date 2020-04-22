import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from './core/guards/auth-guard/auth.guard';
import { LayoutComponent } from './core/layout/layout.component';

const routes: Routes = [
{
  path:'',
  canActivate: [AuthGuard],
  component: LayoutComponent,
  canActivateChild:[AuthGuard],
  children:[
        {
          path:'',
          loadChildren:()=>import('./features/master/master.module').then(m=>m.MasterModule)
        },
        {
          path:'users',
          loadChildren:()=>import('./features/users/users.module').then(m=>m.UsersModule)
        },
        {
          path:'procurement',
          loadChildren:()=>import('./features/procurement/procurement.module').then(m=>m.ProcurementModule)
        }
  ]
},
  {
    path: '',
    loadChildren: () => import('./features/login/login.module').then(m => m.LoginModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
