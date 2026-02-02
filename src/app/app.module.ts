import { BrowserModule } from '@angular/platform-browser';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { LocationStrategy, HashLocationStrategy } from '@angular/common';
import { NgxUiLoaderModule, NgxUiLoaderConfig, SPINNER, POSITION } from 'ngx-ui-loader';
import { CookieModule } from 'ngx-cookie';
import {ToastModule} from 'primeng/toast';
import {MessageService} from 'primeng/api';
import { CoreModule } from './core/core.module';
import {MatDialogModule} from '@angular/material/dialog';

import {MatPaginatorModule} from '@angular/material/paginator';
import { FormsModule ,ReactiveFormsModule } from '@angular/forms';

import { DeleveryconfirmationComponent } from './features/deleveryconfirmation/deleveryconfirmation.component';
// import { InternalerrorComponent } from './features/internalerror/internalerror.component';
// import { InternalerrorComponent } from './features/internalerror/internalerror.component';









const ngxUiLoaderConfig: NgxUiLoaderConfig = {
  bgsPosition: POSITION.bottomCenter,
  bgsSize: 40,
  fgsColor: "black",
  overlayBorderRadius: "0",
  bgsType: SPINNER.rectangleBounce,
  hasProgressBar: false,
  fgsType: 'square-jelly-box',
  text: "Loading...",
  textColor: "#000",
  overlayColor: "rgba(230, 230, 230,0.8)",
};

@NgModule({
  declarations: [
    AppComponent,
   
   
    ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule,
    NgxUiLoaderModule.forRoot(ngxUiLoaderConfig),
    CookieModule.forRoot(),
    ToastModule,
    CoreModule,
    MatDialogModule,
    MatPaginatorModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [ { provide: LocationStrategy, useClass: HashLocationStrategy },MessageService],
  bootstrap: [AppComponent]
})
export class AppModule { }
