import { Component, OnInit, Compiler, AfterViewInit, ViewChild } from '@angular/core';
import { AuthService } from '../services/auth/auth.service';
import { GlobalService } from '../services/global/global.service';
import * as _ from 'underscore'
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie';
import { Validators } from '@angular/forms';
import { compareValidators } from 'src/app/shared/dynamic-form/interface/form-field.interface';
import { ToasterService } from '../services/toaster/toaster.service';
import { BehaviorSubject } from 'rxjs';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
// import { InactivityService } from '../services/auth/inactivity.service';

import { SessionManagementService } from '../services/session-management/session-management.service';
declare var $:any;

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent implements OnInit, AfterViewInit{
  modulename: any;
  sessionTime : any;
  sessionInterval: any;
  pdfFileUrl: SafeResourceUrl | null = null;
  displayPDF = false;
  amountBrakupHeader:string="";
  displayPolicy = false;
  amountBrakupDisplay:boolean=false;
  showTotalAmount:boolean=false;
  breakupTableData:any=[];
  totalAmountBreakup:any=[];  
  totalAmountBUBreakup:any=[];
  totalAmount:string="0";
  totalAmountBU:string="0";
  userName:string="";
  userNameVal = new BehaviorSubject(null);  
  userNameBU:string="";
  userNameBUVal = new BehaviorSubject(null);  
  totalAmountBreakupVal = new BehaviorSubject(null);  
  totalAmountBUBreakupVal = new BehaviorSubject(null);
  totalAmountVal = new BehaviorSubject(null);
  totalAmountBUVal = new BehaviorSubject(null);
  showTooltip: boolean;
  isDesktop: boolean;
  isApproveRequest:boolean=false;
  name: any;
  display= false;
  @ViewChild('form') form:any;
  folders = ['Organizational Controls', 'People Controls', 'Physical Controls', 'Technological Controls'];
  selectedFolder: string | null = null;
  subFiles: string[] | null = null;
  formFields:any=[];
  apihitting: boolean;
  compareValidators : compareValidators = {
    equalFields: [
      {
        targetKey: 'confirm_password',
        compareKey: 'newPassword',
        compareKeyLabel:'Confirm Password'
      },
    ]
  }
  showAmount: boolean;
  constructor(public authService: AuthService,private sanitizer: DomSanitizer, public globalService: GlobalService,private router:Router,
    private cookieService:CookieService,private toaster:ToasterService , public sessionManagement :SessionManagementService ) {
      this.getheaderdata();
  }

  ngOnInit() {
    this.initializeForm();
    this.name= this.authService.userInfo.value && this.authService.userInfo.value['name']
    let ua = navigator.userAgent;
    if (/Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua))
    this.isDesktop = false;
    
    else
    this.isDesktop = true;
    this.settoggle();
    let token = 'authToken';
    this.name= this.authService.userInfo.value && this.authService.userInfo.value['name']
    this.sessionTime= this.authService.userInfo.value && this.authService.userInfo.value['session_expiresIn']
    this.startSessionCheck();
    
  }

  ngAfterViewInit(){
    $('.usernameCls').each(function () {
      var $this = $(this);
      let tdWidth = $(this).width();
      if (this.offsetWidth < this.scrollWidth && !$this.attr('title')) {
        $this.attr('title', $this.text());
      }
    });
    this.authService.completeUrl.subscribe(val => {
     
      this.isApproveRequest=false;
      this.showAmount = val && (val.toString().includes('/raise-request') || val.toString().includes('/approve-request/'))
      if(val && (val.toString().includes('/approve-request/'))){
        this.isApproveRequest=true;
      }
      if(val && val.toString()=="/"){
        this.modulename="Procurement Request";
      }
      else if(val && val.includes("/other-items/approve-items")){
        this.modulename="Review Request";
      }
      else if(val && val.includes("/other-items/review-items")){
        this.modulename="Review Request";
      }
      else if(val && val.includes("/update-vendor")){
        this.modulename="Review Request";
      }
      else{
        _.each(this.menuItems, item => {
          if (item['routerLink'] == val ||val.includes( item['routerLink'])) {
            this.modulename = item.module_name;
          }
        });
      }     

    })
  }
  showSubFiles(folder: string) {
    // Simulate fetching subfiles based on the folder clicked
    switch (folder) {
      case 'Organizational Controls':
        this.subFiles = ['DLF_InfoSec_Acceptable Usage Policy _V1.2','DLF_Cybersecurity_Policy_V1.1','DLF_InfoSec_Access Control Policy_V1.1', 'DLF_InfoSec_Asset Management Policy _V1.1','DLF_InfoSec_Business Continuity Management Policy_V1.1','DLF_InfoSec_Cloud Security Policy_V1.1','DLF_InfoSec_Data Classification Policy_V2.1','DLF_InfoSec_Electronic Mail Policy_V1.1','DLF_InfoSec_Incident Management Policy_V1.1','DLF_InfoSec_Information Security Policy_V2.0','DLF_InfoSec_Password Management Policy_V1.1','DLF_InfoSec_Supplier Security Policy_V1.1'];
        break;
      case 'People Controls':
        this.subFiles = ['DLF_InfoSec_Human Resources Security Policy_V1.1' ,'DLF_InfoSec_Mobile Computing and Teleworking Policy_V1.1' , 'DLF_InfoSec_Human Resources Security Policy_V1.1'];
        break;
      case 'Physical Controls':
        this.subFiles = ['DLF_InfoSec_Asset Disposal Policy_V1.1', 'DLF_InfoSec_Physical Security Policy_V1.1','DLF_InfoSec_Clean Desk & Clear Screen Policy_V1.1','DLF_InfoSec_Visitor Management Policy_V1.1','DLF_InfoSec_Working in Secure Areas Procedure_V1.1',''];
        break;
      case 'Technological Controls':
        this.subFiles = ['DLF_InfoSec_Antivirus and Malware Protection Policy_V1.2', 'DLF_InfoSec_Backup Management Policy_V2.1','DLF_InfoSec_Change Management Procedure_V1.2', 'DLF_InfoSec_Dekstop & Laptop Security Policy_V1.1','DLF_InfoSec_Log Management & Monitoring Policy_V1.2','DLF_InfoSec_Network Security Policy_V1.2','DLF_InfoSec_Vulnerability and Patch Management Policy_V1.2'];
        break;
      default:
        this.subFiles = null;
        break;
    }
    this.selectedFolder = folder;
  }

  menuItems = [
    {
      module_name: 'Users',
      icon: 'fa fa-users',
      access_roles: ['ADMIN'],
      routerLink: '/users'
    },
    {
      module_name: 'Masters',
      icon: 'fab fa-bandcamp',
      access_roles: ['ADMIN'],
      routerLink: '/master'
    },
    {
      module_name: 'Procurement',
      icon: 'far fa-address-book',
      access_roles: ['ADMIN','USER','IT_PROCUREMENT'],
      routerLink: '/procurement'
    },  
    {
      module_name: 'Review',
      icon: 'far fa-thumbs-up',
      access_roles: ['ADMIN','USER','IT_PROCUREMENT'],
      routerLink: '/procurement/approve-request'
    },   
    {
      module_name: 'Your Asset',
      icon: 'fa fa-suitcase',
      access_roles: ['ADMIN','USER'],
      routerLink: '/allocate-asset'
    },  
    {
      module_name: 'All Request',
      icon: 'fa fa-tasks',
      access_roles: ['ADMIN','IT_PROCUREMENT'],
      routerLink: '/all-request'
    },
    {
      module_name: 'Deactivate',
      icon: 'fa fa-window-close',
      access_roles: ['ADMIN'],
      routerLink: '/deactivate-request'
    },
    // {
    //   module_name: 'ERP Access',
    //   icon: 'fas fa-sitemap',
    //   access_roles: ['ADMIN'],
    //   routerLink: '/other-items'
    // },
    {
      module_name: 'PO',
      icon: 'fa fa-key fa-fw',
      access_roles: ['ADMIN','IT_PROCUREMENT'],
      routerLink: '/po'
    },
    // {
    //   module_name: 'Delivery',
    //   icon: 'fa fa-thumbs-up',
    //   access_roles: ['ADMIN','VENDOR'],
    //   routerLink: '/delivery-confirmation'
    // },
    {
      module_name: 'Store',
      icon: 'fa fa-suitcase',
      access_roles: ['ADMIN','IT_HELPDESK','IT_PROCUREMENT'],
      routerLink: '/store-operation'
    },
    {
      module_name: 'Assets',
       icon: 'fa fa-folder-open',
     access_roles: ['ADMIN' ,'IT_HELPDESK','IT_PROCUREMENT'],
       routerLink: '/assets'
     }
  ]

  hasAccess(row) {
    
    return row && row.access_roles.indexOf(this.authService.userInfo.value && this.authService.userInfo.value.role_name) > -1 ? true : false;
    return true
  }
  disableRightClick(event: MouseEvent) {
    event.preventDefault();
    console.log('righthit')
  }
  downloadFile(file: string) {
    // Construct the correct file path
    const fileUrl = `../../../assets/img/${file}.pdf`;

    // Log the file path for debugging purposes
    console.log(`Attempting to load PDF file from: ${fileUrl}`);

    // Sanitize the file URL to make it safe to use in the iframe
    this.pdfFileUrl = this.sanitizer.bypassSecurityTrustResourceUrl(fileUrl);

    // Open the dialog to display the PDF
    this.displayPDF = true;

    // Check if the URL has been set correctly
    console.log('Sanitized PDF File URL:', this.pdfFileUrl);
  }
 settoggle() {   

/*=========header============*/

$(".mobile-menu-icon").click(function(){
  $('.left-navbar-section').toggleClass('ad-lef-m');
})


$(".mobile-menu").click(function(){
  $('.left-navbar-section').addClass('mobile-menu');
})

$(".nav-bar-icon2").click(function(){
  $('.left-navbar-section').removeClass('mobile-menu');
})


/*=========side-menu============*/

$("#menu-close").click(function(e) {
     e.stopPropagation();
     $("#sidebar-wrapper").toggleClass("active");
     $('.overlay').toggleClass('overlay-show')
});
 $("#menu-toggle").click(function(e) {
     e.stopPropagation();
     $("#sidebar-wrapper").toggleClass("active");
     $('.overlay').toggleClass('overlay-show')
 });

$(document).click(function(){
  if($("#sidebar-wrapper").hasClass('active')){
      $("#sidebar-wrapper").removeClass("active");
      $('.overlay').removeClass('overlay-show')
  }
});
  } 
  startSessionCheck() {
    this.sessionInterval = setInterval(() => {
      const currentTime = new Date().getTime();
      
      const sessionExpiryTimeSec = Math.floor(new Date(this.sessionTime).getTime()) - 60;
    const  currentTimeSec = Math.floor( currentTime / 1000);
   
      if (currentTimeSec == sessionExpiryTimeSec ) {
        this.logout(event);
      }
    }, 1000); // check every 1 minute
  }
  logout(event){
  
    let obj = {
      id : this.authService.userInfo.value.id
    }
    this.globalService.postRequest('user/logout',obj).subscribe(
      (res:any)=>{
        if(res && res.sc==1){
          this.router.navigate(['/login'])
        //   if (this.cookieService.get('authToken')) {
          // this.sessionManagement.invalidateSessionId()
          this.cookieService.remove('authToken');
         

        //  }
      }
    }
    )
  }

  initializeForm(){
    this.formFields  = [
   
    {
      label: 'Old Password',
      placeholder: 'Old Password',
       control_name: 'oldPassword',
       inputType: 'password',
       initial_value: null,
       validations: [Validators.required, Validators.minLength(6),Validators.maxLength(20)],
       field_width: 'col-md-12',
 
      },
      {
        label: 'New Password',
        placeholder: 'New Password',
         control_name: 'newPassword',
         inputType: 'password',
         initial_value: null,
         validations: [Validators.required, Validators.minLength(6),Validators.maxLength(20)],
         field_width: 'col-md-12',
   
        },
        {
          label: 'Confirm Password',
           placeholder: 'Confirm Password',
           control_name: 'confirm_password',
           inputType: 'password',
           initial_value: null,
           validations: [Validators.required, Validators.minLength(6),Validators.maxLength(20)],
           field_width: 'col-md-12',
           validate_equal:'newPassword'
     
          },
    ]
  }

  onCancelClick(event){
    this.display = false;
    this.displayPolicy = false;
    this.form.isFormInvalid = false;
    this.form.newForm.reset();
    
  }


  showChange(){
    this.display = true;
  }
  handleSecurityClick(){
    this.displayPolicy = true;
  }

  
  changePassword(event){
    if(this.form.newForm.valid){
      this.apihitting = true;
      this.form.isFormInvalid = false
      let obj={
        oldPassword :this.form.newForm && this.form.newForm.value.oldPassword,
        newPassword:this.form.newForm && this.form.newForm.value.newPassword,
      }
    this.globalService.putRequest('user/change-password',obj).subscribe(
      (res:any)=>{
        this.apihitting = false;
        if(res && res.sc==1){
        this.toaster.showToaster('success','Password Updated Successfully');
        this.display = false;
        }
      },
      (err:any)=>{
        this.apihitting = false;
      }
    )
  }
  else{
    this.form.isFormInvalid = true;
  }
}

