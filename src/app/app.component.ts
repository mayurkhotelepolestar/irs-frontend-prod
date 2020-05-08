import { Component } from '@angular/core';
import { AuthService } from './core/services/auth/auth.service';
import { Router,Event, NavigationStart, ActivationEnd, RouteConfigLoadStart } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'dlf-frontend';
  currentUrl: any;

  constructor(private router:Router,
    private ngxService: NgxUiLoaderService,
   private authService :AuthService){
     
  this.router.events.subscribe((routerEvent:Event)=>{
    if(routerEvent instanceof NavigationStart){
      this.currentUrl = routerEvent.url.substring(routerEvent.url.lastIndexOf('/')+1);
      console.log(this.currentUrl,"roterrrrrrrrrrrrrrrrr", routerEvent.url);
          this.authService.completeUrl.next(routerEvent.url);
         }
  })
  this.router.events.subscribe(
    routerEvent=>{
      if(routerEvent instanceof RouteConfigLoadStart)
         this.ngxService.start();
    
    else if(routerEvent instanceof ActivationEnd)
    this.ngxService.stop(); 
    
    })
}
}
