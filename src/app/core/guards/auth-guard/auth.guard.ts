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
  sessionTime:any=[];
  constructor(private authService: AuthService,  private router: Router, private route: ActivatedRoute, private cookieService: CookieService) { }
  
  canActivate(): boolean | Observable<boolean> | Promise<boolean> {
   
    // if (!this.cookieService.get("authToken")) {
    if (!localStorage.getItem("authToken")) {
      console.log(localStorage.getItem("authToken") , 'checkLocal')
       this.router.navigate(['/login']);
      console.log(this.router.url , 'r')
      return false;
    } else {
      let isTokenValid: boolean;
      console.log(localStorage.getItem("authToken") , 'checkLocal2')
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

    console.log('role--', this.authService.userInfo.value.role)
    this.role.push(this.authService.userInfo.value.role);
    const allowedRoles = tempSnap.data?.access_roles || [];
    const userRole = this.authService.userInfo.value.role_name;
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
    if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
      console.log("Unauthorized Access: Redirecting to /error/403");
      this.router.navigate(['/error/403']); // 🚨 Unauthorized Access Redirect
      return false;
    }
    
      return tempSnap.data && tempSnap.data.access_roles && tempSnap.data.access_roles.indexOf(this.authService.userInfo.value.role_name && this.authService.userInfo.value.role_name) > -1 ? true : false;
  }
}