getheaderdata(){
  return new Promise((resolve,reject)=>{
    this.globalService.getRequest('procurement/getheaderdata').subscribe(
    (response:any)=>{    
      
      if(response && response.sc==1 && response.result && response.result.length){ 
        this.authService.headerData.next(response.result);        
        
        this.totalAmountVal.next(response.result[0] && response.result[0].Total_Amount_Approved);
        
        this.totalAmountBUVal.next(response.result[1] && response.result[1].Total_Amount_Approved_IN_BU);

         this.totalAmountBreakupVal.next(response.result[3]);
        this.totalAmountBUBreakupVal.next(response.result[4]);

        this.userNameVal.next(this.authService.userInfo.value && this.authService.userInfo.value['name']);

        this.userNameBUVal.next(this.authService.userInfo.value && this.authService.userInfo.value['name']);

        this.userNameVal.subscribe(val => {
          if (val) {
            let fname=val.split(' ');
            if(fname && fname.length)
            this.userName='Total Amount Approved for '+ fname[0] +' (FY):';
          }
        });

        this.userNameBUVal.subscribe(val => {
          if (val) {
            let fname=val.split(' ');
            if(fname && fname.length && !this.isApproveRequest)
            this.userNameBU='Total Amount Approved in '+ fname[0] +"'s BU (FY):";
            else if(fname && fname.length && this.isApproveRequest)
            this.userNameBU='Total Amount Approved by '+ fname[0] +" (FY):";
          }
        });

        this.totalAmountVal.subscribe(val => {
          if (val) {
            this.totalAmount=val;
          }
        });

        this.totalAmountBUVal.subscribe(val => {
         
          if (val) {
            this.totalAmountBU=val;
          }
        });

        this.totalAmountBreakupVal.subscribe(val => {
          if (val) {
            this.totalAmountBreakup=val;
          }
        });

        this.totalAmountBUBreakupVal.subscribe(val => {
    
          
          if (val) {
            this.totalAmountBUBreakup=val;
          }
        });
       
    }    
      resolve(null);
    },
    (error:any)=>{
      reject();
    }
  )
 });
}

totalAmountBreakups(){
  this.amountBrakupHeader="Detail - Total amount approved";
  this.showTotalAmount=true;
  this.breakupTableData=this.totalAmountBreakup;
  if(this.breakupTableData.length)
  this.amountBrakupDisplay=true;
  else
  return this.toaster.showToaster('error','No amount breakup available')
}

totalAmountBUBreakups(){
  this.amountBrakupHeader="Detail - Total amount approved in BU";
  this.showTotalAmount=false;
  this.breakupTableData=this.totalAmountBUBreakup;
  if(this.breakupTableData.length)
  this.amountBrakupDisplay=true;
  else
  return this.toaster.showToaster('error','No amount breakup available')
}
  
}