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
        { path: '', redirectTo: 'procurement', pathMatch: 'full' },
        {
          path:'master',
          loadChildren:()=>import('./features/master/master.module').then(m=>m.MasterModule),
          data: {
            access_roles: ['ADMIN'],
          }
        },
        {
          path:'users',
          loadChildren:()=>import('./features/users/users.module').then(m=>m.UsersModule),
          data: {
            access_roles: ['ADMIN'],
          }
        },
        {
          path:'procurement',
          loadChildren:()=>import('./features/procurement/procurement.module').then(m=>m.ProcurementModule),
          data: {
            access_roles: ['ADMIN','USER','IT_PROCUREMENT'],
          }
        },
        {
          path:'other-items',
          loadChildren:()=>import('./features/other-items/other-items.module').then(m=>m.OtherItemsModule),
          data: {
            access_roles: ['ADMIN','USER'],
          }
        },
        {
          path:'all-request',
          loadChildren:()=>import('./features/all-request/all-request.module').then(m=>m.AllRequestModule),
          data: {
            access_roles: ['ADMIN','IT_PROCUREMENT'],
          }
        },
        {
          path:'deactivate-request',
          loadChildren:()=>import('./features/deactivate-request/deactivate-request.module').then(m=>m.DeactivateRequestModule),
          data: {
            access_roles: ['ADMIN'],
          }
        },
        {
          path:'assets',
          loadChildren:()=>import('./features/assets/assets.module').then(m=>m.AssetsModule),
          data: {
            access_roles: ['ADMIN', 'IT_HELPDESK','IT_PROCUREMENT' ],
          }
        },
        {
          path:'po',
          loadChildren:()=>import('./features/po/po.module').then(m=>m.PoModule),
          data: {
            access_roles: ['ADMIN','IT_PROCUREMENT'],
          }
        },
        {
          path:'allocate-asset',
          loadChildren:()=>import('./features/allocate-asset/allocate-asset.module').then(m=>m.AllocateModule),
          data: {
            access_roles: [ 'ADMIN','USER','IT_PROCUREMENT','IT_HELPDESK'],
          }
        },
        {
          path:'delivery-confirmation',
          loadChildren:()=>import('./features/deleveryconfirmation/deleveryconfirmation.module').then(m=>m.DeliveryModule),
          data: {
            access_roles: ['ADMIN','VENDOR'],
          }
        },
        {
          path:'store-operation',
          loadChildren:()=>import('./features/store-operation/store-operation.module').then(m=>m.StoreOperationModule),
          data: {
            access_roles: ['ADMIN','IT_HELPDESK','IT_PROCUREMENT'],
          }
        }
        
  ]
},
  {
    path: '',
    loadChildren: () => import('./features/login/login.module').then(m => m.LoginModule),
  },
  {
    path: 'error/500',
    loadChildren: () => import('./features/internalerror/internalerror.module').then(m => m.InternalErrorModule),
  },
  {
    path: 'login/sso',
    loadChildren: () => import('./features/dlf1/dlf1.module').then(m => m.DlfModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
