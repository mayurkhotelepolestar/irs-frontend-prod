import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { CookieService } from 'ngx-cookie';
import { ToasterService } from '../toaster/toaster.service';
import { GlobalService } from '../global/global.service';

@Injectable({
  providedIn: 'root',
})
export class InactivityService {
  inactivityTime: any;
  timeoutDuration: number = 2 * 60 * 1000; // 30 minutes in milliseconds

  constructor(private router: Router , public authService: AuthService ,  private cookieService:CookieService,private toaster:ToasterService , private globalService : GlobalService ) {
    this.initInactivityListener();
  }

  initInactivityListener() {
    // Event listeners for user activity
    window.addEventListener('mousemove', this.resetTimer.bind(this));
    window.addEventListener('keydown', this.resetTimer.bind(this));
    window.addEventListener('click', this.resetTimer.bind(this));
    this.startTimer();
  }

  startTimer() {
    this.inactivityTime = setTimeout(() => {
      this.logout(event);
    }, this.timeoutDuration);
  }

  resetTimer() {
    clearTimeout(this.inactivityTime);
    this.startTimer();
  }
 
  
  logout(event){
  
    let obj = {
      id : this.authService.userInfo.value.id
    }
    console.log(obj , 'checkActiveId')
    this.globalService.postRequest('user/logout',obj).subscribe(
      (res:any)=>{
        if(res && res.sc==1){
            this.toaster.showToaster('error','Due to inactivity system logged out');
          this.router.navigate(['/login'])
        //   if (this.cookieService.get('authToken')) {
          // this.sessionManagement.invalidateSessionId()
          this.cookieService.remove('authToken');
         

        //  }
      }
    }
    )
  }
}
