import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, Router, ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../../services/auth/auth.service';
import { CookieService } from 'ngx-cookie';
import * as _ from 'underscore';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
    
  role:any=[];
  constructor(private authService: AuthService,  private router: Router, private route: ActivatedRoute, private cookieService: CookieService) { }
  
  canActivate(): boolean | Observable<boolean> | Promise<boolean> {
    console.log('hi')
    if (!this.cookieService.get("authToken")) {
       this.router.navigate(['/login']);
      console.log(this.router.url , 'r')
      return false;
    } else {
      let isTokenValid: boolean;
      return this.authService.validateToken().then(val => {
        isTokenValid = val['isValidToken'];
        return isTokenValid;
      })
        .catch(val => {
          isTokenValid = val['isValidToken'];
          this.router.navigate(['/login']);
          return isTokenValid;
        })
    }
    return true
  }
   
  canActivateChild(snapshot: ActivatedRouteSnapshot): boolean | Observable<boolean> | Promise<boolean> {
    let tempSnap = snapshot;

    console.log(tempSnap ,this.authService.userInfo.value.role_name,tempSnap.data && tempSnap.data.access_roles && tempSnap.data.access_roles.indexOf(this.authService.userInfo.value.role_name && this.authService.userInfo.value.role_name),"ffffffffffff" );

    console.log('hi', this.authService.userInfo.value.role)
    this.role.push(this.authService.userInfo.value.role);
    console.log(this.role, 'role')
    if(this.authService.userInfo && this.authService.userInfo.value && this.authService.userInfo.value.role_name=="USER" && tempSnap.data && tempSnap.data.access_roles && tempSnap.data.access_roles.length==1){
      return this.router.navigate([`/procurement/approve-request`]);
    } else if(this.authService.userInfo && this.authService.userInfo.value && this.authService.userInfo.value.role_name=="IT_PROCUREMENT" && tempSnap.data && tempSnap.data.access_roles && tempSnap.data.access_roles.length==1){
      return this.router.navigate([`/procurement/approve-request`]);
    } 
    else if(this.authService.userInfo && this.authService.userInfo.value && this.authService.userInfo.value.role_name=="IT_HELPDESK" && tempSnap.data && tempSnap.data.access_roles && tempSnap.data.access_roles.length==1){
      return this.router.navigate([`/store-operation`]);
    } 
    else if(this.authService.userInfo && this.authService.userInfo.value && this.authService.userInfo.value.role_name=="VENDOR" && tempSnap.data && tempSnap.data.access_roles && tempSnap.data.access_roles.length==1){
      return this.router.navigate([`/delivery-confirmation`]);
    } 
    
      return tempSnap.data && tempSnap.data.access_roles && tempSnap.data.access_roles.indexOf(this.authService.userInfo.value.role_name && this.authService.userInfo.value.role_name) > -1 ? true : false;
  }
}
