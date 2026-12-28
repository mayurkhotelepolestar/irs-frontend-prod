import { Component, OnInit, OnDestroy, Compiler, AfterViewInit, ViewChild , HostListener } from '@angular/core';
import { AuthService } from '../services/auth/auth.service';
import { GlobalService } from '../services/global/global.service';
import * as _ from 'underscore'
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie';
import { SweetAlertService } from '../services/sweetalert/sweetalert.service';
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
export class LayoutComponent implements OnInit, AfterViewInit, OnDestroy {
  modulename: any;
  sessionTime : any;
  sessionInterval: any;
  displayAckReminder = false;
  pendingAckCount = 0;
  pendingAckAssets: any[] = [];
  displayAckAssetDetail = false;
  selectedAckAsset: any = null;
  ackActionInProgress = false;
  ackFormArr1: any = [];
  ackFormArr2: any = [];
  ackFormArr3: any = [];
  ackOutsourcedForm: any = [];
  showAckOutsourcedForm = false;
  ackReminderRetryCount = 0;
  displayPDF = false;
  pdfFileUrl: SafeResourceUrl | null = null;
  rawPdfUrl = '';
  pdfPageImages: string[] = [];
  isPdfLoading = false;
  pdfLoadError = '';
 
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
  ackReminderInterval: any;
  display= false;
  @ViewChild('form') form:any;
  @ViewChild('ackForm') ackForm: any;
  @ViewChild('ackForm1') ackForm1: any;
  @ViewChild('ackForm2') ackForm2: any;
  @ViewChild('ackForm3') ackForm3: any;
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
    private cookieService:CookieService,private toaster:ToasterService ,  private sweetAlert: SweetAlertService  ,public sessionManagement :SessionManagementService ) {
      this.getheaderdata();
  }

  ngOnInit() {
    this.initializeForm();
    this.initializeAckAssetForm();
    this.name= this.authService.userInfo.value && this.authService.userInfo.value['name']
    let ua = navigator.userAgent;
    if (/Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua))
    this.isDesktop = false;
    
    else
    this.isDesktop = true;
    this.settoggle();
    let token = 'authToken';
    this.checkPendingAcknowledgementReminder();
    this.startAcknowledgementReminderPolling();
    this.name= this.authService.userInfo.value && this.authService.userInfo.value['name']
    this.sessionTime= this.authService.userInfo.value && this.authService.userInfo.value['session_expiresIn']
    this.startSessionCheck();
    this.authService.userInfo.subscribe((userInfo: any) => {
      if (userInfo && userInfo.email) {
        this.checkPendingAcknowledgementReminder();
      }
    });
  }
  

  @HostListener('document:contextmenu', ['$event'])
  onRightClick(event: MouseEvent) {
    if (this.displayPDF) {
      event.preventDefault();
    }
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
      access_roles: ['ADMIN','USER' , 'IT_PROCUREMENT','IT_HELPDESK'],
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
  @HostListener('document:keydown', ['$event'])
  blockPdfDownloadShortcuts(event: KeyboardEvent) {
    if (!this.displayPDF) {
      return;
    }
    const key = (event.key || '').toLowerCase();
    if ((event.ctrlKey || event.metaKey) && (key === 's' || key === 'p' || key === 'u')) {
      event.preventDefault();
      event.stopPropagation();
    }
  }
  disableRightClick(event: MouseEvent) {
    event.preventDefault();
    console.log('righthit')
  }
  async downloadFile(file: string) {
    this.rawPdfUrl = `../../../assets/img/${file}.pdf`;
    this.pdfFileUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.rawPdfUrl);
    this.displayPDF = true;
    this.pdfLoadError = '';
    this.pdfPageImages = [];
    this.isPdfLoading = true;
    await this.renderPdfToImages(this.rawPdfUrl);
  }
  
  async renderPdfToImages(fileUrl: string) {
    try {
      const pdfjsLib: any = await import('pdfjs-dist/legacy/build/pdf');
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';
  
      const loadingTask = pdfjsLib.getDocument(fileUrl);
      const pdf = await loadingTask.promise;
      const pages: string[] = [];
  
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale: 1.2 });
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) continue;
  
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: context, viewport }).promise;
        pages.push(canvas.toDataURL('image/png'));
      }
  
      this.pdfPageImages = pages;
      this.isPdfLoading = false;
    } catch (error) {
      this.isPdfLoading = false;
      this.pdfLoadError = 'Unable to render PDF preview.';
      console.log('PDF render failed, falling back to iframe mode.', error);
    }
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
  ngOnDestroy() {
    this.clearTimers();
  }

  private clearTimers() {
    if (this.sessionInterval) {
      clearInterval(this.sessionInterval);
      this.sessionInterval = null;
    }
    if (this.ackReminderInterval) {
      clearInterval(this.ackReminderInterval);
      this.ackReminderInterval = null;
    }
  }

  startSessionCheck() {
    if (this.sessionInterval) {
      clearInterval(this.sessionInterval);
    }
    this.sessionInterval = setInterval(() => {
      if (!this.sessionTime) {
        return;
      }
      const sessionExpiryTimeSec = Number(this.sessionTime) - 60;
      const currentTimeSec = Math.floor(Date.now() / 1000);
      if (!isNaN(sessionExpiryTimeSec) && currentTimeSec >= sessionExpiryTimeSec) {
        this.logout(null);
      }
    }, 10000);
  }
  logout(event){
    this.clearTimers();
    const userId = this.authService.userInfo && this.authService.userInfo.value ? this.authService.userInfo.value.id : null;
    const obj = { id: userId };
    const cleanupAndRedirect = () => {
      localStorage.removeItem('authToken');
      this.cookieService.remove('authToken');
      this.router.navigate(['/login']);
    };
    this.globalService.postRequest('user/logout', obj).subscribe(
      () => cleanupAndRedirect(),
      () => cleanupAndRedirect()
    );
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
  initializeAckAssetForm() {
    this.ackFormArr1 = [
      { label: 'Serial Number', placeholder: 'Serial Number', control_name: 'serial_number', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Asset Name', placeholder: 'Asset Name', control_name: 'name', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Asset Type', placeholder: 'Asset Type', control_name: 'type', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Manufacturer', placeholder: 'Manufacturer', control_name: 'manufacturer', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Model Number', placeholder: 'Model Number', control_name: 'model_number', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Processor', placeholder: 'Processer', control_name: 'processor_printer', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'RAM', placeholder: 'Ram', control_name: 'ram', inputType: 'unEditable', field_width: 'col-md-3' },
      { label: 'Hard Disk', placeholder: 'Hard Disk', control_name: 'hard_disk', inputType: 'unEditable', field_width: 'col-md-3' },
      { label: 'Key Configuration', placeholder: 'Key Configuration', control_name: 'configs', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Date of Purchase', placeholder: 'Purchase date', control_name: 'purchase_date', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Working Status', placeholder: 'Level', control_name: 'working_status', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'End of Life Date', placeholder: 'End of life date', control_name: 'eol_date', inputType: 'unEditable', field_width: 'col-md-3' },
      { label: 'Residue Value', placeholder: 'Level', control_name: 'residue_value', inputType: 'unEditable', field_width: 'col-md-3' },
      { label: 'Purchase Type', placeholder: 'Level', control_name: 'purchase_type', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Insured By', placeholder: 'Level', control_name: 'insured_by', inputType: 'unEditable', field_width: 'col-md-3' },
      { label: 'Insured From', placeholder: 'Role', control_name: 'insured_from', inputType: 'unEditable', field_width: 'col-md-3' },
      { label: 'Insured to', placeholder: 'Level', control_name: 'insured_to', inputType: 'unEditable', field_width: 'col-md-3' },
    ];
    this.ackFormArr2 = [
      { label: 'Supplier Name', placeholder: 'Name', control_name: 'supplier_name', inputType: 'unEditable', validations: [Validators.required, Validators.maxLength(100)], field_width: 'col-md-3' },
      { label: 'Waranty Type', placeholder: 'Name', control_name: 'warranty_type', inputType: 'unEditable', validations: [Validators.required, Validators.maxLength(100)], field_width: 'col-md-3' },
      { label: 'AMC vendor', placeholder: 'Name', control_name: 'amc_vendor', inputType: 'unEditable', hideField: false, field_width: 'col-md-3' },
      { label: 'Warranty Expiry date', placeholder: 'Name', control_name: 'warranty_expiry_date', inputType: 'unEditable', field_width: 'col-md-3' },
      { label: 'Order ID', placeholder: 'Name', control_name: 'order_id', inputType: 'unEditable', field_width: 'col-md-3' },
    ];
    this.ackFormArr3 = [
      { label: 'Allocated to', placeholder: 'Email', control_name: 'allocated_to', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Employee Id', placeholder: 'Employee ID', control_name: 'employee_id', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'User email Id', placeholder: 'Email', control_name: 'employee_email', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Company', placeholder: 'Company', control_name: 'company_name', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Deparment', placeholder: 'Level', control_name: 'department', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Allocation type', placeholder: 'Level', control_name: 'allocation_type', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Allocated Since', placeholder: 'Role', control_name: 'allocated_since', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Allocated till', placeholder: 'Level', control_name: 'allocated_till', inputType: 'unEditable', field_width: 'col-md-3' },
      { label: 'Asset Location', placeholder: 'Level', control_name: 'asset_location', inputType: 'unEditable', validations: [Validators.required], field_width: 'col-md-3' },
      { label: 'Main location', placeholder: 'Level', control_name: 'main_location', inputType: 'unEditable', field_width: 'col-md-3' },
      { label: 'Sub Location', placeholder: 'Level', control_name: 'sub_location', inputType: 'unEditable', field_width: 'col-md-3' },
    ];
    this.ackOutsourcedForm = [
      { label: 'Outsourced Resource Name', placeholder: 'Outsourced Resource', control_name: 'outsourced_resource', inputType: 'input', field_width: 'col-md-3' },
      { label: 'Outsourced Email', placeholder: 'Outsourced Email', control_name: 'outsourced_email', inputType: 'input', field_width: 'col-md-3' },
      { label: 'Outsourced Mobile No.', placeholder: 'Outsourced Mobile No.', control_name: 'outsourced_mobile', inputType: 'input', field_width: 'col-md-3' },
      { label: 'Outsourced Agency', placeholder: 'Outsourced Agency', control_name: 'outsourced_agency', inputType: 'input', field_width: 'col-md-3' },
    ];
  }
  onCancelClick(event){
    this.display = false;
    this.displayPolicy = false;
    this.displayPDF = false;
    this.pdfFileUrl = null;
    this.rawPdfUrl = '';
    this.pdfPageImages = [];
    this.isPdfLoading = false;
    this.pdfLoadError = '';
    this.form.isFormInvalid = false;
    this.form.newForm.reset();
    
  }


  showChange(){
    this.display = true;
  }

  checkPendingAcknowledgementReminder() {
    const email = this.getReminderEmail();
    const params: any = { type: 'user_wise_asset' };
    if (email) {
      params.email = email;
    }
    this.globalService
      .getRequestWithParams('asset', params)
      .subscribe(
        (response: any) => {
          const rows = response && response.sc == 1 && Array.isArray(response.result) ? response.result : [];
          if (rows.length) {
            const pendingAssets = rows.filter((item: any) => this.isPendingAudit(item && item.needs_audit));
            this.pendingAckAssets = pendingAssets;
            this.pendingAckCount = pendingAssets.length;
            this.displayAckReminder = this.pendingAckCount > 0;
          } else {
            this.pendingAckAssets = [];
            this.pendingAckCount = 0;
            this.displayAckReminder = false;
          }
        },
        () => {
          this.pendingAckAssets = [];
          this.pendingAckCount = 0;
          this.displayAckReminder = false;
        }
      );
  }

  getReminderEmail(): string {
    const userInfo = this.authService.userInfo.value || {};
    return (
      userInfo.email ||
      userInfo.user_email ||
      userInfo.official_email ||
      userInfo.username ||
      ''
    );
  }

  
  isPendingAudit(value: any): boolean {
    if (value === true || value === 1) {
      return true;
    }
    const normalized = (value || '').toString().trim().toLowerCase();
    return normalized === 'true' || normalized === '1' || normalized === 'pending' || normalized === 'yes' || normalized === 'y';
  }

  goToAcknowledgementPage() {
    this.displayAckReminder = false;
    this.router.navigate(['/allocate-asset']);
  }

  viewPendingAcknowledgementAsset(row: any) {
    if (!row || !row.serial_number) {
      return;
    }
    this.globalService.getRequestWithParams('asset/' + row.serial_number).subscribe(
      (response: any) => {
        this.selectedAckAsset = response && response.result ? response.result : null;
        this.displayAckAssetDetail = !!this.selectedAckAsset;
        this.showAckOutsourcedForm = !!(this.selectedAckAsset && this.selectedAckAsset.allocation_type === 'Outsourced');
        setTimeout(() => {
          if (!this.selectedAckAsset) {
            return;
          }
          if (this.ackForm && this.ackForm.newForm) this.ackForm.newForm.patchValue(this.selectedAckAsset);
          if (this.ackForm1 && this.ackForm1.newForm) this.ackForm1.newForm.patchValue(this.selectedAckAsset);
          if (this.ackForm2 && this.ackForm2.newForm) this.ackForm2.newForm.patchValue(this.selectedAckAsset);
          if (this.showAckOutsourcedForm && this.ackForm3 && this.ackForm3.newForm) {
            this.ackForm3.newForm.patchValue(this.selectedAckAsset);
          }
        }, 20);
      },
      () => {
        this.toaster.showToaster('error', 'Unable to load asset details');
      }
    );
  }
  startAcknowledgementReminderPolling() {
    if (this.ackReminderInterval) {
      clearInterval(this.ackReminderInterval);
    }
    this.ackReminderInterval = setInterval(() => {
      this.checkPendingAcknowledgementReminder();
    }, 60000);
  }
  submitAcknowledgementAction(auditResponse: 'Yes' | 'No') {
    if (!this.selectedAckAsset || !this.selectedAckAsset.serial_number || this.ackActionInProgress) {
      return;
    }
    const serialNumber = this.selectedAckAsset.serial_number;

    const proceed = (auditRemarks?: string) => {
      this.ackActionInProgress = true;
      const params: any = {
        serialNumber: serialNumber,
        id: serialNumber,
        auditResponse: auditResponse,
      };
      if (auditResponse === 'No') {
        params.auditRemarks = String(auditRemarks || '').trim();
      }
      this.globalService.getRequestWithParams('asset/updateAuditData', params).subscribe(
        (res: any) => {
          this.ackActionInProgress = false;
          if (res && res.sc == 1) {
            this.toaster.showToaster('success', 'Asset audit updated successfully');
            this.displayAckAssetDetail = false;
            this.selectedAckAsset = null;
            this.showAckOutsourcedForm = false;
            this.checkPendingAcknowledgementReminder();
          }
        },
        () => {
          this.ackActionInProgress = false;
          this.toaster.showToaster('error', 'Error updating acknowledgement');
        }
      );
    };

    if (auditResponse === 'No') {
      this.sweetAlert
        .selectSweetAlert(
          'Please enter remarks to deny this asset',
          'Deny',
          'Cancel',
          {},
          'Enter remarks (required)',
          true,
          true,
          { popup: 'ack-deny-remarks-popup', input: 'ack-deny-remarks-input' },
          '38em'
        )
        .then((result: any) => {
          const remarks = result && result.value ? String(result.value).trim() : '';
          if (!remarks) {
            return;
          }
          proceed(remarks);
        });
      return;
    }

    const confirmMessage = 'Are you sure you want to acknowledge this asset?';
    this.sweetAlert.confirm(confirmMessage).then(() => proceed());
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