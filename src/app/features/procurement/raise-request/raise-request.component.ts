import {
  Component,
  OnInit,
  ViewChild,
  AfterViewInit,
  OnDestroy,
} from "@angular/core";
import { FormField } from "src/app/shared/dynamic-form/interface/form-field.interface";
import { Validators } from "@angular/forms";
import { GlobalService } from "src/app/core/services/global/global.service";
import * as _ from "underscore";
import { ToasterService } from "src/app/core/services/toaster/toaster.service";
import { SweetAlertService } from "src/app/core/services/sweetalert/sweetalert.service";
import { ActivatedRoute, Router } from "@angular/router";
import { AuthService } from "src/app/core/services/auth/auth.service";
import { environment } from "src/environments/environment";
import { MasterService } from "src/app/core/services/master/master.service";
import * as moment from "moment";
import { Subscription, BehaviorSubject } from "rxjs";
import { DomSanitizer } from "@angular/platform-browser";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { AngularEditorConfig } from "@kolkov/angular-editor";
import { LayoutComponent } from "src/app/core/layout/layout.component";
import { InputMask } from "primeng";
import { isNgTemplate } from "@angular/compiler";

@Component({
  selector: "app-raise-request",
  templateUrl: "./raise-request.component.html",
  styleUrls: ["./raise-request.component.scss"],
})
export class RaiseRequestComponent implements OnInit, AfterViewInit, OnDestroy {
  buheadOptions: any = [];
  categoryOptions: any = [];
  sub_categoryOptions: any = [];
  projectOptions: any = [];
  locationOptions: any = [];
  approversSubCategoryOptions: any = [];
  alreadySelectedItems: any = [];
  approvarData: any[] = [];
  attachmentFiles: any = [];
  attachmentFilesStationary: any = [];
  tableHeader: any = [];
  tableData: any = [];
  apiData: any = [];
  approversHeadings: string[] = [];
  Userdeliverydata: any = [];
  actionOptions = [
    { icon: "far fa-eye", label: "View PO", color: "rgb(121, 172, 228)" },
  ];
  rowData: any;
  poData: any;
  poData1: any;
  @ViewChild("form") form: any;
  raisedByUserHeader: any = [];
  raisedByRecruit: any = [];
  raisedByLicense: any = [];
  raisedByUserData: any = [];
  raisedByRecruitData: any = [];
  raisedByLicenseData: any = [];
  stationaryTableHeader: any = [];
  firstTimeEntry: boolean = true;
  stationaryTableData: any = [];
  DeliveryData: any = [];
  stationaryApiData: any = [];
  optionsAvailable = new BehaviorSubject(null);
  stationaryDescription: string = "";
  stationaryReasonOfRequest: string = "";
  stationaryPropertyAttachments: any = [];
  data: any;
  subCatConfiguration: any;
  arrowData: any = [];
  approversDataArray: any = [];
  raisedTableData: any = [];
  tinyInitObj: {} = {};
  tabIndex: number = 0;
  currentArrow: number = 0;
  displayPo: boolean;
  isUserDeliveryBtn: boolean;
  id: number = 0;
  userid: number = 0;
  uuId: number = 0;
  viewType: number = 0;
  stationaryTotalValue: any;
  approver: string = "";
  description: string = "";
  typeRaiseRequest: any;
  employeeNames: string = "";
  candidateAttachments: any = [];
  stationaryApprovedAttachments: any = [];
  url: any;
  apihittingResend: boolean = false; 
  propertyAttachments: any = [];
  issuedFromStockOptions: any[] = [
    {
      label: "Yes",
      value: 1,
    },
    {
      label: "No",
      value: 2,
    },
  ];  
  issued_from_stock: any;
  allowedFormats: any[] = [
    "pdf",
    "jpeg",
    "png",
    "jpg",
    "doc",
    "docx",
    "xls",
    "xlsx",
    "eml",
    "zip",
  ];
  carouselOptions = {
    margin: 25,
    nav: true,
    navText: [
      "<div class='nav-btn prev-slide'></div>",
      "<div class='nav-btn next-slide'></div>",
    ],
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
        nav: true,
      },
      600: {
        items: 1,
        nav: true,
      },
      1000: {
        items: 1,
        nav: true,
        loop: false,
      },
      1500: {
        items: 1,
        nav: true,
        loop: false,
      },
    },
    startPosition: 0,
  };
  fileDetails: string =
    "Click to upload or Drag your files here for attachments.";
  totalValue: number = 0;
  reasonOfRequest: string = "";
  approverTableData: any = [];
  approverDate: any;
  // financeLevelNonMandatory:boolean=false;
  standardForm: boolean = false;
  nonStandardForm: boolean = false;
  configurationDisplay: boolean = false;
  editRaisedRequest: boolean = false;
  isUserApproval: boolean = false;
  pendingCostAdmin2: boolean = false;
  disableInfraProject: boolean = true;
  disablesFinanceLevel: boolean = false;
  reviewCompleted: boolean = false;
  reasonRequired: boolean = false;
  costAdmin2Approval: boolean = false;
  employeeNamesRequired: boolean = false;
  attachmentDisplay: boolean = false;
  attachmentStationaryDisplay: boolean = false;
  requestRaised: boolean = false;
  isInfraSelected: boolean = false;
  isItHead: boolean = false;
  showTotalCostRow: boolean = false;
  showDisclaimerData : boolean = false ;
  showArrowData: boolean = false;
  showRaiseRequest: boolean = false;
  showUserView: boolean = false;
  showProcurementView: boolean = false;
  showApproveRequest: boolean = false;
  apihitting: boolean = false;
  apihitting2: boolean = false;
  stationarySubCategory: boolean = false;
  hideAddBtn: boolean = false;
  pendingStationary: boolean = false;
  createStationaryData: boolean = false;
  stationaryApproved: boolean = false;
  @ViewChild("dropdownForm") dropdownForm;
  showEmployeesField: boolean = false;
  isdisplayRequest: boolean = false;
  historyDisplay: boolean;
  formFieldDropdownArray = [
    {
      label: "Delivery Location",
      placeholder: "Delivery Location",
      control_name: "location",
      inputType: "single-select",
      options: [],
      validations: [Validators.required],
      field_width: "col-md-4",
      hideField: false,
    },
    {
      label: "Category",
      placeholder: "Category",
      control_name: "category",
      inputType: "single-select",
      options: [],
      validations: [Validators.required],
      field_width: "col-md-4",
    },
    {
      label: "Sub Category",
      placeholder: "Sub Category",
      control_name: "sub_category",
      inputType: "single-select",
      options: [],
      disable: true,
      validations: [],
      field_width: "col-md-4",
      hideField: false,
    },

    {
      label: "BU Head",
      placeholder: "BU Head",
      control_name: "bu_id",
      inputType: "single-select",
      options: [],
      disable: false,
      validations: [],
      field_width: "col-md-4",
      hideField: true,
    },
    
    {
      label: "New Joiners Name",
      placeholder: "New Joiners Name",
      control_name: "new_joiners_name",
      inputType: "input",
      validations: [],
      field_width: "col-md-3",
      hideField: true,
    },
    {
      label: "Designation/Department",
      placeholder: "Department",
      control_name: "recruit_department",
      inputType: "input",
      validations: [],
      field_width: "col-md-3",
      hideField: true,
    },
    {
      label: 'Users Company',
      placeholder: 'Company',
      control_name: 'new_joiner_company',
      inputType: 'single-select',
      options : [] ,
      validations: [],
      field_width: 'col-md-3',
      hideField: true,
    },
    {
      label: 'Project',
      placeholder: 'Project',
      control_name: 'license_project',
      inputType: 'single-select',
      options : [] ,
       validations: [],
      field_width: 'col-md-4',
      hideField: true,
    },

    {
      label: "Date of Joining",
      placeholder: "Date of Joining ",
      control_name: "joining_date",
      inputType: "datepicker",
      validations: [],
      field_width: "col-md-3",
      hideField: true,
    },
    
  ];
  standardReason: any;
  standardReasonRequired: boolean;
  isCurrentcostAdmin: boolean;
  vendorList: any;
  costAdminVendorCode: any;
  costAdminGLCode: any;
  category_name: any;

  levelOptions: any[] = [
  
    {
      label: "L1-HOD",
      value: "1",
    },
    {
      label: "L2-BU",
      value: "2",
    },
  ];

  formPoArray: any[] = [
    // {
    //   label: 'Employee ID',
    //   placeholder: 'Employee ID',
    //   control_name: 'empid',
    //   inputType: 'input',
    //   initial_value: null,
    //   validations: [Validators.required, Validators.maxLength(100)],
    //   field_width: 'col-md-3'
    // },

    {
      label: "Order ID",
      placeholder: "Name",
      control_name: "orderid",
      inputType: "editor",
      initial_value: null,

      field_width: "col-md-4",
    },
    {
      label: "Category",
      placeholder: "Name",
      control_name: "categoryname",
      inputType: "editor",
      initial_value: null,

      field_width: "col-md-4",
    },
    {
      label: "SubCategory",
      placeholder: "Name",
      control_name: "subcategory",
      inputType: "editor",
      initial_value: null,

      field_width: "col-md-4",
    },
    {
      label: "Requested By",
      placeholder: "Name",
      control_name: "requested_by",
      inputType: "editor",
      initial_value: null,

      field_width: "col-md-4",
    },
    {
      label: "Company",
      placeholder: "Name",
      control_name: "company",
      inputType: "editor",
      initial_value: null,

      field_width: "col-md-4",
    },
    {
      label: "Value",
      placeholder: "Name",
      control_name: "value",
      inputType: "editor",
      initial_value: null,

      field_width: "col-md-4",
    },
    {
      label: "Quantity",
      placeholder: "Name",
      control_name: "unit",
      inputType: "editor",
      initial_value: null,

      field_width: "col-md-4",
    },
    {
      label: "Requested Date",
      placeholder: "Name",
      control_name: "created_at",
      inputType: "editor",
      initial_value: null,

      field_width: "col-md-4",
    },
    {
      label: "Approved Date",
      placeholder: "Name",
      control_name: "updated_at",
      inputType: "editor",
      initial_value: null,

      field_width: "col-md-4",
    },
    {
      label: "Vendor",
      placeholder: "Vendor",
      control_name: "vendor",
      inputType: "editor",
      field_width: "col-md-4",
    },
    {
      label: "Total Amount",
      placeholder: "Total Amount",
      control_name: "total_amount",
      inputType: "editor",
      field_width: "col-md-4",
    },
    {
      label: "Type",
      placeholder: "type",
      control_name: "typename",
      inputType: "editor",
      field_width: "col-md-4",
    },
    {
      label: "PO Number",
      placeholder: "Po Number",
      control_name: "number",
      inputType: "input",
      validations: [Validators.required],
      field_width: "col-md-4",
    },
    {
      label: "PO Date",
      placeholder: "Company",
      control_name: "date",
      inputType: "datepicker",
      validations: [Validators.required],
      field_width: "col-md-4",
    },
  ];

  financeLevelOptions: any[] = [
    
      // {
      //   label: "L1-Finance Controller",
      //   value: "11",
      // },
    
    {
      label: "L1-CFO",
      value: "3",
    },
    {
      label: "L2-GCFO",
      value: "4",
    },
  ];

  poRequired: any[] = [
    {
      label: "Yes",
      value: "1",
    },
    {
      label: "No",
      value: "2",
    },
  ];

  cfoLevelOptions: any[] = [
    {
      label: "L1-CFO",
      value: "3",
    },
  ];
  editorConfigRemark: AngularEditorConfig = {
    spellcheck: true,
    editable: true,
    height: "auto",
    minHeight: "0",
    maxHeight: "auto",
    width: "auto",
    minWidth: "0",
    translate: "yes",
    enableToolbar: true,
    showToolbar: true,
    placeholder: "Enter text here...",
    defaultParagraphSeparator: "",
    defaultFontName: "",
    defaultFontSize: "",
    fonts: [
      { class: "arial", name: "Arial" },
      { class: "times-new-roman", name: "Times New Roman" },
      { class: "calibri", name: "Calibri" },
      { class: "comic-sans-ms", name: "Comic Sans MS" },
    ],
    customClasses: [
      {
        name: "quote",
        class: "quote",
      },
      {
        name: "redText",
        class: "redText",
      },
      {
        name: "titleText",
        class: "titleText",
        tag: "h1",
      },
    ],
    uploadUrl: "v1/image",
    uploadWithCredentials: false,
    sanitize: true,
    toolbarPosition: "top",
    toolbarHiddenButtons: [],
  };
  editorConfig: AngularEditorConfig = {
    spellcheck: true,
    editable: false,
    height: "auto",
    minHeight: "0",
    maxHeight: "auto",
    width: "auto",
    minWidth: "0",
    translate: "yes",
    enableToolbar: false,
    showToolbar: false,
    placeholder: "Enter text here...",
    defaultParagraphSeparator: "",
    defaultFontName: "",
    defaultFontSize: "",
    fonts: [
      { class: "arial", name: "Arial" },
      { class: "times-new-roman", name: "Times New Roman" },
      { class: "calibri", name: "Calibri" },
      { class: "comic-sans-ms", name: "Comic Sans MS" },
    ],
    customClasses: [
      {
        name: "quote",
        class: "quote",
      },
      {
        name: "redText",
        class: "redText",
      },
      {
        name: "titleText",
        class: "titleText",
        tag: "h1",
      },
    ],
    uploadUrl: "v1/image",
    uploadWithCredentials: false,
    sanitize: true,
    toolbarPosition: "top",
    toolbarHiddenButtons: [],
  };
  maxHeaderLevel: boolean = false;
  showLevel: boolean;
  showFinanceLevel: boolean;
  level: any;
  finance_level: any;
  po_required: any;
  finance_levelstd: any;
  showProjectField: boolean;
  project: any;
  headerData: any = [];
  orgHeaderData: any;
  headerSub: Subscription;
  currentArrowStatus: string;
  selBuhead: any;

  displayItemVendor: any = false;
  isInfraSubCatVendor: any = false;
  isSuspendRequest: boolean = false;
  isDeliveryRequest: boolean = false;
  isDeliveryView: boolean = false;
  isUserDelivery: boolean = false;
  isUserDeliveryView: boolean = false;
  isPoRequest: boolean = false;
  // vendorOptions:any=[[{label:"vendor1",value:"1"},{label:"vendor11",value:"11"}],[{label:"vendor2",value:"1"},{label:"vendor22",value:"22"}],[{label:"vendor3",value:"1"},{label:"vendor33",value:"33"}],[{label:"vendor4",value:"1"},{label:"vendor44",value:"44"}]];
  vendorOptions: any = [];
  vendorOrgOptions: any = [];
  vendorInfraOrgOptions: any = [];
  vendorHeaderList: any = [];
  VendorHeaderCode: any;

  isApproverItHead: boolean = false;
  isApproverIt1Head: boolean = false;
  userDefaultCompanyId: any;
  userCompanyOptions: any = [];
  currentTabindex: number;

  isUpdateVendor: boolean = false;
  updateVendorArr: any = [];
  poVendorRemark: any = "";
  userRole: any;
  useridNew: any;
  isMarked: any = [];
  costPerUnit: any = {};
  changedVendor: any = {};
  changedData: any = {};
  deliverobj: any;
  role: any;
  approvalBtn: boolean;
  actualCost: any;

  constructor(
    private globalService: GlobalService,
    private masterService: MasterService,
    private toasterService: ToasterService,
    private sweetAlert: SweetAlertService,
    protected sanitizer: DomSanitizer,
    private ngxService: NgxUiLoaderService,
    private router: Router,
    private route: ActivatedRoute,
    public authInfo: AuthService,
    private layout: LayoutComponent
  ) {
    this.useridNew =
      this.authInfo.userInfo.value && this.authInfo.userInfo.value.id;
    this.role =
      this.authInfo.userInfo.value && this.authInfo.userInfo.value.role;
    
    this.ngxService.start();
    this.route.params.subscribe((params: any) => {
      if (params && params["id"]) this.id = +window.atob(params["id"]);

      if (params && params["type"])
        this.viewType = +window.atob(params["type"]);

      if (params && params["status"]) {
        let approveStatus = +window.atob(params["status"]);
        this.reviewCompleted = approveStatus ? true : false;
        this.currentTabindex = approveStatus;
      }

      if (params && params["userid"])
        this.uuId = +window.atob(params["userid"]);
    });

    this.route.url.subscribe((url: any) => {
      this.url = url && url[0].path;
      if (url && url[0].path == "raise-request") {
        // console.log("url raise iss",url);
        this.showRaiseRequest = true;
        this.showArrowData = false;
        this.getDropdownData("masterdata", "location");
        this.getDropdownData("category");
        this.getheaderdata();
        this.getbuheadOptions();
      } else if (url && url[0].path == "edit-request") {
        this.editRaisedRequest = true;
        this.showRaiseRequest = true;
        this.showArrowData = false;
        this.getbuheadOptions();
        this.getData();
      } else if (url && url[0].path == "view-request") {
        this.showUserView = true;
        this.showProcurementView = true;
     
        this.showArrowData = true;
        this.getRaisedDataById();
      } else if (url && url[0].path == "po-request") {
        this.showUserView = true;
        this.isPoRequest = true;

     
        this.showArrowData = true;
        this.getRaisedDataById();
      } else if (url && url[0].path == "suspend-request") {
        this.isSuspendRequest = true;
        this.showUserView = true;
   
        this.showArrowData = true;
        this.getRaisedDataById();
      } else if (url && url[0].path == "delivery-request") {
        this.showUserView = true;
     
        this.isDeliveryRequest = true;
        this.getRaisedDataById();
      } else if (url && url[0].path == "delivery-view") {
        this.isDeliveryView = true;
        this.showUserView = true;
       

        this.getRaisedDataById();
      } else if (url && url[0].path == "delivery") {
        this.isUserDelivery = true;
        this.showUserView = true;
        

        this.getRaisedDataById();
      } else if (url && url[0].path == "userdelivery") {
        this.isUserDeliveryView = true;
        this.showUserView = true;
     
        this.isUserDeliveryBtn = false;
        this.getRaisedDataById();
      } else if (url && url[0].path == "user-approval") {
        this.userid =
          this.authInfo.userInfo.value && this.authInfo.userInfo.value.id;
        this.showApproveRequest = true;
        this.showArrowData = true;
        this.isUserApproval = true;
        this.reviewCompleted = true;
        this.getApproveforRaisedDataById();
        this.getDropdownData("project", "");
      } else if (url && url[0].path == "approve-request") {
        this.userid =
          this.authInfo.userInfo.value && this.authInfo.userInfo.value.id;
        this.showApproveRequest = true;
        this.showArrowData = true;
        // this.getMasterData('sub_category','subcatvendor')
        // this.getApproveforRaisedDataById();
        //   this.getDropdownData('project','');
        //   this.getheaderdatabyId(this.uuId);

        this.getApproveRequestData();

        // this.getDropdownData('subvendormapping');
      } else if (url && url[0].path == "display-request") {
        this.isdisplayRequest = true;
        this.userid =
          this.authInfo.userInfo.value && this.authInfo.userInfo.value.id;
        this.showApproveRequest = true;
        this.showArrowData = true;
        this.getApproveforRaisedDataById();
        this.getDropdownData("project", "");
        this.getheaderdatabyId(this.uuId);
      } else if (url && url[0].path == "update-vendor") {
        this.userid =
          this.authInfo.userInfo.value && this.authInfo.userInfo.value.id;
        this.showApproveRequest = true;
        this.showArrowData = true;
        this.isUpdateVendor = true;
        this.getApproveRequestData();
      }
    });

    this.headerSub = this.authInfo.headerData.subscribe((val) => {
      if (val) {
        this.headerData = val && Object.values(val[2]);
        this.orgHeaderData = this.headerData;
      
      }
    });

    this.tinyInitObj = {
      theme: "modern",
      height: 150,
      plugins: [
        "advlist autolink lists link image charmap print preview hr anchor pagebreak",
        "searchreplace wordcount visualblocks visualchars fullscreen",
        "insertdatetime media nonbreaking save table contextmenu directionality",
        "emoticons template paste textcolor colorpicker textpattern imagetools",
      ],
    };

    // masterType : project
  }

  ngOnInit(): void {
   
  }

  getApproveRequestData() {
    Promise.all([
      this.getMasterData("sub_category", "subcatvendor"),
      this.getMasterData("infra", "subcatvendorinfra"),
      this.getMasterData("company"),
    ])
      .then((val) => {
        setTimeout(() => {
          this.getApproveforRaisedDataById();
        }, 1000);
        this.getDropdownData("project", "");
        this.getheaderdatabyId(this.uuId);
        if (this.isUpdateVendor) this.getVendorHistory();
      })
      .catch((err) => {});
  }

  getVendorHistory() {
    this.poVendorRemark = "";
    return new Promise((resolve, reject) => {
      this.globalService
        .postRequest("procurement/get-vendor-history", { id: this.id })
        .subscribe(
          (response: any) => {
            if (
              response &&
              response.sc == 1 &&
              response.result &&
              response.result.length
            ) {
              _.each(response.result, (item, index) => {
                item.updatedAt =
                  item.updatedAt &&
                  moment(item.updatedAt).format("DD-MMM-YYYY HH:mm:ss");
                if (index)
                  this.poVendorRemark =
                    this.poVendorRemark +
                    "\n* " +
                    item.vendor_remark +
                    " on " +
                    item.updatedAt;
                else
                  this.poVendorRemark =
                    this.poVendorRemark +
                    "* " +
                    item.vendor_remark +
                    " on " +
                    item.updatedAt;
              });
            } else {
              this.poVendorRemark = "";
            }
            // resolve();
          },
          (error: any) => {
            reject();
          }
        );
    });
  }

  getbuheadOptions() {
    return new Promise((resolve, reject) => {
      this.globalService.getRequest("user/bulist", {}).subscribe(
        (response: any) => {
          if (response && response.sc == 1) {
            // this.ngxService.stop();

            _.each(response.result, (item) => {
              item.value = item.id && item.id.toString();
              item.label = item.name;
            });
            let options = JSON.parse(JSON.stringify(response.result));
            this.buheadOptions = [...options];
            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "bu_id",
              })
            ].options = options;

            //             let defaultBu=_.findWhere(this.buheadOptions, {isdefault:1}).value;

            // this.dropdownForm.newForm.controls['bu_id'].patchValue(defaultBu);
          }
          // resolve();
        },
        (error: any) => {
          reject();
        }
      );
    });
  }

  getheaderdatabyId(uuid) {
    return new Promise((resolve, reject) => {
      this.globalService
        .getRequest("procurement/getheaderdata", { uuid: uuid })
        .subscribe(
          (response: any) => {
            if (
              response &&
              response.sc == 1 &&
              response.result &&
              response.result.length
            ) {
              this.layout.totalAmountVal.next(
                response.result[0] && response.result[0].Total_Amount_Approved
              );
              this.layout.totalAmountBUVal.next(
                response.result[1] &&
                  response.result[1].Total_Amount_Approved_IN_BU
              );
              this.layout.totalAmountBreakupVal.next(response.result[3]);
              this.layout.totalAmountBUBreakupVal.next(response.result[4]);
              this.layout.userNameBUVal.next(
                this.authInfo.userInfo.value &&
                  this.authInfo.userInfo.value["name"]
              );
            }
            // resolve();
          },
          (error: any) => {
            reject();
          }
        );
    });
  }

  getheaderdata() {
    return new Promise((resolve, reject) => {
      this.globalService.getRequest("procurement/getheaderdata").subscribe(
        (response: any) => {
          if (
            response &&
            response.sc == 1 &&
            response.result &&
            response.result.length
          ) {
            this.layout.totalAmountVal.next(
              response.result[0] && response.result[0].Total_Amount_Approved
            );
            this.layout.totalAmountBUVal.next(
              response.result[1] &&
                response.result[1].Total_Amount_Approved_IN_BU
            );
            this.layout.totalAmountBreakupVal.next(response.result[3]);
            this.layout.totalAmountBUBreakupVal.next(response.result[4]);
            this.layout.userNameVal.next(
              this.authInfo.userInfo.value &&
                this.authInfo.userInfo.value["name"]
            );
            this.layout.userNameBUVal.next(
              this.authInfo.userInfo.value &&
                this.authInfo.userInfo.value["name"]
            );
          }
          // resolve();
        },
        (error: any) => {
          reject();
        }
      );
    });
  }

  onVendorNonHeaderChange(vendorid) {
    _.each(this.vendorOptions, (item, index) => {
      let selid = {};
      if (item && item.length) {
        selid = _.findWhere(item, { value: vendorid && vendorid.toString() });
        if (!_.isEmpty(selid)) {
         
          if (this.stationaryApiData && this.stationaryApiData.length) {
            if (
              this.stationaryApiData[index] &&
              this.stationaryApiData[index].vendor
            ) {
              this.stationaryApiData[index].vendor =
                vendorid && vendorid.toString();
            }
          }

          if (this.stationaryTableData && this.stationaryTableData.length) {
            if (
              this.stationaryTableData[index] &&
              this.stationaryTableData[index]["8Vendor"]
            ) {
              this.stationaryTableData[index]["8Vendor"] =
                vendorid && vendorid.toString();
            }
          }
          // idarr.push(selid['id']);
        }
      }
    });
  }

  onAltVendorNonHeaderChange(vendorid) {
    //console.log("stationaryApiData iss",this.stationaryApiData);

    _.each(this.vendorOptions, (item, index) => {
      let selid = {};
      if (item && item.length) {
        selid = _.findWhere(item, { value: vendorid && vendorid.toString() });
        if (!_.isEmpty(selid)) {
          let currentVendor = "";

          if (this.stationaryApiData && this.stationaryApiData.length) {
            if (
              this.stationaryApiData[index] &&
              this.stationaryApiData[index].vendor
            ) {
              currentVendor = this.stationaryApiData[index].vendor;
              this.stationaryApiData[index].vendor =
                vendorid && vendorid.toString();
            }
          }

          if (currentVendor != selid["value"]) {
            let obj = {};

            if (this.updateVendorArr && this.updateVendorArr.length) {
              let rowid = selid["id"];
              let vendorObj = _.findWhere(this.updateVendorArr, { id: rowid });
              if (_.isEmpty(vendorObj)) {
                obj["id"] = rowid;
                obj["vendor"] = selid["value"];
                this.updateVendorArr.push(obj);
              } else {
                vendorObj["vendor"] = selid["value"];
              }
            } else {
              obj["id"] = selid["id"];
              obj["vendor"] = selid["value"];
              this.updateVendorArr.push(obj);
            }
          
          }

          if (this.stationaryTableData && this.stationaryTableData.length) {
            if (
              this.stationaryTableData[index] &&
              this.stationaryTableData[index]["9WVendor"]
            ) {
              this.stationaryTableData[index]["9WVendor"] =
                vendorid && vendorid.toString();
            }
          }
          // idarr.push(selid['id']);
        }
      }
    });
  }

  onAltVendorHeaderChange(vendorid) {
 

    // console.log("data iss",this.vendorOptions);

    _.each(this.vendorOptions, (item, index) => {
      let selid = {};
      if (item && item.length) {
        selid = _.findWhere(item, { value: vendorid && vendorid.toString() });
        if (!_.isEmpty(selid)) {
      
          let currentVendor = "";
          if (this.apiData && this.apiData.length) {
            if (this.apiData[index] && this.apiData[index].vendor) {
              currentVendor = this.apiData[index].vendor;
              this.apiData[index].vendor = vendorid && vendorid.toString();
            }
          }
          //console.log("currentVendor",currentVendor,selid["value"]);

          if (currentVendor != selid["value"]) {
            let obj = {};

            if (this.updateVendorArr && this.updateVendorArr.length) {
              let rowid = selid["id"];
              let vendorObj = _.findWhere(this.updateVendorArr, { id: rowid });
              if (_.isEmpty(vendorObj)) {
                obj["id"] = rowid;
                obj["vendor"] = selid["value"];
                this.updateVendorArr.push(obj);
              } else {
                vendorObj["vendor"] = selid["value"];
              }
            } else {
              obj["id"] = selid["id"];
              obj["vendor"] = selid["value"];
              this.updateVendorArr.push(obj);
            }
            //console.log("updateVendorArr",this.updateVendorArr);
          }

          if (this.tableData && this.tableData.length) {
            if (this.tableData[index] && this.tableData[index]["9WVendor"]) {
              this.tableData[index]["9WVendor"] =
                vendorid && vendorid.toString();
            }
          }
          // idarr.push(selid['id']);
        }
      }
    });
  }

  onVendorHeaderChange(vendorid) {
   
    let idarr = [];
    _.each(this.vendorOptions, (item) => {
      let selid = {};
      if (item && item.length) {
        selid = _.findWhere(item, { value: vendorid && vendorid.toString() });
        if (!_.isEmpty(selid)) {
        

          idarr.push(selid["id"]);
        }
      }
    });
    //let selOption=this.vendorOptions[index];
    //console.log("selOption iss",selOption);
    if (idarr && idarr.length) {
      // let selid=_.findWhere(selOption,{value:vendorid && vendorid.toString()}).id;
      // console.log("selid iss",selid);

      this.defaultVendorChecked = false;
      return new Promise((resolve, reject) => {
        this.globalService
          .postRequest("procurement/update-vendor", {
            id: idarr.toString(),
            vendor: vendorid,
          })
          .subscribe(
            (response: any) => {
              this.getApproveforRaisedDataById();
              // resolve();
            },
            (error: any) => {
              // this.apihitting = false;
              // this.apihitting2 = false;
              reject();
            }
          );
      });
    }
  }

  onAltVendorNonItemChange(vendorid, index) {
    let obj = {};
   

    if (this.updateVendorArr && this.updateVendorArr.length) {
      let rowid = this.stationaryApiData[index].id;
      let vendorObj = _.findWhere(this.updateVendorArr, { id: rowid });
      if (_.isEmpty(vendorObj)) {
        obj["id"] = rowid;
        obj["vendor"] = vendorid;
        this.updateVendorArr.push(obj);
      } else {
        vendorObj["vendor"] = vendorid;
      }
    } else {
      let rowid = this.stationaryApiData[index].id;
      obj["id"] = rowid;
      obj["vendor"] = vendorid;
      this.updateVendorArr.push(obj);
    }
    
  }

  onVendorNonItemChange(vendorid, index) {
    if (this.stationaryApiData && this.stationaryApiData.length) {
      if (
        this.stationaryApiData[index] &&
        this.stationaryApiData[index].vendor
      ) {
        this.stationaryApiData[index].vendor = vendorid && vendorid.toString();
      }
    }
    if (this.stationaryTableData && this.stationaryTableData.length) {
      if (
        this.stationaryTableData[index] &&
        this.stationaryTableData[index]["8Vendor"]
      ) {
        this.stationaryTableData[index]["8Vendor"] =
          vendorid && vendorid.toString();
      }
    }
  }

  onAltVendorItemChange(vendorid, index) {
    let obj = {};

    if (this.updateVendorArr && this.updateVendorArr.length) {
      let rowid = this.apiData[index].id;
      let vendorObj = _.findWhere(this.updateVendorArr, { id: rowid });
      if (_.isEmpty(vendorObj)) {
        obj["id"] = rowid;
        obj["vendor"] = vendorid;
        this.updateVendorArr.push(obj);
      } else {
        vendorObj["vendor"] = vendorid;
      }
    } else {
      let rowid = this.apiData[index].id;
      obj["id"] = rowid;
      obj["vendor"] = vendorid;
      this.updateVendorArr.push(obj);
    }
  }

  onVendorItemChange(vendorid, index) {
    let selOption = this.vendorOptions[index];
    if (selOption && selOption.length) {
      this.defaultVendorChecked = false;
      let selid = _.findWhere(selOption, {
        value: vendorid && vendorid.toString(),
      }).id;
     

      return new Promise((resolve, reject) => {
        this.globalService
          .postRequest("procurement/update-vendor", {
            id: selid,
            vendor: vendorid,
          })
          .subscribe(
            (response: any) => {
              // resolve();
            },
            (error: any) => {
              // this.apihitting = false;
              // this.apihitting2 = false;
              reject();
            }
          );
      });
    }
  }

  onExpensiveChange(value, tableId) {
    let obj = {
      expensive: value ? 1 : 0,
      id: tableId,
    };

    this.globalService
      .postRequest("procurement/mark-expensive", obj)
      .subscribe((result: any) => {
        if (result && result.sc && result.sc == 1) {
          this.toasterService.showToaster("Updated Successfully.", "success");
        }
      });
  }

  onUserDeliveryConfirmation(value, tableId) {
    this.Userdeliverydata.push(tableId);

  
  }

  onMarkReplacement(value, index, id) {
    this.isMarked[index] = value;
    this.isdisplayRequest = !this.isdisplayRequest;
    this.changedData[`${id}`] = {
      marked: !value,
    };
  }

  changeInCost(value, id, i, unit) {
    this.costPerUnit[`${id}`] = {
      cost: value,
      unitNo: unit,
    };
  }

  onVendorChange(value, id, i) {
    this.changedVendor[`${id}`] = {
      vendorid: value,
    };
  }

  // getApproveforRaisedDataById() {
  //   this.approverTableData = [];
  //   this.raisedByUserData = [];
  //   this.raisedByRecruitData = [];
  //   this.raisedByLicenseData = [];
  //   this.tableData = [];
  //   this.apiData = [];
  //   this.displayItemVendor = false;
  //   return new Promise((resolve, reject) => {
  //     this.isCurrentcostAdmin = false;
  //     this.globalService
  //       .putRequest("procurement/getRaiseDataId", { id: this.id })
  //       .subscribe(
  //         (response: any) => {
           
  //           if (response && response.sc == 1) {
           

  //             if (response.result[2] && response.result[2].length) {
  //               if (this.viewType == 1) {
  //                 this.raisedByUserHeader = [
  //                   "Order ID",
  //                   "Requested by",
  //                   "Company",
  //                   "Requested on",
  //                   "Delivery location",
  //                 ];
  //                 this.raisedByLicense = [
  //                   "Project",
                   
  //                  ]
  //               }
  //               else if (response.result[2][0].category_name === "New Recruit") {
  //                 this.raisedByUserHeader = [
  //                   "Order ID",
  //                   "Requested by",
  //                   "Company",
  //                   "Requested on",
  //                   "Delivery location",
  //                   "Category"
  //                 ];

  //                 this.raisedByRecruit = [
  //                   "New Joiner Name",
  //                   "Company",
  //                   "Designation/Department",
  //                   "Joining Date"
  //                   ]
                
  //               }
  //               else 
  //                 this.raisedByUserHeader = [
  //                   "Order ID",
  //                   "Requested by",
  //                   "Company",
  //                   "Requested on",
  //                   "Delivery location",
  //                   "Category",
  //                 ];

  //               this.raisedByUserData.push(response.result[2][0].orderid);
  //               this.raisedByUserData.push(
  //                 response.result[2][0].raised_by_name
  //               );
  //               this.raisedByUserData.push(response.result[2][0].company_name);
  //               this.layout.userNameVal.next(response.result[2][0].raised_by_);
  //               let raiseDate =
  //                 response.result[2][0].raise_time &&
  //                 moment(response.result[2][0].raise_time).format(
  //                   "YYYY-MM-DD HH:mm"
  //                 );
  //               this.raisedByUserData.push(raiseDate);
  //               this.raisedByUserData.push(response.result[2][0].location_name);
  //               if ( response.result[2][0].category_name === "New Recruit" ) {
  //                this.raisedByRecruitData.push(response.result[2][0].new_joiners_name);
  //                this.raisedByRecruitData.push(response.result[2][0].new_joiner_company_name);
  //                this.raisedByRecruitData.push(response.result[2][0].recruit_department);
  //                this.raisedByRecruitData.push(response.result[2][0].joining_date);
                
  //               }
  //               if ( response.result[2][0].category_name === "License" ) {
                  
  //                 this.raisedByLicenseData.push(response.result[2][0].license_project);
                  
  //                }
               
  //               if (this.viewType != 1)
  //                 this.raisedByUserData.push(
  //                   response.result[2][0].category_name
  //                 );
  //             }

  //             if (response.result[1] && response.result[1].length) {
  //               let roleDataFilter = response.result[1].filter((item) => {
  //                 return (
  //                   item.approver_id == this.useridNew &&
  //                   item.approval_status_name == "Pending"
  //                 );
  //               });

  //               this.userRole = roleDataFilter[0]?.approvar_level_name;
              
  //               let costAdminId = 0;
  //               // this.isMarked = [];
  //               _.each(response.result[1], (item, index) => {
  //                 let obj = {};
  //                 obj["name"] = item.approver_name;
  //                 obj["date"] =
  //                   item.approvalDate &&
  //                   moment(item.approvalDate).format("YYYY-MM-DD  HH:mm");
  //                 obj["level"] = item.approvar_level_name;
  //                 obj["remark"] = item.remark;
  //                 obj["status"] = item.approval_status_name;

  //                 if (
  //                   item.approvar_level_name == "COST ADMIN 1" &&
  //                   item.approver_id == this.authInfo.userInfo.value.id &&
  //                   item.iscurrent
  //                 ) {
  //                   this.isCurrentcostAdmin = true;
  //                   this.displayItemVendor = true;
  //                 }

  //                 if (
  //                   item.approvar_level_name == "COST ADMIN 2" &&
  //                   item.approver_id == this.authInfo.userInfo.value.id &&
  //                   item.iscurrent
  //                 ) {
  //                   this.displayItemVendor = true;
  //                 }

  //                 if (
  //                   item.approvar_level_name == "IT HEAD 1" &&
  //                   item.approver_id == this.authInfo.userInfo.value.id &&
  //                   item.iscurrent
  //                 ) {
  //                   this.isApproverItHead = true;
  //                   this.isApproverIt1Head = true;
  //                   this.finance_levelstd =
  //                     response.result[2] &&
  //                     response.result[2][0] &&
  //                     response.result[2][0].finance_levelstd;
  //                 }

  //                 if (
  //                   item.approvar_level_name == "IT HEAD 2" &&
  //                   item.approver_id == this.authInfo.userInfo.value.id &&
  //                   item.iscurrent
  //                 ) {
  //                   this.isApproverItHead = true;
  //                   this.finance_levelstd =
  //                     response.result[2] &&
  //                     response.result[2][0] &&
  //                     response.result[2][0].finance_levelstd;
  //                 }

  //                 if (
  //                   item.approvar_level_name == "COST ADMIN 1" &&
  //                   item.approver_id == this.authInfo.userInfo.value.id &&
  //                   !item.iscurrent
  //                 )
  //                   costAdminId = item.approver_id;

  //                 if (
  //                   item.approvar_level_name == "IT HEAD 3" &&
  //                   item.approver_id == this.authInfo.userInfo.value.id &&
  //                   item.approver_id == costAdminId &&
  //                   item.iscurrent &&
  //                   this.viewType == 1
  //                 ) {
  //                   // this.getDropdownData('vendor');
  //                   this.isItHead = true;
  //                   this.costAdminGLCode =
  //                     response.result[2] &&
  //                     response.result[2][0] &&
  //                     response.result[2][0].gl_code;
  //                   // this.costAdminVendorCode=response.result[2] && response.result[2][0] && response.result[2][0].vendor_id && response.result[2][0].vendor_id.toString();
  //                   this.project =
  //                     response.result[2] &&
  //                     response.result[2][0] &&
  //                     response.result[2][0].project;
  //                 }

  //                 if (item.iscurrent) {
  //                   this.currentArrow = index;
  //                   if (index > 1)
  //                     this.currentArrowStatus = `${item.approval_status_name} by ${item.approvar_level_name}`;
  //                 }
  //                 if (this.userRole == "CFO" || this.userRole == "GCFO")
  //                   obj["expensive"] = obj["expensive"] ? true : false;
  //                 if (
  //                   this.userRole == "IT HEAD 1" ||
  //                   this.userRole == "IT HEAD 2"
  //                 ) {
  //                   obj["replacement"] = obj["replacement"] ? true : false;
  //                   this.isMarked.push(!obj["replacement"]);
  //                 }

  //                 this.approverTableData.push(obj);
  //               });
  //             }

  //             // if(this.isCurrentcostAdmin)
  //             //   this.getDropdownData('vendor')

  //             // if(response && response.result && response.result[2] && response.result[2][0] &&response.result[2][0].category_name && response.result[2][0].category_name == 'New Recruit'){
  //             //   this.showEmployeesField = true;
  //             //   this.employeeNames = response.result[2][0].description;
  //             // }

  //             if (this.isApproverItHead) {
  //               this.userDefaultCompanyId =
  //                 response.result[2] &&
  //                 response.result[2][0] &&
  //                 response.result[2][0].company &&
  //                 response.result[2][0].company.toString();
  //               // this.finance_levelstd = response.result[2] && response.result[2][0] && response.result[2][0].finance_levelstd
  //             }
  //             if (this.isApproverIt1Head) {
  //               this.finance_levelstd =
  //                 response.result[2] &&
  //                 response.result[2][0] &&
  //                 response.result[2][0].finance_levelstd;
  //             }

  //             this.apiData = response.result[0];
  //             this.reasonOfRequest =
  //               response.result[2] &&
  //               response.result[2][0] &&
  //               response.result[2][0].remark;
  //             this.category_name =
  //               response.result[2] &&
  //               response.result[2][0] &&
  //               response.result[2][0].category_name;
  //             this.level =
  //               response.result[2] &&
  //               response.result[2][0] &&
  //               response.result[2][0].level;
  //             this.finance_level =
  //               response.result[2] &&
  //               response.result[2][0] &&
  //               response.result[2][0].finance_level;

  //             this.project =
  //               response.result[2] &&
  //               response.result[2][0] &&
  //               response.result[2][0].project;

  //             if (
  //               response.result[2] &&
  //               response.result[2][0] &&
  //               response.result[2][0].filepath
  //             ) {
  //               this.candidateAttachments = [];
  //               this.attachmentFiles = [];

  //               let attachments =
  //                 response.result[2] &&
  //                 response.result[2][0].filepath &&
  //                 response.result[2][0].filepath.split(",");

  //               if (attachments && attachments.length) {
  //                 this.candidateAttachments = _.map(attachments, (image) => {
  //                   let type = image
  //                     .split(".")
  //                     [image.split(".").length - 1].toLowerCase();
  //                   return this.sanitizer.bypassSecurityTrustResourceUrl(
  //                     type != "doc" && type != "docx"
  //                       ? environment.apiUrl + image
  //                       : "https://view.officeapps.live.com/op/embed.aspx?src=" +
  //                           environment.apiUrl +
  //                           image
  //                   );
  //                 });

  //                 _.each(attachments, (image) => {
  //                   let obj = {};
  //                   let type = image
  //                     .split(".")
  //                     [image.split(".").length - 1].toLowerCase();
  //                   obj["type"] = type;
  //                   obj["name"] = image;
  //                   obj["blob"] = this.sanitizer.bypassSecurityTrustResourceUrl(
  //                     type != "doc" && type != "docx"
  //                       ? environment.apiUrl + image
  //                       : "https://view.officeapps.live.com/op/embed.aspx?src=" +
  //                           environment.apiUrl +
  //                           image
  //                   );
  //                   this.attachmentFiles.push(obj);
  //                 });
  //               }
  //             }

  //             this.arrowData = [];
  //             let initObj = { levelname: "Raised", approver: "" };
  //             this.arrowData.push(initObj);

  //             _.each(response.result[1], (item) => {
  //               let obj = {};
  //               obj["level"] = item.approvar_level_id;
  //               obj["levelname"] = item.approvar_level_name;
  //               let str1 = item.approver_name;
  //               let str2 = item.approval_status_name
  //                 ? item.approval_status_name
  //                 : "Pending";
  //               obj["approver"] = str1.concat("(", str2, ")");
  //               this.arrowData.push(obj);

  //               if (
  //                 item.approver_id == this.authInfo.userInfo.value.id &&
  //                 this.reviewCompleted &&
  //                 !this.isUserApproval
  //               ) {
  //                 if (this.viewType == 1)
  //                   this.standardReason = item.remark
  //                     ? item.remark
  //                     : this.standardReason;
  //                 else
  //                   this.stationaryReasonOfRequest = item.remark
  //                     ? item.remark
  //                     : this.stationaryReasonOfRequest;
  //               }
  //             });

  //             if (
  //               response.result[2] &&
  //               response.result[2][0] &&
  //               response.result[2][0].vendor_id
  //             ) {
  //               this.VendorHeaderCode =
  //                 response.result[2][0].vendor_id &&
  //                 response.result[2][0].vendor_id.toString();
  //             }

           

  //             this.approver = this.arrowData[0].approver;

  //             if (this.viewType == 1) {
  //               this.standardForm = true;
  //               if (
  //                 response.result[1] &&
  //                 response.result[1][1] &&
  //                 response.result[1][1].approvar_level_name == "IT HEAD 1" &&
  //                 response.result[1][1].approval_status_name == "Pending"
  //               ) {
  //                 this.disablesFinanceLevel = true;
  //                 // if(response.result[2][0].category_name=='New Recruit')
  //                 // this.financeLevelNonMandatory=true;
  //               } else {
  //                 this.disablesFinanceLevel = false;
  //               }
  //               this.showTotalCostRow = true;

  //               //this.tableHeader=["S.No.","Category","Sub Category","Value","Unit","Total Cost","Vendor"];
  //               if (this.isUpdateVendor) {
  //                 if (this.userRole == "CFO" || this.userRole == "GCFO") {
  //                   this.tableHeader = [
  //                     "S.No.",
  //                     "Category",
  //                     "Sub Category",
  //                     "Value",
  //                     "Unit",
  //                     "Total Cost",
  //                     "Vendor",
  //                     "Alternate Vendor",
  //                     "Mark Item For Price Review",
  //                   ];
  //                 } else if (
  //                   this.userRole == "IT HEAD 1" ||
  //                   this.userRole == "IT HEAD 2"
  //                 ) {
  //                   this.tableHeader = [
  //                     "S.No.",
  //                     "Category",
  //                     "Sub Category",
  //                     "Value",
  //                     "Unit",
  //                     "Total Cost",
  //                     "Vendor",
  //                     "Alternate Vendor",
  //                     "Mark for Replacement",
  //                   ];
  //                 } else {
  //                   this.tableHeader = [
  //                     "S.No.",
  //                     "Category",
  //                     "Sub Category",
  //                     "Value",
  //                     "Unit",
  //                     "Total Cost",
  //                     "Vendor",
  //                     "Alternate Vendor",
  //                   ];
  //                 }
  //               } else {
  //                 if (this.userRole == "CFO" || this.userRole == "GCFO") {
  //                   this.tableHeader = [
  //                     "S.No.",
  //                     "Category",
  //                     "Sub Category",
  //                     "Value",
  //                     "Unit",
  //                     "Total Cost",
  //                     "Vendor",
  //                     "Mark Item For Price Review",
  //                   ];
  //                 } else if (
  //                   this.userRole == "IT HEAD 1" ||
  //                   this.userRole == "IT HEAD 2"
  //                 ) {
  //                   this.tableHeader = [
  //                     "S.No.",
  //                     "Category",
  //                     "Sub Category",
  //                     "Value",
  //                     "Unit",
  //                     "Total Cost",
  //                     "Vendor",
  //                     "Mark for Replacement",
  //                   ];
  //                 } else {
  //                   this.tableHeader = [
  //                     "S.No.",
  //                     "Category",
  //                     "Sub Category",
  //                     "Value",
  //                     "Unit",
  //                     "Total Cost",
  //                     "Vendor",
  //                   ];
  //                 }
  //               }
  //               this.isMarked = [];
  //               _.each(this.apiData, (item) => {
  //                 let obj = {};
  //                 obj["1S.No."] = this.tableData.length + 1;
  //                 obj["2Category"] = item.category_name;
  //                 // obj["3Sub Category"]=item.subcategory_name;
  //                 if (item.configuration)
  //                   obj["3Sub Category"] = item.subcategory_name;
  //                 else obj["33Sub Category"] = item.subcategory_name;
  //                 // obj["4Location"]=item.location_name;
  //                 obj["Poshow"] = item.po_required;
  //                 obj["5Value"] = item.value;
  //                 obj["6Unit"] = item.unit;
                
  //                 obj["7Total Cost"] = item.price ? item.price : 0;
  //                 if (this.displayItemVendor) {
  //                   let option = _.filter(this.vendorOrgOptions, (item2) => {
  //                     return item2.id == item.subcategory_id;
  //                   });
  //                   let vendorarr = [];
  //                   if (option && option.length) {
  //                     if (option[0].vendor1) {
  //                       let vendorobj = {};
  //                       vendorobj["id"] = item.id;
  //                       vendorobj["label"] = option[0].vendor1name;
  //                       vendorobj["value"] =
  //                         option[0].vendor1 && option[0].vendor1.toString();
  //                       vendorarr.push(vendorobj);
  //                     }
  //                     if (option[0].vendor2) {
  //                       let vendorobj = {};
  //                       vendorobj["id"] = item.id;
  //                       vendorobj["label"] = option[0].vendor2name;
  //                       vendorobj["value"] =
  //                         option[0].vendor2 && option[0].vendor2.toString();
  //                       vendorarr.push(vendorobj);
  //                     }
  //                     if (option[0].vendor3) {
  //                       let vendorobj = {};
  //                       vendorobj["id"] = item.id;
  //                       vendorobj["label"] = option[0].vendor3name;
  //                       vendorobj["value"] =
  //                         option[0].vendor3 && option[0].vendor3.toString();
  //                       vendorarr.push(vendorobj);
  //                     }

  //                     this.vendorOptions.push(vendorarr);

  //                     if (this.vendorOptions && this.vendorOptions.length) {
  //                       _.each(this.vendorOptions, (itemVen) => {
  //                         if (itemVen && itemVen.length) {
  //                           _.each(itemVen, (itemdata) => {
  //                             if (
  //                               this.vendorHeaderList &&
  //                               this.vendorHeaderList.length
  //                             ) {
  //                               let itemobj = _.findWhere(
  //                                 this.vendorHeaderList,
  //                                 { value: itemdata.value }
  //                               );
  //                               if (_.isEmpty(itemobj)) {
  //                                 this.vendorHeaderList.push(itemdata);
  //                               }
  //                             } else {
  //                               this.vendorHeaderList.push(itemdata);
  //                             }
  //                           });
  //                         }
  //                       });
  //                     }
  //                   } else {
  //                     this.vendorOptions.push(vendorarr);
  //                   }

  //                   obj["8Vendor"] = item.vendor && item.vendor.toString();
  //                 } else {
  //                   if (
  //                     this.userRole == "IT HEAD 1" ||
  //                     this.userRole == "IT HEAD 2"
  //                   ) {
  //                     let option = _.filter(this.vendorOrgOptions, (item2) => {
  //                       return item2.id == item.subcategory_id;
  //                     });
  //                     let vendorarr = [];
  //                     if (option && option.length) {
  //                       if (option[0].vendor1) {
  //                         let vendorobj = {};
  //                         vendorobj["id"] = item.id;
  //                         vendorobj["label"] = option[0].vendor1name;
  //                         vendorobj["value"] =
  //                           option[0].vendor1 && option[0].vendor1.toString();
  //                         vendorarr.push(vendorobj);
  //                       }
  //                       if (option[0].vendor2) {
  //                         let vendorobj = {};
  //                         vendorobj["id"] = item.id;
  //                         vendorobj["label"] = option[0].vendor2name;
  //                         vendorobj["value"] =
  //                           option[0].vendor2 && option[0].vendor2.toString();
  //                         vendorarr.push(vendorobj);
  //                       }
  //                       if (option[0].vendor3) {
  //                         let vendorobj = {};
  //                         vendorobj["id"] = item.id;
  //                         vendorobj["label"] = option[0].vendor3name;
  //                         vendorobj["value"] =
  //                           option[0].vendor3 && option[0].vendor3.toString();
  //                         vendorarr.push(vendorobj);
  //                       }

  //                       this.vendorOptions.push(vendorarr);

  //                       if (this.vendorOptions && this.vendorOptions.length) {
  //                         _.each(this.vendorOptions, (itemVen) => {
  //                           if (itemVen && itemVen.length) {
  //                             _.each(itemVen, (itemdata) => {
  //                               if (
  //                                 this.vendorHeaderList &&
  //                                 this.vendorHeaderList.length
  //                               ) {
  //                                 let itemobj = _.findWhere(
  //                                   this.vendorHeaderList,
  //                                   { value: itemdata.value }
  //                                 );
  //                                 if (_.isEmpty(itemobj)) {
  //                                   this.vendorHeaderList.push(itemdata);
  //                                 }
  //                               } else {
  //                                 this.vendorHeaderList.push(itemdata);
  //                               }
  //                             });
  //                           }
  //                         });
  //                       }
  //                     } else {
  //                       this.vendorOptions.push(vendorarr);
  //                     }

  //                     obj["9Vendor"] = item.vendor.toString();
  //                   } else {
  //                     obj["9Vendor"] = item.vendor_name;
  //                   }
  //                 }

  //                 if (this.isUpdateVendor) {
  //                   let option = _.filter(this.vendorOrgOptions, (item2) => {
  //                     return item2.id == item.subcategory_id;
  //                   });
  //                   let vendorarr = [];
  //                   if (option && option.length) {
  //                     if (option[0].vendor1) {
  //                       let vendorobj = {};
  //                       vendorobj["id"] = item.id;
  //                       vendorobj["label"] = option[0].vendor1name;
  //                       vendorobj["value"] =
  //                         option[0].vendor1 && option[0].vendor1.toString();
  //                       vendorarr.push(vendorobj);
  //                     }
  //                     if (option[0].vendor2) {
  //                       let vendorobj = {};
  //                       vendorobj["id"] = item.id;
  //                       vendorobj["label"] = option[0].vendor2name;
  //                       vendorobj["value"] =
  //                         option[0].vendor2 && option[0].vendor2.toString();
  //                       vendorarr.push(vendorobj);
  //                     }
  //                     if (option[0].vendor3) {
  //                       let vendorobj = {};
  //                       vendorobj["id"] = item.id;
  //                       vendorobj["label"] = option[0].vendor3name;
  //                       vendorobj["value"] =
  //                         option[0].vendor3 && option[0].vendor3.toString();
  //                       vendorarr.push(vendorobj);
  //                     }

  //                     this.vendorOptions.push(vendorarr);

  //                     if (this.vendorOptions && this.vendorOptions.length) {
  //                       _.each(this.vendorOptions, (itemVen) => {
  //                         if (itemVen && itemVen.length) {
  //                           _.each(itemVen, (itemdata) => {
  //                             if (
  //                               this.vendorHeaderList &&
  //                               this.vendorHeaderList.length
  //                             ) {
  //                               let itemobj = _.findWhere(
  //                                 this.vendorHeaderList,
  //                                 { value: itemdata.value }
  //                               );
  //                               if (_.isEmpty(itemobj)) {
  //                                 this.vendorHeaderList.push(itemdata);
  //                               }
  //                             } else {
  //                               this.vendorHeaderList.push(itemdata);
  //                             }
  //                           });
  //                         }
  //                       });
  //                     }
  //                   } else {
  //                     this.vendorOptions.push(vendorarr);
  //                   }

  //                   obj["9WVendor"] = item.vendor && item.vendor.toString();
  //                 }

  //                 if (this.userRole == "CFO" || this.userRole == "GCFO")
  //                   obj["expensive"] = obj["expensive"] ? true : false;
  //                 if (
  //                   this.userRole == "IT HEAD 1" ||
  //                   this.userRole == "IT HEAD 2"
  //                 ) {
  //                   obj["replacement"] = obj["replacement"] ? true : false;
  //                   this.isMarked.push(!obj["replacement"]);
  //                 }
  //                 obj["id"] = item.id || null;

  //                 this.tableData.push(obj);
                
  //                 // let obj2={configuration:item.configuration};
  //                 // this.apiData.push(obj2);
  //               });
  //               this.raisedTableData = this.tableData;
  //               this.totalValue = this.tableData.reduce(
  //                 (s, f) => s + f["7Total Cost"],
  //                 0
  //               );
  //               // this.ngxService.stop();
  //               if (this.displayItemVendor) {
  //                 // if(this.vendorOptions && this.vendorOptions.length){
  //                 //   _.each(this.vendorOptions,item=>{
  //                 //     if(item && item.length){
  //                 //       _.each(item,itemdata=>{
  //                 //         if(this.vendorHeaderList && this.vendorHeaderList.length){
  //                 //           let itemobj=_.findWhere(this.vendorHeaderList,{value:itemdata.value});
  //                 //           if(_.isEmpty(itemobj)){
  //                 //             this.vendorHeaderList.push(itemdata);
  //                 //           }
  //                 //         }
  //                 //         else{
  //                 //           this.vendorHeaderList.push(itemdata);
  //                 //         }
  //                 //       });
  //                 //     }
  //                 //   });
  //                 // }
  //               }
  //             } else {
  //               this.nonStandardForm = true;
  //               let catId =
  //                 response.result[2] &&
  //                 response.result[2][0] &&
  //                 response.result[2][0].category_id;
  //               this.showTotalCostRow = false;
  //               this.description =
  //                 response.result[2] &&
  //                 response.result[2][0] &&
  //                 response.result[2][0].description;

  //               if (
  //                 response.result[2][0].category_name &&
  //                 response.result[2][0].category_name == "Infra"
  //               ) {
  //                 this.isInfraSubCatVendor = true;
  //               } else {
  //                 this.isInfraSubCatVendor = false;
  //               }

  //               if (
  //                 response.result[2][0].category_name == "New Recruit" ||
  //                 response.result[2][0].category_name == "Infra" ||
  //                 response.result[2][0].category_name == "Device" ||
  //                 response.result[2][0].category_name == "License" ||
  //                 response.result[2][0].category_name == "Consummables"
  //               ) {
  //                 // this.stationarySubCategory=true;
  //                 if (
  //                   response.result[1] &&
  //                   response.result[1][0] &&
  //                   response.result[1][0].approvar_level_name ==
  //                     "COST ADMIN 1" &&
  //                   response.result[1][0].approval_status_name == "Pending" &&
  //                   response.result[2][0].category_name != "Consummables"
  //                 ) {
  //                   this.showLevel = true;
  //                   this.showFinanceLevel = true;

  //                   // if(response.result[2][0].category_name=='New Recruit')
  //                   // this.financeLevelNonMandatory=true;
  //                 } else if (
  //                   response.result[1] &&
  //                   response.result[1][1] &&
  //                   response.result[1][1].approvar_level_name ==
  //                     "COST ADMIN 2" &&
  //                   response.result[1][1].approval_status_name == "Pending" &&
  //                   response.result[2][0].category_name != "Consummables"
  //                 ) {
  //                   this.showLevel = true;
  //                   this.showFinanceLevel = true;
  //                   this.pendingCostAdmin2 = true;

  //                   // if(response.result[2][0].category_name=='New Recruit')
  //                   // this.financeLevelNonMandatory=true;
  //                 } else {
  //                   this.disablesFinanceLevel = true;
  //                   this.showLevel = true;
  //                   this.showFinanceLevel = true;
  //                 }

  //                 // response.result[2][0].category_name=='Infra' ? this.showProjectField = true : null;

  //                 if (
  //                   response.result[2][0] &&
  //                   response.result[2][0].category_name == "Infra"
  //                 ) {
  //                   this.showProjectField = true;
  //                 }

  //                 if (response.result[1].length == 1) {
  //                   if (
  //                     response.result[1][0].approvar_level_name ==
  //                       "COST ADMIN 1" &&
  //                     response.result[1][0].approval_status_name == "Pending"
  //                   ) {
  //                     this.displayItemVendor = true;
  //                     if (this.showProjectField) {
  //                       this.disableInfraProject = false;
  //                     }
  //                     this.pendingStationary = true;
  //                     this.stationaryApiData = [];
  //                     this.stationaryTableData = [];
  //                     switch (response.result[2][0].category_name) {
  //                       case "Device": {
  //                         this.getMasterData("sub_category", catId);
  //                         break;
  //                       }
  //                       case "License": {
  //                         this.getMasterData("sub_category", catId);
  //                         break;
  //                       }
  //                       case "New Recruit": {
  //                         this.getMasterData("sub_category", "New Recruit");
  //                         break;
  //                       }
  //                       case "Infra": {
  //                         this.getMasterData("infra");
  //                         break;
  //                       }
  //                       // case 'Consummables' : {
  //                       //   this.getMasterData('stationary');
  //                       //   break;
  //                       // }
  //                     }
  //                   }
  //                 } else {
  //                   // approverTableData
  //                   this.pendingStationary = true;

  //                   if (
  //                     response.result[1] &&
  //                     response.result[1][1] &&
  //                     response.result[1][1].approvar_level_name ==
  //                       "COST ADMIN 2" &&
  //                     response.result[1][1].approval_status_name == "Pending"
  //                   ) {
  //                     this.displayItemVendor = true;
  //                     if (this.showProjectField) {
  //                       this.disableInfraProject = false;
  //                     }
  //                     this.pendingStationary = true;
  //                     this.stationaryApiData = [];
  //                     this.stationaryTableData = [];
  //                     switch (response.result[2][0].category_name) {
  //                       case "Device": {
  //                         this.getMasterData("sub_category", catId);
  //                         break;
  //                       }
  //                       case "License": {
  //                         this.getMasterData("sub_category", catId);
  //                         break;
  //                       }
  //                       case "New Recruit": {
  //                         this.getMasterData("sub_category", "New Recruit");
  //                         break;
  //                       }
  //                       case "Infra": {
  //                         this.getMasterData("infra");
  //                         break;
  //                       }
  //                       // case 'Consummables' : {
  //                       //   this.getMasterData('stationary');
  //                       //   break;
  //                       // }
  //                     }
  //                   }

  //                   if (response.result[0].length) {
  //                     this.stationaryApproved = true;

  //                     if (
  //                       response.result[1] &&
  //                       response.result[1][1] &&
  //                       response.result[1][1].approvar_level_name ==
  //                         "COST ADMIN 2" &&
  //                       response.result[1][1].approval_status_name == "Pending"
  //                     ) {
  //                       this.costAdmin2Approval = true;
  //                       // this.stationaryApproved=false;
  //                       if (this.displayItemVendor) {
  //                         // this.stationaryTableHeader=["S.No.","Name","Value","Unit","Cost per unit","Total Cost","Remarks","Vendor"];

  //                         if (
  //                           this.userRole == "CFO" ||
  //                           this.userRole == "GCFO"
  //                         ) {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Value",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Vendor",
  //                             "Mark Item For Price Review",
  //                           ];
  //                         } else if (
  //                           this.userRole == "IT HEAD 1" ||
  //                           this.userRole == "IT HEAD 2"
  //                         ) {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Value",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Vendor",
  //                             "Mark for Replacement",
  //                           ];
  //                         } else {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Value",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Vendor",
  //                           ];
  //                         }
  //                       } else {
  //                         // this.stationaryTableHeader=["S.No.","Name","Value","Unit","Cost per unit","Total Cost","Remarks"];

  //                         if (
  //                           this.userRole == "CFO" ||
  //                           this.userRole == "GCFO"
  //                         ) {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Value",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Mark Item For Price Review",
  //                           ];
  //                         } else if (
  //                           this.userRole == "IT HEAD 1" ||
  //                           this.userRole == "IT HEAD 2"
  //                         ) {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Value",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Mark for Replacement",
  //                           ];
  //                         } else {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Value",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Delivery 1",
  //                           ];
  //                         }
  //                       }
  //                       this.isMarked = [];
                     
  //                       _.each(response.result[0], (item) => {
  //                         this.alreadySelectedItems.push(
  //                           item.subcategory_id.toString()
  //                         );

  //                         let obj3 = {};
  //                         // console.log("optionSel iss",obj);
  //                         obj3["1S.No."] = this.stationaryTableData.length + 1;
  //                         // obj3["2Name"]=item.subcategory_name;
  //                         if (item.configuration)
  //                           obj3["2Name"] = item.subcategory_name;
  //                         else obj3["22Name"] = item.subcategory_name;
  //                         obj3["ShowPo1"] = item.po_required;

  //                         // obj3["33Configuration"]=item.configuration;
  //                         obj3["3Value"] = item.value;
  //                         obj3["84Remarks"] = item.remark;
  //                         obj3["5Unit"] = item.unit;
  //                         obj3["6Cost Per Unit"] = item.value;
  //                         obj3["7Total Cost"] = item.price ? item.price : 0;
  //                         // console.log("price iss iss3",obj.price);

  //                         if (this.displayItemVendor) {
  //                           let option = [];
  //                           if (this.isInfraSubCatVendor) {
  //                             option = _.filter(
  //                               this.vendorInfraOrgOptions,
  //                               (item2) => {
  //                                 return item2.id == item.subcategory_id;
  //                               }
  //                             );
  //                           } else {
  //                             option = _.filter(
  //                               this.vendorOrgOptions,
  //                               (item2) => {
  //                                 return item2.id == item.subcategory_id;
  //                               }
  //                             );
  //                           }
  //                           let vendorarr = [];
  //                           if (option && option.length) {
  //                             if (option[0].vendor1) {
  //                               let vendorobj = {};
  //                               vendorobj["id"] = item.id;
  //                               vendorobj["label"] = option[0].vendor1name;
  //                               vendorobj["value"] =
  //                                 option[0].vendor1 &&
  //                                 option[0].vendor1.toString();
  //                               vendorarr.push(vendorobj);
  //                             }
  //                             if (option[0].vendor2) {
  //                               let vendorobj = {};
  //                               vendorobj["id"] = item.id;
  //                               vendorobj["label"] = option[0].vendor2name;
  //                               vendorobj["value"] =
  //                                 option[0].vendor2 &&
  //                                 option[0].vendor2.toString();
  //                               vendorarr.push(vendorobj);
  //                             }
  //                             if (option[0].vendor3) {
  //                               let vendorobj = {};
  //                               vendorobj["id"] = item.id;
  //                               vendorobj["label"] = option[0].vendor3name;
  //                               vendorobj["value"] =
  //                                 option[0].vendor3 &&
  //                                 option[0].vendor3.toString();
  //                               vendorarr.push(vendorobj);
  //                             }

  //                             this.vendorOptions.push(vendorarr);

  //                             if (
  //                               this.vendorOptions &&
  //                               this.vendorOptions.length
  //                             ) {
  //                               _.each(this.vendorOptions, (itemVen) => {
  //                                 if (itemVen && itemVen.length) {
  //                                   _.each(itemVen, (itemdata) => {
  //                                     if (
  //                                       this.vendorHeaderList &&
  //                                       this.vendorHeaderList.length
  //                                     ) {
  //                                       let itemobj = _.findWhere(
  //                                         this.vendorHeaderList,
  //                                         { value: itemdata.value }
  //                                       );
  //                                       if (_.isEmpty(itemobj)) {
  //                                         this.vendorHeaderList.push(itemdata);
  //                                       }
  //                                     } else {
  //                                       this.vendorHeaderList.push(itemdata);
  //                                     }
  //                                   });
  //                                 }
  //                               });
  //                             }
  //                           } else {
  //                             this.vendorOptions.push(vendorarr);
  //                           }

  //                           obj3["8Vendor"] =
  //                             item.vendor && item.vendor.toString();
  //                         }

  //                         // if(this.displayItemVendor)
  //                         // obj3["8Vendor"]="1";

  //                         obj3["id"] = item.id || null;
  //                         if (this.userRole == "CFO" || this.userRole == "GCFO")
  //                           obj3["expensive"] = obj3["expensive"]
  //                             ? true
  //                             : false;
  //                         if (
  //                           this.userRole == "IT HEAD 1" ||
  //                           this.userRole == "IT HEAD 2"
  //                         ) {
  //                           obj3["replacement"] = obj3["replacement"]
  //                             ? true
  //                             : false;
  //                           this.isMarked.push(!obj3["replacement"]);
  //                         }
  //                         this.stationaryTableData.push(obj3);
  //                         this.stationaryTotalValue =
  //                           this.stationaryTableData.reduce(
  //                             (s, f) =>
  //                               parseFloat(s) + parseFloat(f["7Total Cost"]),
  //                             0
  //                           );

  //                         let obj2 = {
  //                           id: item.id,
  //                           subcategory: item.subcategory_id.toString(),
  //                           value: item.value,
  //                           unit: item.unit,
  //                           remarks: item.remark,
  //                           configuration: item.configuration,
  //                           vendor: item.vendor,
  //                           po_required: item.po_required,
  //                           asset_tracking_required : item.asset_tracking_required
  //                         };
                        
  //                         this.stationaryApiData.push(obj2);
  //                       });
  //                       //   console.log("already iss",this.alreadySelectedItems);
  //                       //   this.optionsAvailable.subscribe(val => {
  //                       //     console.log("vall iss",val);

  //                       //     if (val) {
  //                       //       this.onItemSelection(this.alreadySelectedItems);
  //                       //     }
  //                       // });
  //                     } else {
  //                       if (this.isUpdateVendor) {
  //                         // this.stationaryTableHeader=["S.No.","Name","Unit","Cost per unit","Total Cost","Remarks","Vendor","Alternate Vendor"];

  //                         if (
  //                           this.userRole == "CFO" ||
  //                           this.userRole == "GCFO"
  //                         ) {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Vendor",
  //                             "Alternate Vendor",
  //                             "Mark Item For Price Review",
  //                           ];
  //                         } else if (
  //                           this.userRole == "IT HEAD 1" ||
  //                           this.userRole == "IT HEAD 2"
  //                         ) {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Alternate Vendor",
  //                             "Mark for Replacement",
  //                           ];
  //                         } else {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Vendor",
  //                             "Alternate Vendor",
  //                           ];
  //                         }
  //                       } else {
  //                         // this.stationaryTableHeader=["S.No.","Name","Unit","Cost per unit","Total Cost","Remarks","Vendor"];

  //                         if (
  //                           this.userRole == "CFO" ||
  //                           this.userRole == "GCFO"
  //                         ) {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Vendor",
  //                             "Mark Item For Price Review",
  //                           ];
  //                         } else if (
  //                           this.userRole == "IT HEAD 1" ||
  //                           this.userRole == "IT HEAD 2"
  //                         ) {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Vendor",
  //                             "Mark for Replacement",
  //                           ];
  //                         } else {
  //                           this.stationaryTableHeader = [
  //                             "S.No.",
  //                             "Name",
  //                             "Unit",
  //                             "Cost per unit",
  //                             "Total Cost",
  //                             "Remarks",
  //                             "Vendor",
  //                             "Alternate Vendor",
  //                             "Issued From Stock",
  //                             "Remarks",
  //                             "Actual Cost"
  //                           ];
  //                         }
  //                       }
  //                       // this.isMarked = [];
  //                       _.each(response.result[0], (item, index) => {
  //                         let obj = {};
  //                         obj["1S.No."] = index + 1;
  //                         // obj["2Name"]=item.subcategory_name;
  //                         if (item.configuration)
  //                           obj["2Name"] = item.subcategory_name;
  //                         else obj["22Name"] = item.subcategory_name;
  //                         // obj["3Value"]=item.value;
  //                         obj["ShowPo1"] = item.po_required;
  //                         obj["subcategory_id"] = item.subcategory_id;
  //                         obj["header_id"] = item.header_id;
  //                         obj["84Remarks"] = item.remark;
  //                         obj["5Unit"] = item.unit;
  //                         obj["6Cost Per Unit"] = item.value;
  //                         obj["7Total Cost"] = item.price ? item.price : 0;

  //                         let option = [];
  //                         if (this.isInfraSubCatVendor) {
  //                           option = _.filter(
  //                             this.vendorInfraOrgOptions,
  //                             (item2) => {
  //                               return item2.id == item.subcategory_id;
  //                             }
  //                           );
  //                         } else {
  //                           option = _.filter(
  //                             this.vendorOrgOptions,
  //                             (item2) => {
  //                               return item2.id == item.subcategory_id;
  //                             }
  //                           );
  //                         }
  //                         let vendorarr = [];
  //                         if (option && option.length) {
  //                           if (option[0].vendor1) {
  //                             let vendorobj = {};
  //                             vendorobj["id"] = item.id;
  //                             vendorobj["label"] = option[0].vendor1name;
  //                             vendorobj["value"] =
  //                               option[0].vendor1 &&
  //                               option[0].vendor1.toString();
  //                             vendorarr.push(vendorobj);
  //                           }
  //                           if (option[0].vendor2) {
  //                             let vendorobj = {};
  //                             vendorobj["id"] = item.id;
  //                             vendorobj["label"] = option[0].vendor2name;
  //                             vendorobj["value"] =
  //                               option[0].vendor2 &&
  //                               option[0].vendor2.toString();
  //                             vendorarr.push(vendorobj);
  //                           }
  //                           if (option[0].vendor3) {
  //                             let vendorobj = {};
  //                             vendorobj["id"] = item.id;
  //                             vendorobj["label"] = option[0].vendor3name;
  //                             vendorobj["value"] =
  //                               option[0].vendor3 &&
  //                               option[0].vendor3.toString();
  //                             vendorarr.push(vendorobj);
  //                           }

  //                           this.vendorOptions.push(vendorarr);
  //                           // this.isMarked = [];

  //                           if (
  //                             this.vendorOptions &&
  //                             this.vendorOptions.length
  //                           ) {
  //                             _.each(this.vendorOptions, (itemVen) => {
  //                               if (itemVen && itemVen.length) {
  //                                 _.each(itemVen, (itemdata) => {
  //                                   if (
  //                                     this.vendorHeaderList &&
  //                                     this.vendorHeaderList.length
  //                                   ) {
  //                                     let itemobj = _.findWhere(
  //                                       this.vendorHeaderList,
  //                                       { value: itemdata.value }
  //                                     );
  //                                     if (_.isEmpty(itemobj)) {
  //                                       this.vendorHeaderList.push(itemdata);
  //                                     }
  //                                   } else {
  //                                     this.vendorHeaderList.push(itemdata);
  //                                   }
  //                                 });
  //                               }
  //                             });
  //                           }
  //                         } else {
  //                           this.vendorOptions.push(vendorarr);
  //                         }
                       
  //                         if (this.userRole == "IT HEAD 1" || this.userRole == "IT HEAD 2") {
  //                         obj["9Vendor"] =
  //                           item.vendor && item.vendor.toString();
  //                         } else {
  //                           obj["9Vendor"] =
  //                           item.vendor_name && item.vendor_name.toString();
  //                         }
  //                         if (this.isUpdateVendor) {
  //                           let option = [];
  //                           if (this.isInfraSubCatVendor) {
  //                             option = _.filter(
  //                               this.vendorInfraOrgOptions,
  //                               (item2) => {
  //                                 return item2.id == item.subcategory_id;
  //                               }
  //                             );
  //                           } else {
  //                             option = _.filter(
  //                               this.vendorOrgOptions,
  //                               (item2) => {
  //                                 return item2.id == item.subcategory_id;
  //                               }
  //                             );
  //                           }
  //                           let vendorarr = [];
  //                           if (option && option.length) {
  //                             if (option[0].vendor1) {
  //                               let vendorobj = {};
  //                               vendorobj["id"] = item.id;
  //                               vendorobj["label"] = option[0].vendor1name;
  //                               vendorobj["value"] =
  //                                 option[0].vendor1 &&
  //                                 option[0].vendor1.toString();
  //                               vendorarr.push(vendorobj);
  //                             }
  //                             if (option[0].vendor2) {
  //                               let vendorobj = {};
  //                               vendorobj["id"] = item.id;
  //                               vendorobj["label"] = option[0].vendor2name;
  //                               vendorobj["value"] =
  //                                 option[0].vendor2 &&
  //                                 option[0].vendor2.toString();
  //                               vendorarr.push(vendorobj);
  //                             }
  //                             if (option[0].vendor3) {
  //                               let vendorobj = {};
  //                               vendorobj["id"] = item.id;
  //                               vendorobj["label"] = option[0].vendor3name;
  //                               vendorobj["value"] =
  //                                 option[0].vendor3 &&
  //                                 option[0].vendor3.toString();
  //                               vendorarr.push(vendorobj);
  //                             }

  //                             this.vendorOptions.push(vendorarr);
  //                             // this.isMarked = [];

  //                             if (
  //                               this.vendorOptions &&
  //                               this.vendorOptions.length
  //                             ) {
  //                               _.each(this.vendorOptions, (itemVen) => {
  //                                 if (itemVen && itemVen.length) {
  //                                   _.each(itemVen, (itemdata) => {
  //                                     if (
  //                                       this.vendorHeaderList &&
  //                                       this.vendorHeaderList.length
  //                                     ) {
  //                                       let itemobj = _.findWhere(
  //                                         this.vendorHeaderList,
  //                                         { value: itemdata.value }
  //                                       );
  //                                       if (_.isEmpty(itemobj)) {
  //                                         this.vendorHeaderList.push(itemdata);
  //                                       }
  //                                     } else {
  //                                       this.vendorHeaderList.push(itemdata);
  //                                     }
  //                                   });
  //                                 }
  //                               });
  //                             }
  //                           } else {
  //                             this.vendorOptions.push(vendorarr);
  //                           }

  //                           obj["9WVendor"] =
  //                             item.vendor && item.vendor.toString();
  //                         }
  //                         obj["id"] = item.id || null;

  //                         if (this.userRole == "CFO" || this.userRole == "GCFO")
  //                           obj["expensive"] = obj["expensive"] ? true : false;

  //                         if (
  //                           this.userRole == "IT HEAD 1" ||
  //                           this.userRole == "IT HEAD 2"
  //                         ) {
  //                           obj["replacement"] = obj["replacement"]
  //                             ? true
  //                             : false;
  //                           this.isMarked.push(!obj["replacement"]);
  //                         }
  //                         this.stationaryTableData.push(obj);

  //                         let obj2 = {
  //                           configuration: item.configuration,
  //                           id: item.id,
  //                           vendor: item.vendor,
  //                         };

  //                         this.stationaryApiData.push(obj2);
  //                       });

  //                       this.stationaryTotalValue =
  //                         this.stationaryTableData.reduce(
  //                           (s, f) =>
  //                             parseFloat(s) + parseFloat(f["7Total Cost"]),
  //                           0
  //                         );
  //                     }
  //                   }

  //                   if (response.result[1].length) {
  //                     this.stationaryApprovedAttachments = [];
  //                     this.attachmentFilesStationary = [];

  //                     let filepaths = "";
  //                     if (
  //                       response.result[1] &&
  //                       response.result[1][0] &&
  //                       response.result[1][0].filepath
  //                     ) {
  //                       filepaths = response.result[1][0].filepath;
  //                     }
  //                     if (
  //                       response.result[1] &&
  //                       response.result[1][1] &&
  //                       response.result[1][1].filepath
  //                     ) {
  //                       if (filepaths)
  //                         filepaths =
  //                           filepaths + "," + response.result[1][1].filepath;
  //                       else filepaths = response.result[1][1].filepath;
  //                     }

  //                     let attachments = filepaths && filepaths.split(",");

  //                     if (attachments && attachments.length) {
  //                       this.stationaryApprovedAttachments = _.map(
  //                         attachments,
  //                         (image) => {
  //                           let type = image
  //                             .split(".")
  //                             [image.split(".").length - 1].toLowerCase();
  //                           return this.sanitizer.bypassSecurityTrustResourceUrl(
  //                             type != "doc" && type != "docx"
  //                               ? environment.apiUrl + image
  //                               : "https://view.officeapps.live.com/op/embed.aspx?src=" +
  //                                   environment.apiUrl +
  //                                   image
  //                           );
  //                         }
  //                       );

  //                       _.each(attachments, (image) => {
  //                         let obj = {};
  //                         let type = image
  //                           .split(".")
  //                           [image.split(".").length - 1].toLowerCase();
  //                         obj["type"] = type;
  //                         obj["name"] = image;
  //                         obj["blob"] =
  //                           this.sanitizer.bypassSecurityTrustResourceUrl(
  //                             type != "doc" && type != "docx"
  //                               ? environment.apiUrl + image
  //                               : "https://view.officeapps.live.com/op/embed.aspx?src=" +
  //                                   environment.apiUrl +
  //                                   image
  //                           );
  //                         this.attachmentFilesStationary.push(obj);
  //                       });
  //                     }
  //                   }
  //                 }
  //               }

  //               this.isInfraSelected = true;
  //               this.tableHeader = [];
  //               this.tableData = [];
  //               this.apiData = [];

  //               // this.ngxService.stop();
  //             }

  //             this.approversDataArray = response.result[1];
  //           }
  //           // resolve();
  //         },
  //         (error: any) => {
  //           reject();
  //         }
  //       );
  //   });
  // }
  getApproveforRaisedDataById() {
    this.approverTableData = [];
    this.raisedByUserData = [];
    this.raisedByRecruitData = [];
    this.raisedByLicenseData = [];
    this.tableData = [];
    this.apiData = [];
    this.displayItemVendor = false;
    return new Promise((resolve, reject) => {
      this.isCurrentcostAdmin = false;
      this.globalService
        .putRequest("procurement/getRaiseDataId", { id: this.id })
        .subscribe(
          (response: any) => {
           
            if (response && response.sc == 1) {
           

              if (response.result[2] && response.result[2].length) {
                if (this.viewType == 1) {
                  this.raisedByUserHeader = [
                    "Order ID",
                    "Requested by",
                    "Company",
                    "Requested on",
                    "Delivery location",
                  ];
                  this.raisedByLicense = [
                    "Project",
                   
                   ]
                }
                else if (response.result[2][0].category_name === "New Recruit") {
                  this.raisedByUserHeader = [
                    "Order ID",
                    "Requested by",
                    "Company",
                    "Requested on",
                    "Delivery location",
                    "Category"
                  ];

                  this.raisedByRecruit = [
                    "New Joiner Name",
                    "Company",
                    "Designation/Department",
                    "Joining Date",
                    "Users Project",
                    "Users WBS"
                    ]
                
                }
                else 
                  this.raisedByUserHeader = [
                    "Order ID",
                    "Requested by",
                    "Company",
                    "Requested on",
                    "Delivery location",
                    "Category",
                  ];

                this.raisedByUserData.push(response.result[2][0].orderid);
                this.raisedByUserData.push(
                  response.result[2][0].raised_by_name
                );
                this.raisedByUserData.push(response.result[2][0].company_name);
                this.layout.userNameVal.next(response.result[2][0].raised_by_);
                let raiseDate =
                  response.result[2][0].raise_time &&
                  moment(response.result[2][0].raise_time).format(
                    "YYYY-MM-DD HH:mm"
                  );
                this.raisedByUserData.push(raiseDate);
                this.raisedByUserData.push(response.result[2][0].location_name);
                if ( response.result[2][0].category_name === "New Recruit" ) {
                 this.raisedByRecruitData.push(response.result[2][0].new_joiners_name);
                 this.raisedByRecruitData.push(response.result[2][0].new_joiner_company_name);
                 this.raisedByRecruitData.push(response.result[2][0].recruit_department);
                 this.raisedByRecruitData.push(response.result[2][0].joining_date);
                
                
                }
                if ( response.result[2][0].category_name === "License" ) {
                  
                  this.raisedByLicenseData.push(response.result[2][0].license_project);
                  
                 }
               
                if (this.viewType != 1)
                  this.raisedByUserData.push(
                    response.result[2][0].category_name
                  );
              }

              if (response.result[1] && response.result[1].length) {
                let roleDataFilter = response.result[1].filter((item) => {
                  return (
                    item.approver_id == this.useridNew &&
                    item.approval_status_name == "Pending"
                  );
                });

                this.userRole = roleDataFilter[0]?.approvar_level_name;
              
                let costAdminId = 0;
                // this.isMarked = [];
                _.each(response.result[1], (item, index) => {
                  let obj = {};
                  obj["name"] = item.approver_name;
                  obj["date"] =
                    item.approvalDate &&
                    moment(item.approvalDate).format("YYYY-MM-DD  HH:mm");
                  obj["level"] = item.approvar_level_name;
                  obj["remark"] = item.remark;
                  obj["status"] = item.approval_status_name;

                  if (
                    item.approvar_level_name == "COST ADMIN 1" &&
                    item.approver_id == this.authInfo.userInfo.value.id &&
                    item.iscurrent
                  ) {
                    this.isCurrentcostAdmin = true;
                    this.displayItemVendor = true;
                  }

                  if (
                    item.approvar_level_name == "COST ADMIN 2" &&
                    item.approver_id == this.authInfo.userInfo.value.id &&
                    item.iscurrent
                  ) {
                    this.displayItemVendor = true;
                  }

                  if (
                    item.approvar_level_name == "IT HEAD 1" &&
                    item.approver_id == this.authInfo.userInfo.value.id &&
                    item.iscurrent
                  ) {
                    this.isApproverItHead = true;
                    this.isApproverIt1Head = true;
                    this.finance_levelstd =
                      response.result[2] &&
                      response.result[2][0] &&
                      response.result[2][0].finance_levelstd;
                  }

                  if (
                    item.approvar_level_name == "IT HEAD 2" &&
                    item.approver_id == this.authInfo.userInfo.value.id &&
                    item.iscurrent
                  ) {
                    this.isApproverItHead = true;
                    this.finance_levelstd =
                      response.result[2] &&
                      response.result[2][0] &&
                      response.result[2][0].finance_levelstd;
                  }

                  if (
                    item.approvar_level_name == "COST ADMIN 1" &&
                    item.approver_id == this.authInfo.userInfo.value.id &&
                    !item.iscurrent
                  )
                    costAdminId = item.approver_id;

                  if (
                    item.approvar_level_name == "IT HEAD 3" &&
                    item.approver_id == this.authInfo.userInfo.value.id &&
                    item.approver_id == costAdminId &&
                    item.iscurrent &&
                    this.viewType == 1
                  ) {
                    // this.getDropdownData('vendor');
                    this.isItHead = true;
                    this.costAdminGLCode =
                      response.result[2] &&
                      response.result[2][0] &&
                      response.result[2][0].gl_code;
                    // this.costAdminVendorCode=response.result[2] && response.result[2][0] && response.result[2][0].vendor_id && response.result[2][0].vendor_id.toString();
                    this.project =
                      response.result[2] &&
                      response.result[2][0] &&
                      response.result[2][0].project;
                  }

                  if (item.iscurrent) {
                    this.currentArrow = index;
                    if (index > 1)
                      this.currentArrowStatus = `${item.approval_status_name} by ${item.approvar_level_name}`;
                  }
                  if (this.userRole == "CFO" || this.userRole == "GCFO")
                    obj["expensive"] = obj["expensive"] ? true : false;
                  if (
                    this.userRole == "IT HEAD 1" ||
                    this.userRole == "IT HEAD 2"
                  ) {
                    obj["replacement"] = obj["replacement"] ? true : false;
                    this.isMarked.push(!obj["replacement"]);
                  }

                  this.approverTableData.push(obj);
                });
              }

              // if(this.isCurrentcostAdmin)
              //   this.getDropdownData('vendor')

              // if(response && response.result && response.result[2] && response.result[2][0] &&response.result[2][0].category_name && response.result[2][0].category_name == 'New Recruit'){
              //   this.showEmployeesField = true;
              //   this.employeeNames = response.result[2][0].description;
              // }

              if (this.isApproverItHead) {
                this.userDefaultCompanyId =
                  response.result[2] &&
                  response.result[2][0] &&
                  response.result[2][0].company &&
                  response.result[2][0].company.toString();
                // this.finance_levelstd = response.result[2] && response.result[2][0] && response.result[2][0].finance_levelstd
              }
              if (this.isApproverIt1Head) {
                this.finance_levelstd =
                  response.result[2] &&
                  response.result[2][0] &&
                  response.result[2][0].finance_levelstd;
              }

              this.apiData = response.result[0];
              // After this line: this.apiData = response.result[0];
// Add this code:

// Check if actual_cost exists in the response and assign it
if (response.result[0] && response.result[0].length > 0) {
  // For standard form - check if any item has actual_cost
  const itemWithActualCost = response.result[0].find(item => item.actual_cost !== undefined && item.actual_cost !== null);
  if (itemWithActualCost) {
    this.actualCost = itemWithActualCost.actual_cost;
  }
} else if (response.result[0] && response.result[0].actual_cost !== undefined) {
  // For single item response
  this.actualCost = response.result[0].actual_cost;
}
              this.reasonOfRequest =
                response.result[2] &&
                response.result[2][0] &&
                response.result[2][0].remark;
              this.category_name =
                response.result[2] &&
                response.result[2][0] &&
                response.result[2][0].category_name;
              this.level =
                response.result[2] &&
                response.result[2][0] &&
                response.result[2][0].level;
              this.finance_level =
                response.result[2] &&
                response.result[2][0] &&
                response.result[2][0].finance_level;

              this.project =
                response.result[2] &&
                response.result[2][0] &&
                response.result[2][0].project;

              if (
                response.result[2] &&
                response.result[2][0] &&
                response.result[2][0].filepath
              ) {
                this.candidateAttachments = [];
                this.attachmentFiles = [];

                let attachments =
                  response.result[2] &&
                  response.result[2][0].filepath &&
                  response.result[2][0].filepath.split(",");

                if (attachments && attachments.length) {
                  this.candidateAttachments = _.map(attachments, (image) => {
                    let type = image
                      .split(".")
                      [image.split(".").length - 1].toLowerCase();
                    return this.sanitizer.bypassSecurityTrustResourceUrl(
                      type != "doc" && type != "docx"
                        ? environment.apiUrl + image
                        : "https://view.officeapps.live.com/op/embed.aspx?src=" +
                            environment.apiUrl +
                            image
                    );
                  });

                  _.each(attachments, (image) => {
                    let obj = {};
                    let type = image
                      .split(".")
                      [image.split(".").length - 1].toLowerCase();
                    obj["type"] = type;
                    obj["name"] = image;
                    obj["blob"] = this.sanitizer.bypassSecurityTrustResourceUrl(
                      type != "doc" && type != "docx"
                        ? environment.apiUrl + image
                        : "https://view.officeapps.live.com/op/embed.aspx?src=" +
                            environment.apiUrl +
                            image
                    );
                    this.attachmentFiles.push(obj);
                  });
                }
              }

              this.arrowData = [];
              let initObj = { levelname: "Raised", approver: "" };
              this.arrowData.push(initObj);

              _.each(response.result[1], (item) => {
                let obj = {};
                obj["level"] = item.approvar_level_id;
                obj["levelname"] = item.approvar_level_name;
                let str1 = item.approver_name;
                let str2 = item.approval_status_name
                  ? item.approval_status_name
                  : "Pending";
                obj["approver"] = str1.concat("(", str2, ")");
                this.arrowData.push(obj);

                if (
                  item.approver_id == this.authInfo.userInfo.value.id &&
                  this.reviewCompleted &&
                  !this.isUserApproval
                ) {
                  if (this.viewType == 1)
                    this.standardReason = item.remark
                      ? item.remark
                      : this.standardReason;
                  else
                    this.stationaryReasonOfRequest = item.remark
                      ? item.remark
                      : this.stationaryReasonOfRequest;
                }
              });

              if (
                response.result[2] &&
                response.result[2][0] &&
                response.result[2][0].vendor_id
              ) {
                this.VendorHeaderCode =
                  response.result[2][0].vendor_id &&
                  response.result[2][0].vendor_id.toString();
              }

           

              this.approver = this.arrowData[0].approver;

              if (this.viewType == 1) {
                this.standardForm = true;
                if (
                  response.result[1] &&
                  response.result[1][1] &&
                  response.result[1][1].approvar_level_name == "IT HEAD 1" &&
                  response.result[1][1].approval_status_name == "Pending"
                ) {
                  this.disablesFinanceLevel = true;
                  // if(response.result[2][0].category_name=='New Recruit')
                  // this.financeLevelNonMandatory=true;
                } else {
                  this.disablesFinanceLevel = false;
                }
                this.showTotalCostRow = true;

                //this.tableHeader=["S.No.","Category","Sub Category","Value","Unit","Total Cost","Vendor"];
                if (this.isUpdateVendor) {
                  if (this.userRole == "CFO" || this.userRole == "GCFO") {
                    this.tableHeader = [
                      "S.No.",
                      "Category",
                      "Sub Category",
                      "Value",
                      "Unit",
                      "Total Cost",
                      "Vendor",
                      "Alternate Vendor",
                      "Mark Item For Price Review",
                    ];
                  } else if (
                    this.userRole == "IT HEAD 1" ||
                    this.userRole == "IT HEAD 2"
                  ) {
                    this.tableHeader = [
                      "S.No.",
                      "Category",
                      "Sub Category",
                      "Value",
                      "Unit",
                      "Total Cost",
                      "Vendor",
                      "Alternate Vendor",
                      "Mark for Replacement",
                    ];
                  } else {
                    this.tableHeader = [
                      "S.No.",
                      "Category",
                      "Sub Category",
                      "Value",
                      "Unit",
                      "Total Cost",
                      "Vendor",
                      "Alternate Vendor",
                      "Issued From Stock",
                      "Remarks",
                      "Actual Cost",
                    ];
                  }
                } else {
                  if (this.userRole == "CFO" || this.userRole == "GCFO") {
                    this.tableHeader = [
                      "S.No.",
                      "Category",
                      "Sub Category",
                      "Value",
                      "Unit",
                      "Total Cost",
                      "Vendor",
                      "Mark Item For Price Review",
                    ];
                  } else if (
                    this.userRole == "IT HEAD 1" ||
                    this.userRole == "IT HEAD 2"
                  ) {
                    this.tableHeader = [
                      "S.No.",
                      "Category",
                      "Sub Category",
                      "Value",
                      "Unit",
                      "Total Cost",
                      "Vendor",
                      "Mark for Replacement",
                    ];
                  } else {
                    this.tableHeader = [
                      "S.No.",
                      "Category",
                      "Sub Category",
                      "Value",
                      "Unit",
                      "Total Cost",
                      "Vendor",
                    ];
                  }
                }
                this.isMarked = [];
                _.each(this.apiData, (item) => {
                  let obj = {};
                  obj["1S.No."] = this.tableData.length + 1;
                  obj["2Category"] = item.category_name;
                  // obj["3Sub Category"]=item.subcategory_name;
                  if (item.configuration)
                    obj["3Sub Category"] = item.subcategory_name;
                  else obj["33Sub Category"] = item.subcategory_name;
                  // obj["4Location"]=item.location_name;
                  obj["Poshow"] = item.po_required;
                  obj["5Value"] = item.value;
                  obj["6Unit"] = item.unit;
                
                  obj["7Total Cost"] = item.price ? item.price : 0;
                  if (this.displayItemVendor) {
                    let option = _.filter(this.vendorOrgOptions, (item2) => {
                      return item2.id == item.subcategory_id;
                    });
                    let vendorarr = [];
                    if (option && option.length) {
                      if (option[0].vendor1) {
                        let vendorobj = {};
                        vendorobj["id"] = item.id;
                        vendorobj["label"] = option[0].vendor1name;
                        vendorobj["value"] =
                          option[0].vendor1 && option[0].vendor1.toString();
                        vendorarr.push(vendorobj);
                      }
                      if (option[0].vendor2) {
                        let vendorobj = {};
                        vendorobj["id"] = item.id;
                        vendorobj["label"] = option[0].vendor2name;
                        vendorobj["value"] =
                          option[0].vendor2 && option[0].vendor2.toString();
                        vendorarr.push(vendorobj);
                      }
                      if (option[0].vendor3) {
                        let vendorobj = {};
                        vendorobj["id"] = item.id;
                        vendorobj["label"] = option[0].vendor3name;
                        vendorobj["value"] =
                          option[0].vendor3 && option[0].vendor3.toString();
                        vendorarr.push(vendorobj);
                      }

                      this.vendorOptions.push(vendorarr);

                      if (this.vendorOptions && this.vendorOptions.length) {
                        _.each(this.vendorOptions, (itemVen) => {
                          if (itemVen && itemVen.length) {
                            _.each(itemVen, (itemdata) => {
                              if (
                                this.vendorHeaderList &&
                                this.vendorHeaderList.length
                              ) {
                                let itemobj = _.findWhere(
                                  this.vendorHeaderList,
                                  { value: itemdata.value }
                                );
                                if (_.isEmpty(itemobj)) {
                                  this.vendorHeaderList.push(itemdata);
                                }
                              } else {
                                this.vendorHeaderList.push(itemdata);
                              }
                            });
                          }
                        });
                      }
                    } else {
                      this.vendorOptions.push(vendorarr);
                    }

                    obj["8Vendor"] = item.vendor && item.vendor.toString();
                  } else {
                    if (
                      this.userRole == "IT HEAD 1" ||
                      this.userRole == "IT HEAD 2"
                    ) {
                      let option = _.filter(this.vendorOrgOptions, (item2) => {
                        return item2.id == item.subcategory_id;
                      });
                      let vendorarr = [];
                      if (option && option.length) {
                        if (option[0].vendor1) {
                          let vendorobj = {};
                          vendorobj["id"] = item.id;
                          vendorobj["label"] = option[0].vendor1name;
                          vendorobj["value"] =
                            option[0].vendor1 && option[0].vendor1.toString();
                          vendorarr.push(vendorobj);
                        }
                        if (option[0].vendor2) {
                          let vendorobj = {};
                          vendorobj["id"] = item.id;
                          vendorobj["label"] = option[0].vendor2name;
                          vendorobj["value"] =
                            option[0].vendor2 && option[0].vendor2.toString();
                          vendorarr.push(vendorobj);
                        }
                        if (option[0].vendor3) {
                          let vendorobj = {};
                          vendorobj["id"] = item.id;
                          vendorobj["label"] = option[0].vendor3name;
                          vendorobj["value"] =
                            option[0].vendor3 && option[0].vendor3.toString();
                          vendorarr.push(vendorobj);
                        }

                        this.vendorOptions.push(vendorarr);

                        if (this.vendorOptions && this.vendorOptions.length) {
                          _.each(this.vendorOptions, (itemVen) => {
                            if (itemVen && itemVen.length) {
                              _.each(itemVen, (itemdata) => {
                                if (
                                  this.vendorHeaderList &&
                                  this.vendorHeaderList.length
                                ) {
                                  let itemobj = _.findWhere(
                                    this.vendorHeaderList,
                                    { value: itemdata.value }
                                  );
                                  if (_.isEmpty(itemobj)) {
                                    this.vendorHeaderList.push(itemdata);
                                  }
                                } else {
                                  this.vendorHeaderList.push(itemdata);
                                }
                              });
                            }
                          });
                        }
                      } else {
                        this.vendorOptions.push(vendorarr);
                      }

                      obj["9Vendor"] = item.vendor.toString();
                    }
                     else {
                      obj["9Vendor"] = item.vendor_name;
                    }
                  }

                  if (this.isUpdateVendor) {
                    let option = _.filter(this.vendorOrgOptions, (item2) => {
                      return item2.id == item.subcategory_id;
                    });
                    let vendorarr = [];
                    if (option && option.length) {
                      if (option[0].vendor1) {
                        let vendorobj = {};
                        vendorobj["id"] = item.id;
                        vendorobj["label"] = option[0].vendor1name;
                        vendorobj["value"] =
                          option[0].vendor1 && option[0].vendor1.toString();
                        vendorarr.push(vendorobj);
                      }
                      if (option[0].vendor2) {
                        let vendorobj = {};
                        vendorobj["id"] = item.id;
                        vendorobj["label"] = option[0].vendor2name;
                        vendorobj["value"] =
                          option[0].vendor2 && option[0].vendor2.toString();
                        vendorarr.push(vendorobj);
                      }
                      if (option[0].vendor3) {
                        let vendorobj = {};
                        vendorobj["id"] = item.id;
                        vendorobj["label"] = option[0].vendor3name;
                        vendorobj["value"] =
                          option[0].vendor3 && option[0].vendor3.toString();
                        vendorarr.push(vendorobj);
                      }

                      this.vendorOptions.push(vendorarr);

                      if (this.vendorOptions && this.vendorOptions.length) {
                        _.each(this.vendorOptions, (itemVen) => {
                          if (itemVen && itemVen.length) {
                            _.each(itemVen, (itemdata) => {
                              if (
                                this.vendorHeaderList &&
                                this.vendorHeaderList.length
                              ) {
                                let itemobj = _.findWhere(
                                  this.vendorHeaderList,
                                  { value: itemdata.value }
                                );
                                if (_.isEmpty(itemobj)) {
                                  this.vendorHeaderList.push(itemdata);
                                }
                              } else {
                                this.vendorHeaderList.push(itemdata);
                              }
                            });
                          }
                        });
                      }
                    } else {
                      this.vendorOptions.push(vendorarr);
                    }

                    obj["9WVendor"] = item.vendor && item.vendor.toString();

                  this.issued_from_stock = item.issued_from_stock;
                  obj["9XIssuedFromStock"] = item.issued_from_stock;
                    // Line 1927 के बाद
// obj["9XIssuedFromStock"] = item.issued_from_stock;



                    obj["9YStockRemarks"] = item.stock_remarks;
                    obj["9ZActualCost"] = item.actual_cost ;
                    // Use number for dropdown
                  }

                  if (this.userRole == "CFO" || this.userRole == "GCFO")
                    obj["expensive"] = obj["expensive"] ? true : false;
                  if (
                    this.userRole == "IT HEAD 1" ||
                    this.userRole == "IT HEAD 2"
                  ) {
                    obj["replacement"] = obj["replacement"] ? true : false;
                    this.isMarked.push(!obj["replacement"]);
                  }
                  obj["id"] = item.id || null;

                  this.tableData.push(obj);
                
                  // let obj2={configuration:item.configuration};
                  // this.apiData.push(obj2);
                });
                this.raisedTableData = this.tableData;
                this.totalValue = this.tableData.reduce(
                  (s, f) => s + f["7Total Cost"],
                  0
                );
                // this.ngxService.stop();
                if (this.displayItemVendor) {
                  // if(this.vendorOptions && this.vendorOptions.length){
                  //   _.each(this.vendorOptions,item=>{
                  //     if(item && item.length){
                  //       _.each(item,itemdata=>{
                  //         if(this.vendorHeaderList && this.vendorHeaderList.length){
                  //           let itemobj=_.findWhere(this.vendorHeaderList,{value:itemdata.value});
                  //           if(_.isEmpty(itemobj)){
                  //             this.vendorHeaderList.push(itemdata);
                  //           }
                  //         }
                  //         else{
                  //           this.vendorHeaderList.push(itemdata);
                  //         }
                  //       });
                  //     }
                  //   });
                  // }
                }
              } else {
                this.nonStandardForm = true;
                let catId =
                  response.result[2] &&
                  response.result[2][0] &&
                  response.result[2][0].category_id;
                this.showTotalCostRow = false;
                this.description =
                  response.result[2] &&
                  response.result[2][0] &&
                  response.result[2][0].description;

                if (
                  response.result[2][0].category_name &&
                  response.result[2][0].category_name == "Infra"
                ) {
                  this.isInfraSubCatVendor = true;
                } else {
                  this.isInfraSubCatVendor = false;
                }

                if (
                  response.result[2][0].category_name == "New Recruit" ||
                  response.result[2][0].category_name == "Infra" ||
                  response.result[2][0].category_name == "Device" ||
                  response.result[2][0].category_name == "License" ||
                  response.result[2][0].category_name == "Consummables"
                ) {
                  // this.stationarySubCategory=true;
                  if (
                    response.result[1] &&
                    response.result[1][0] &&
                    response.result[1][0].approvar_level_name ==
                      "COST ADMIN 1" &&
                    response.result[1][0].approval_status_name == "Pending" &&
                    response.result[2][0].category_name != "Consummables"
                  ) {
                    this.showLevel = true;
                    this.showFinanceLevel = true;

                    // if(response.result[2][0].category_name=='New Recruit')
                    // this.financeLevelNonMandatory=true;
                  } else if (
                    response.result[1] &&
                    response.result[1][1] &&
                    response.result[1][1].approvar_level_name ==
                      "COST ADMIN 2" &&
                    response.result[1][1].approval_status_name == "Pending" &&
                    response.result[2][0].category_name != "Consummables"
                  ) {
                    this.showLevel = true;
                    this.showFinanceLevel = true;
                    this.pendingCostAdmin2 = true;

                    // if(response.result[2][0].category_name=='New Recruit')
                    // this.financeLevelNonMandatory=true;
                  } else {
                    this.disablesFinanceLevel = true;
                    this.showLevel = true;
                    this.showFinanceLevel = true;
                  }

                  // response.result[2][0].category_name=='Infra' ? this.showProjectField = true : null;

                  if (
                    response.result[2][0] &&
                    response.result[2][0].category_name == "Infra"
                  ) {
                    this.showProjectField = true;
                  }

                  if (response.result[1].length == 1) {
                    if (
                      response.result[1][0].approvar_level_name ==
                        "COST ADMIN 1" &&
                      response.result[1][0].approval_status_name == "Pending"
                    ) {
                      this.displayItemVendor = true;
                      if (this.showProjectField) {
                        this.disableInfraProject = false;
                      }
                      this.pendingStationary = true;
                      this.stationaryApiData = [];
                      this.stationaryTableData = [];
                      switch (response.result[2][0].category_name) {
                        case "Device": {
                          this.getMasterData("sub_category", catId);
                          break;
                        }
                        case "License": {
                          this.getMasterData("sub_category", catId);
                          break;
                        }
                        case "New Recruit": {
                          this.getMasterData("sub_category", "New Recruit");
                          break;
                        }
                        case "Infra": {
                          this.getMasterData("infra");
                          break;
                        }
                        // case 'Consummables' : {
                        //   this.getMasterData('stationary');
                        //   break;
                        // }
                      }
                    }
                  } else {
                    // approverTableData
                    this.pendingStationary = true;

                    if (
                      response.result[1] &&
                      response.result[1][1] &&
                      response.result[1][1].approvar_level_name ==
                        "COST ADMIN 2" &&
                      response.result[1][1].approval_status_name == "Pending"
                    ) {
                      this.displayItemVendor = true;
                      if (this.showProjectField) {
                        this.disableInfraProject = false;
                      }
                      this.pendingStationary = true;
                      this.stationaryApiData = [];
                      this.stationaryTableData = [];
                      switch (response.result[2][0].category_name) {
                        case "Device": {
                          this.getMasterData("sub_category", catId);
                          break;
                        }
                        case "License": {
                          this.getMasterData("sub_category", catId);
                          break;
                        }
                        case "New Recruit": {
                          this.getMasterData("sub_category", "New Recruit");
                          break;
                        }
                        case "Infra": {
                          this.getMasterData("infra");
                          break;
                        }
                        // case 'Consummables' : {
                        //   this.getMasterData('stationary');
                        //   break;
                        // }
                      }
                    }

                    if (response.result[0].length) {
                      this.stationaryApproved = true;

                      if (
                        response.result[1] &&
                        response.result[1][1] &&
                        response.result[1][1].approvar_level_name ==
                          "COST ADMIN 2" &&
                        response.result[1][1].approval_status_name == "Pending"
                      ) {
                        this.costAdmin2Approval = true;
                        // this.stationaryApproved=false;
                        if (this.displayItemVendor) {
                          // this.stationaryTableHeader=["S.No.","Name","Value","Unit","Cost per unit","Total Cost","Remarks","Vendor"];

                          if (
                            this.userRole == "CFO" ||
                            this.userRole == "GCFO"
                          ) {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Value",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Vendor",
                              "Mark Item For Price Review",
                            ];
                          } else if (
                            this.userRole == "IT HEAD 1" ||
                            this.userRole == "IT HEAD 2"
                          ) {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Value",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Vendor",
                              "Mark for Replacement",
                            ];
                          } else {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Value",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Vendor",
                            ];
                          }
                        } else {
                          // this.stationaryTableHeader=["S.No.","Name","Value","Unit","Cost per unit","Total Cost","Remarks"];

                          if (
                            this.userRole == "CFO" ||
                            this.userRole == "GCFO"
                          ) {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Value",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Mark Item For Price Review",
                            ];
                          } else if (
                            this.userRole == "IT HEAD 1" ||
                            this.userRole == "IT HEAD 2"
                          ) {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Value",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Mark for Replacement",
                            ];
                          } else {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Value",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Delivery 1",
                            ];
                          }
                        }
                        this.isMarked = [];
                     
                        _.each(response.result[0], (item) => {
                          this.alreadySelectedItems.push(
                            item.subcategory_id.toString()
                          );

                          let obj3 = {};
                          // console.log("optionSel iss",obj);
                          obj3["1S.No."] = this.stationaryTableData.length + 1;
                          // obj3["2Name"]=item.subcategory_name;
                          if (item.configuration)
                            obj3["2Name"] = item.subcategory_name;
                          else obj3["22Name"] = item.subcategory_name;
                          obj3["ShowPo1"] = item.po_required;

                          // obj3["33Configuration"]=item.configuration;
                          obj3["3Value"] = item.value;
                          obj3["84Remarks"] = item.remark;
                          obj3["5Unit"] = item.unit;
                          obj3["6Cost Per Unit"] = item.value;
                          obj3["7Total Cost"] = item.price ? item.price : 0;
                          // console.log("price iss iss3",obj.price);

                          if (this.displayItemVendor) {
                            let option = [];
                            if (this.isInfraSubCatVendor) {
                              option = _.filter(
                                this.vendorInfraOrgOptions,
                                (item2) => {
                                  return item2.id == item.subcategory_id;
                                }
                              );
                            } else {
                              option = _.filter(
                                this.vendorOrgOptions,
                                (item2) => {
                                  return item2.id == item.subcategory_id;
                                }
                              );
                            }
                            let vendorarr = [];
                            if (option && option.length) {
                              if (option[0].vendor1) {
                                let vendorobj = {};
                                vendorobj["id"] = item.id;
                                vendorobj["label"] = option[0].vendor1name;
                                vendorobj["value"] =
                                  option[0].vendor1 && option[0].vendor1.toString();
                                vendorarr.push(vendorobj);
                              }
                              if (option[0].vendor2) {
                                let vendorobj = {};
                                vendorobj["id"] = item.id;
                                vendorobj["label"] = option[0].vendor2name;
                                vendorobj["value"] =
                                  option[0].vendor2 && option[0].vendor2.toString();
                                vendorarr.push(vendorobj);
                              }
                              if (option[0].vendor3) {
                                let vendorobj = {};
                                vendorobj["id"] = item.id;
                                vendorobj["label"] = option[0].vendor3name;
                                vendorobj["value"] =
                                  option[0].vendor3 && option[0].vendor3.toString();
                                vendorarr.push(vendorobj);
                              }

                              this.vendorOptions.push(vendorarr);

                              if (
                                this.vendorOptions &&
                                this.vendorOptions.length
                              ) {
                                _.each(this.vendorOptions, (itemVen) => {
                                  if (itemVen && itemVen.length) {
                                    _.each(itemVen, (itemdata) => {
                                      if (
                                        this.vendorHeaderList &&
                                        this.vendorHeaderList.length
                                      ) {
                                        let itemobj = _.findWhere(
                                          this.vendorHeaderList,
                                          { value: itemdata.value }
                                        );
                                        if (_.isEmpty(itemobj)) {
                                          this.vendorHeaderList.push(itemdata);
                                        }
                                      } else {
                                        this.vendorHeaderList.push(itemdata);
                                      }
                                    });
                                  }
                                });
                              }
                            } else {
                              this.vendorOptions.push(vendorarr);
                            }

                            obj3["8Vendor"] =
                              item.vendor && item.vendor.toString();
                          }

                          // if(this.displayItemVendor)
                          // obj3["8Vendor"]="1";

                          obj3["id"] = item.id || null;
                          if (this.userRole == "CFO" || this.userRole == "GCFO")
                            obj3["expensive"] = obj3["expensive"]
                              ? true
                              : false;
                          if (
                            this.userRole == "IT HEAD 1" ||
                            this.userRole == "IT HEAD 2"
                          ) {
                            obj3["replacement"] = obj3["replacement"]
                              ? true
                              : false;
                            this.isMarked.push(!obj3["replacement"]);
                          }
                          this.stationaryTableData.push(obj3);
                          this.stationaryTotalValue =
                            this.stationaryTableData.reduce(
                              (s, f) =>
                                parseFloat(s) + parseFloat(f["7Total Cost"]),
                              0
                            );

                          let obj2 = {
                            id: item.id,
                            subcategory: item.subcategory_id.toString(),
                            value: item.value,
                            unit: item.unit,
                            remarks: item.remark,
                            configuration: item.configuration,
                            vendor: item.vendor,
                            po_required: item.po_required,
                            asset_tracking_required : item.asset_tracking_required
                          };
                        
                          this.stationaryApiData.push(obj2);
                        });
                        //   console.log("already iss",this.alreadySelectedItems);
                        //   this.optionsAvailable.subscribe(val => {
                        //     console.log("vall iss",val);

                        //     if (val) {
                        //       this.onItemSelection(this.alreadySelectedItems);
                        //     }
                        // });
                      } else {
                        if (this.isUpdateVendor) {
                          // this.stationaryTableHeader=["S.No.","Name","Unit","Cost per unit","Total Cost","Remarks","Vendor","Alternate Vendor"];

                          if (
                            this.userRole == "CFO" ||
                            this.userRole == "GCFO"
                          ) {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Vendor",
                              "Alternate Vendor",
                              "Mark Item For Price Review",
                            ];
                          } else if (
                            this.userRole == "IT HEAD 1" ||
                            this.userRole == "IT HEAD 2"
                          ) {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Alternate Vendor",
                              "Mark for Replacement",
                            ];
                          } else {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Vendor",
                              "Alternate Vendor",
                              "Issued From Stock",
                              "Remarks",
                              "Actual Cost"
                            ];
                          }
                        } else {
                          // this.stationaryTableHeader=["S.No.","Name","Unit","Cost per unit","Total Cost","Remarks","Vendor"];

                          if (
                            this.userRole == "CFO" ||
                            this.userRole == "GCFO"
                          ) {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Vendor",
                              "Mark Item For Price Review",
                            ];
                          } else if (
                            this.userRole == "IT HEAD 1" ||
                            this.userRole == "IT HEAD 2"
                          ) {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Vendor",
                              "Mark for Replacement",
                            ];
                          } else {
                            this.stationaryTableHeader = [
                              "S.No.",
                              "Name",
                              "Unit",
                              "Cost per unit",
                              "Total Cost",
                              "Remarks",
                              "Vendor",
                            ];
                          }
                        }
                        // this.isMarked = [];
                        _.each(response.result[0], (item, index) => {
                          let obj = {};
                          obj["1S.No."] = index + 1;
                          // obj["2Name"]=item.subcategory_name;
                          if (item.configuration)
                            obj["2Name"] = item.subcategory_name;
                          else obj["22Name"] = item.subcategory_name;
                          // obj["3Value"]=item.value;
                          obj["ShowPo1"] = item.po_required;
                          obj["subcategory_id"] = item.subcategory_id;
                          obj["header_id"] = item.header_id;
                          obj["84Remarks"] = item.remark;
                          obj["5Unit"] = item.unit;
                          obj["6Cost Per Unit"] = item.value;
                          obj["7Total Cost"] = item.price ? item.price : 0;

                          let option = [];
                          if (this.isInfraSubCatVendor) {
                            option = _.filter(
                              this.vendorInfraOrgOptions,
                              (item2) => {
                                return item2.id == item.subcategory_id;
                              }
                            );
                          } else {
                            option = _.filter(
                              this.vendorOrgOptions,
                              (item2) => {
                                return item2.id == item.subcategory_id;
                              }
                            );
                          }
                          let vendorarr = [];
                          if (option && option.length) {
                            if (option[0].vendor1) {
                              let vendorobj = {};
                              vendorobj["id"] = item.id;
                              vendorobj["label"] = option[0].vendor1name;
                              vendorobj["value"] =
                                option[0].vendor1 &&
                                option[0].vendor1.toString();
                              vendorarr.push(vendorobj);
                            }
                            if (option[0].vendor2) {
                              let vendorobj = {};
                              vendorobj["id"] = item.id;
                              vendorobj["label"] = option[0].vendor2name;
                              vendorobj["value"] =
                                option[0].vendor2 &&
                                option[0].vendor2.toString();
                              vendorarr.push(vendorobj);
                            }
                            if (option[0].vendor3) {
                              let vendorobj = {};
                              vendorobj["id"] = item.id;
                              vendorobj["label"] = option[0].vendor3name;
                              vendorobj["value"] =
                                option[0].vendor3 &&
                                option[0].vendor3.toString();
                              vendorarr.push(vendorobj);
                            }

                            this.vendorOptions.push(vendorarr);
                            // this.isMarked = [];

                            if (
                              this.vendorOptions &&
                              this.vendorOptions.length
                            ) {
                              _.each(this.vendorOptions, (itemVen) => {
                                if (itemVen && itemVen.length) {
                                  _.each(itemVen, (itemdata) => {
                                    if (
                                      this.vendorHeaderList &&
                                      this.vendorHeaderList.length
                                    ) {
                                      let itemobj = _.findWhere(
                                        this.vendorHeaderList,
                                        { value: itemdata.value }
                                      );
                                      if (_.isEmpty(itemobj)) {
                                        this.vendorHeaderList.push(itemdata);
                                      }
                                    } else {
                                      this.vendorHeaderList.push(itemdata);
                                    }
                                  });
                                }
                              });
                            }
                          } else {
                            this.vendorOptions.push(vendorarr);
                          }
                       
                          if (this.userRole == "IT HEAD 1" || this.userRole == "IT HEAD 2") {
                          obj["9Vendor"] =
                            item.vendor && item.vendor.toString();
                          } 
                          else {
                            obj["9Vendor"] =
                            item.vendor_name && item.vendor_name.toString();
                          }
                          if (this.isUpdateVendor) {
                            let option = [];
                            if (this.isInfraSubCatVendor) {
                              option = _.filter(
                                this.vendorInfraOrgOptions,
                                (item2) => {
                                  return item2.id == item.subcategory_id;
                                }
                              );
                            } else {
                              option = _.filter(
                                this.vendorOrgOptions,
                                (item2) => {
                                  return item2.id == item.subcategory_id;
                                }
                              );
                            }
                            let vendorarr = [];
                            if (option && option.length) {
                              if (option[0].vendor1) {
                                let vendorobj = {};
                                vendorobj["id"] = item.id;
                                vendorobj["label"] = option[0].vendor1name;
                                vendorobj["value"] =
                                  option[0].vendor1 &&
                                  option[0].vendor1.toString();
                                vendorarr.push(vendorobj);
                              }
                              if (option[0].vendor2) {
                                let vendorobj = {};
                                vendorobj["id"] = item.id;
                                vendorobj["label"] = option[0].vendor2name;
                                vendorobj["value"] =
                                  option[0].vendor2 &&
                                  option[0].vendor2.toString();
                                vendorarr.push(vendorobj);
                              }
                              if (option[0].vendor3) {
                                let vendorobj = {};
                                vendorobj["id"] = item.id;
                                vendorobj["label"] = option[0].vendor3name;
                                vendorobj["value"] =
                                  option[0].vendor3 &&
                                  option[0].vendor3.toString();
                                vendorarr.push(vendorobj);
                              }

                              this.vendorOptions.push(vendorarr);
                              // this.isMarked = [];

                              if (
                                this.vendorOptions &&
                                this.vendorOptions.length
                              ) {
                                _.each(this.vendorOptions, (itemVen) => {
                                  if (itemVen && itemVen.length) {
                                    _.each(itemVen, (itemdata) => {
                                      if (
                                        this.vendorHeaderList &&
                                        this.vendorHeaderList.length
                                      ) {
                                        let itemobj = _.findWhere(
                                          this.vendorHeaderList,
                                          { value: itemdata.value }
                                        );
                                        if (_.isEmpty(itemobj)) {
                                          this.vendorHeaderList.push(itemdata);
                                        }
                                      } else {
                                        this.vendorHeaderList.push(itemdata);
                                      }
                                    });
                                  }
                                });
                              }
                            } else {
                              this.vendorOptions.push(vendorarr);
                            }

                            obj["9WVendor"] =
                              // item.vendor && item.vendor.toString();
                              this.issued_from_stock = item.issued_from_stock;
                              obj["9XIssuedFromStock"] = item.issued_from_stock;
                              obj["9YStockRemarks"] = item.stock_remarks;
                              obj["9ZActualCost"] = item.actual_cost;
                          }

                          // if(this.isUpdateVendor){
                          //   obj["9XIssuedFromStock"] = item.issued_from_stock;
                          //   obj["9YStockRemarks"] = item.stock_remarks;
                          // }
                          obj["id"] = item.id || null;

                          if (this.userRole == "CFO" || this.userRole == "GCFO")
                            obj["expensive"] = obj["expensive"] ? true : false;

                          if (
                            this.userRole == "IT HEAD 1" ||
                            this.userRole == "IT HEAD 2"
                          ) {
                            obj["replacement"] = obj["replacement"]
                              ? true
                              : false;
                            this.isMarked.push(!obj["replacement"]);
                          }
                          this.stationaryTableData.push(obj);

                          let obj2 = {
                            configuration: item.configuration,
                            id: item.id,
                            vendor: item.vendor,
                         
                          };

                          this.stationaryApiData.push(obj2);
                        });

                        this.stationaryTotalValue =
                          this.stationaryTableData.reduce(
                            (s, f) =>
                              parseFloat(s) + parseFloat(f["7Total Cost"]),
                            0
                          );
                      }
                    }

                    if (response.result[1].length) {
                      this.stationaryApprovedAttachments = [];
                      this.attachmentFilesStationary = [];

                      let filepaths = "";
                      if (
                        response.result[1] &&
                        response.result[1][0] &&
                        response.result[1][0].filepath
                      ) {
                        filepaths = response.result[1][0].filepath;
                      }
                      if (
                        response.result[1] &&
                        response.result[1][1] &&
                        response.result[1][1].filepath
                      ) {
                        if (filepaths)
                          filepaths =
                            filepaths + "," + response.result[1][1].filepath;
                        else filepaths = response.result[1][1].filepath;
                      }

                      let attachments = filepaths && filepaths.split(",");

                      if (attachments && attachments.length) {
                        this.stationaryApprovedAttachments = _.map(
                          attachments,
                          (image) => {
                            let type = image
                              .split(".")
                              [image.split(".").length - 1].toLowerCase();
                            return this.sanitizer.bypassSecurityTrustResourceUrl(
                              type != "doc" && type != "docx"
                                ? environment.apiUrl + image
                                : "https://view.officeapps.live.com/op/embed.aspx?src=" +
                                    environment.apiUrl +
                                    image
                            );
                          }
                        );

                        _.each(attachments, (image) => {
                          let obj = {};
                          let type = image
                            .split(".")
                            [image.split(".").length - 1].toLowerCase();
                          obj["type"] = type;
                          obj["name"] = image;
                          obj["blob"] =
                            this.sanitizer.bypassSecurityTrustResourceUrl(
                              type != "doc" && type != "docx"
                                ? environment.apiUrl + image
                                : "https://view.officeapps.live.com/op/embed.aspx?src=" +
                                    environment.apiUrl +
                                    image
                            );
                          this.attachmentFilesStationary.push(obj);
                        });
                      }
                    }
                  }
                }

                this.isInfraSelected = true;
                this.tableHeader = [];
                this.tableData = [];
                this.apiData = [];

                // Debug: Log the response data
                console.log('API Response:', response);
                console.log('apiData after loading:', this.apiData);
                console.log('stationaryTableData after loading:', this.stationaryTableData);

                // Patch existing data to form fields after data is loaded
                setTimeout(() => {
                  // this.patchExistingData();
                }, 100);

                // this.ngxService.stop();
              }

              this.approversDataArray = response.result[1];
            }
            // resolve();
          },
          (error: any) => {
            reject();
          }
        );
    });
  }
  stationaryOnApproveRejectClick(status) {
   

    let levelFlag = this.showLevel && !this.level;
    // let financeFlag = (this.showFinanceLevel && !this.finance_level);
    let projectFlag = this.showProjectField && !this.project;
    if (levelFlag || projectFlag) {
      return this.toasterService.showToaster(
        "error",
        "Please fill all the required fields!"
      );
    }
    if (!this.stationaryApiData.length) {
      return this.toasterService.showToaster(
        "error",
        "Please choose atleast 1 item"
      );
    }
    if (this.viewType == 2 && !this.stationaryReasonOfRequest) {
      this.standardReasonRequired = true;
      return;
    } else this.standardReasonRequired = false;

    let noUnit = false;
    let noValue = false;
    this.stationaryApiData.find((o, i) => {
      if (!o.unit || o.unit == "" || o.unit == 0) {
        noUnit = true;
        return;
      }
      if (!o.value || o.value == "" || o.value == 0) {
        noValue = true;
        return;
      }
    });

    if (noUnit) {
      return this.toasterService.showToaster("error", "Unit must be 1 or more");
    }
    if (noValue) {
      return this.toasterService.showToaster(
        "error",
        "Cost Per Unit must be 1 or more"
      );
    }

    if (
      !this.stationaryPropertyAttachments.length &&
      !this.pendingCostAdmin2 &&
      !this.isInfraSubCatVendor
    ) {
      return this.toasterService.showToaster(
        "error",
        "Please upload 1 or more attachments"
      );
    }

    let formData = new FormData();
    // formData.append('category',this.dropdownForm.newForm.controls['category'].value);
    // formData.append('location',this.dropdownForm.newForm.controls['location'].value)
    // if(this.isInfraSelected){

    // }
    // else{
    // }

    formData.append("data", JSON.stringify(this.stationaryApiData));
    formData.append("approval_status", status);
    formData.append("remark", this.stationaryReasonOfRequest);
    formData.append("level", this.level || "1");
    this.finance_level
      ? formData.append("finance_level", this.finance_level)
      : null;
    this.finance_levelstd
      ? formData.append("finance_levelstd", this.finance_levelstd)
      : null;
    formData.append("type", this.viewType.toString());
    this.project ? formData.append("project", this.project) : null;
    formData.append("header_id", this.id.toString());

    if (this.displayItemVendor && this.VendorHeaderCode) {
      formData.append("vendor", this.VendorHeaderCode.toString());
    }

    // if(this.stationarySubCategory){
    //   formData.append('subcategory_id',this.dropdownForm.newForm.controls['sub_category'].value)
    // }

    // formData.append('description',this.description);
    // formData.append('type',this.dropdownForm.newForm.controls['type'].value);
    // formData.append('reason',this.stationaryReasonOfRequest);
    _.each(this.stationaryPropertyAttachments, (item) => {
      formData.append("file", item);
    });
   
    this.sweetAlert
      .confirm(
        `Are you sure you want to ${
          status == 1 ? " approve " : " reject "
        } this request?`
      )
      .then((value) => {
        if (status == 1) {
          this.apihitting = true;
        } else {
          this.apihitting2 = true;
        }
        this.globalService
          .fileSelected(formData, "procurement/approveRequest")
          .then(() => {
            this.apihitting = false;
            this.apihitting2 = false;
            this.toasterService.showToaster(
              "success",
              `Request ${
                status == 1 ? " approved " : " rejected "
              } successfully.`
            );
            this.router.navigate([`/procurement/approve-request`]);
          })
          .catch((err) => {
            this.apihitting = false;
         
          });
      })
      .catch((value) => {
        this.apihitting = false;
      });
  }

  onSendpodetails(event) {}
  onApproveRejectClick(status) {
   
    if (this.totalValue > 10000 && this.userRole == "HOD") {
    

      // this.sweetAlert.confirm(`Approved value for this Order is ${this.totalValue}. Do you want to proceed`).then((value) => {
      //   if(value && value.value) {
      let obj = {};
      let approvar_level_id = _.findWhere(this.approversDataArray, {
        approver_id: this.userid,
      }).approvar_level_id;
       
      if (this.costAdmin2Approval) {
        obj = {
          approval_status: status,
          header_id: this.id,
          level: approvar_level_id,
          approver_id: this.userid,
          data: JSON.stringify(this.stationaryApiData),
          isdata: "1",
          remark: this.stationaryReasonOfRequest
            ? this.stationaryReasonOfRequest
            : this.standardReason,
        };
      } else {
        obj = {
          approval_status: status,
          header_id: this.id,
          level: approvar_level_id,
          approver_id: this.userid,
          remark: this.stationaryReasonOfRequest
            ? this.stationaryReasonOfRequest
            : this.standardReason,
        };
      }

      if (this.viewType == 1 && !this.standardReason) {
        this.standardReasonRequired = true;
        return;
      } else if (this.viewType == 2 && !this.stationaryReasonOfRequest) {
        this.standardReasonRequired = true;
        return;
      } else this.standardReasonRequired = false;

      // this.approversDataArray
      if (this.isCurrentcostAdmin) {
        // obj['vendor_id'] = this.costAdminVendorCode;
        obj["gl_code"] = this.costAdminGLCode;
        obj["project"] = this.project;
        if (this.category_name == "Cartridges") obj["isstandard"] = 1;
      }

      if (this.isApproverItHead) {
        obj["company"] = this.userDefaultCompanyId;
      }
      // Approved value for this Order is ${this.totalValue}. Do you want to proceed;

      if (this.userRole == "IT HEAD 1" || this.userRole == "IT HEAD 2") {
        obj["isMarked"] = this.changedData;
        obj["costChanged"] = this.costPerUnit;
        obj["changedVendor"] = this.changedVendor;
        obj["final_level"] = this.finance_levelstd;
      }
      let message =
        status == 1
          ? `Approved value for this Order is ${this.totalValue}. Do you want to proceed`
          : "Are you sure you want to reject this request?";
      this.sweetAlert
        .confirm(message)
        .then((value) => {
          if (value && value.value) {
            if (status == 1) {
              this.apihitting = true;
            } else {
              this.apihitting2 = true;
            }
            return new Promise((resolve, reject) => {
              this.globalService
                .postRequest("procurement/approveRequest", obj)
                .subscribe(
                  (response: any) => {
                    this.apihitting = false;
                    this.apihitting2 = false;
                    if (response && response.sc == 1) {
                      this.toasterService.showToaster(
                        "success",
                        `Request ${
                          status == 1 ? " approved " : " rejected "
                        } successfully.`
                      );
                      this.isUserApproval
                        ? this.router.navigate([`/procurement`])
                        : this.router.navigate([
                            `/procurement/approve-request`,
                          ]);
                    }
                    // resolve();
                  },
                  (error: any) => {
                    this.apihitting = false;
                    this.apihitting2 = false;
                    reject();
                  }
                );
            });
          }
        })
        .catch((value) => {
          this.apihitting = false;
          this.apihitting2 = false;
        });

      //   }
      // })
    } else if (this.stationaryTotalValue > 10000 && this.userRole == "HOD") {
     

      // this.sweetAlert.confirm(`Approved value for this Order is ${this.totalValue}. Do you want to proceed`).then((value) => {
      //   if(value && value.value) {
      let obj = {};
      let approvar_level_id = _.findWhere(this.approversDataArray, {
        approver_id: this.userid,
      }).approvar_level_id;

      if (this.costAdmin2Approval) {
        obj = {
          approval_status: status,
          header_id: this.id,
          level: approvar_level_id,
          approver_id: this.userid,
          data: JSON.stringify(this.stationaryApiData),
          isdata: "1",
          remark: this.stationaryReasonOfRequest
            ? this.stationaryReasonOfRequest
            : this.standardReason,
        };
      } else {
        obj = {
          approval_status: status,
          header_id: this.id,
          level: approvar_level_id,
          approver_id: this.userid,
          remark: this.stationaryReasonOfRequest
            ? this.stationaryReasonOfRequest
            : this.standardReason,
        };
      }

      if (this.viewType == 1 && !this.standardReason) {
        this.standardReasonRequired = true;
        return;
      } else if (this.viewType == 2 && !this.stationaryReasonOfRequest) {
        this.standardReasonRequired = true;
        return;
      } else this.standardReasonRequired = false;

      // this.approversDataArray
      if (this.isCurrentcostAdmin) {
        // obj['vendor_id'] = this.costAdminVendorCode;
        obj["gl_code"] = this.costAdminGLCode;
        obj["project"] = this.project;
        if (this.category_name == "Cartridges") obj["isstandard"] = 1;
      }

      if (this.isApproverItHead) {
        obj["company"] = this.userDefaultCompanyId;
      }
      // Approved value for this Order is ${this.totalValue}. Do you want to proceed;

      if (this.userRole == "IT HEAD 1" || this.userRole == "IT HEAD 2") {
        obj["isMarked"] = this.changedData;
        obj["costChanged"] = this.costPerUnit;
        obj["changedVendor"] = this.changedVendor;
        obj["final_level"] = this.finance_levelstd;
      }
      let message =
        status == 1
          ? `Approved value for this Order is ${this.stationaryTotalValue}. Do you want to proceed`
          : "Are you sure you want to reject this request?";
      this.sweetAlert
        .confirm(message)
        .then((value) => {
          if (value && value.value) {
            if (status == 1) {
              this.apihitting = true;
            } else {
              this.apihitting2 = true;
            }
            return new Promise((resolve, reject) => {
              this.globalService
                .postRequest("procurement/approveRequest", obj)
                .subscribe(
                  (response: any) => {
                    this.apihitting = false;
                    this.apihitting2 = false;
                    if (response && response.sc == 1) {
                      this.toasterService.showToaster(
                        "success",
                        `Request ${
                          status == 1 ? " approved " : " rejected "
                        } successfully.`
                      );
                      this.isUserApproval
                        ? this.router.navigate([`/procurement`])
                        : this.router.navigate([
                            `/procurement/approve-request`,
                          ]);
                    }
                    // resolve();
                  },
                  (error: any) => {
                    this.apihitting = false;
                    this.apihitting2 = false;
                    reject();
                  }
                );
            });
          }
        })
        .catch((value) => {
          this.apihitting = false;
          this.apihitting2 = false;
        });

      //   }
      // })
    } else {
     

      let obj = {};
      let approvar_level_id = _.findWhere(this.approversDataArray, {
        approver_id: this.userid,
      })?.approvar_level_id;
      console.log(
        approvar_level_id,
        this.viewType,
        this.standardReason,
        this.stationaryReasonOfRequest,
       
      );

      if (this.costAdmin2Approval) {
        obj = {
          approval_status: status,
          header_id: this.id,
          level: approvar_level_id,
          approver_id: this.userid,
          data: JSON.stringify(this.stationaryApiData),
          isdata: "1",
          remark: this.stationaryReasonOfRequest
            ? this.stationaryReasonOfRequest
            : this.standardReason,
        };
      } else {
        obj = {
          approval_status: status,
          header_id: this.id,
          level: approvar_level_id,
          approver_id: this.userid,
          remark: this.stationaryReasonOfRequest
            ? this.stationaryReasonOfRequest
            : this.standardReason,
        };
       
      }

      if (this.viewType == 1 && !this.standardReason) {
        this.standardReasonRequired = true;
        return;
      } else if (this.viewType == 2 && !this.stationaryReasonOfRequest) {
     
        this.standardReasonRequired = true;
        return;
      } else this.standardReasonRequired = false;

      // this.approversDataArray
      if (this.isCurrentcostAdmin) {
        // obj['vendor_id'] = this.costAdminVendorCode;
        obj["gl_code"] = this.costAdminGLCode;
        obj["project"] = this.project;
        if (this.category_name == "Cartridges") obj["isstandard"] = 1;
      }

      if (this.isApproverItHead) {
        obj["company"] = this.userDefaultCompanyId;
        // obj['finallevel']= this.finance_levelstd;
      }

      if (this.isApproverIt1Head) {
        obj["finance_level"] = this.finance_levelstd;
      }
      if (this.userRole == "IT HEAD 1" || this.userRole == "IT HEAD 2") {
        obj["isMarked"] = this.changedData;
        obj["costChanged"] = this.costPerUnit;
        obj["changedVendor"] = this.changedVendor;
      }
      this.sweetAlert
        .confirm(
          `Are you sure you want to ${
            status == 1 ? " approve " : " reject "
          } this request?`
        )
        .then((value) => {
          if (value && value.value) {
            if (status == 1) {
              this.apihitting = true;
            } else {
              this.apihitting2 = true;
            }

            return new Promise((resolve, reject) => {
              this.globalService
                .postRequest("procurement/approveRequest", obj)
                .subscribe(
                  (response: any) => {
                    this.apihitting = false;
                    this.apihitting2 = false;
                    if (response && response.sc == 1) {
                      this.toasterService.showToaster(
                        "success",
                        `Request ${
                          status == 1 ? " approved " : " rejected "
                        } successfully.`
                      );
                      this.isUserApproval
                        ? this.router.navigate([`/procurement`])
                        : this.router.navigate([
                            `/procurement/approve-request`,
                          ]);
                    }
                    // resolve();
                  },
                  (error: any) => {
                    this.apihitting = false;
                    this.apihitting2 = false;
                    reject();
                  }
                );
            });
          }
        })
        .catch((value) => {
          this.apihitting = false;
          this.apihitting2 = false;
        });
    }
  }

  getExtension(name, filepath?) {
    var ext;
    if (name) {
      ext = name.split(".")[name.split(".").length - 1].toLowerCase();
      return name.split(".")[name.split(".").length - 1].toLowerCase();
    }
  }

  getImagePath(path) {
    return new Promise((resolve, reject) => {
      path =
        path.indexOf("getfile?url=/uploads") >= 0
          ? path.replace("getfile?url=/uploads", "")
          : path;
      this.globalService
        .viewfile(path)
        .then((fileUrl) => {
          this.url = this.globalService.sanitizeResourceUrl(fileUrl);
          resolve(this.url);
        })
        .catch((err) => reject());
    });
  }

  showImageCarousel(imageArray, index) {
    this.candidateAttachments = _.pluck(imageArray, "blob");
    this.carouselOptions.startPosition = index;
    this.attachmentDisplay = true;
  }

  noPreview() {
    return this.toasterService.showToaster(
      "error",
      "No preview available, kindly download this file"
    );
  }

  showImageStationaryCarousel(imageArray, index) {
    this.stationaryApprovedAttachments = _.pluck(imageArray, "blob");
    this.carouselOptions.startPosition = index;
    this.attachmentStationaryDisplay = true;
  }

  getData() {
    Promise.all([
      this.getDropdownData("masterdata", "location"),
      this.getDropdownData("category"),
    ])
      .then((val) => {
        this.getRaiseConfigById();
      })
      .catch((err) => {});
  }

  getRaiseConfigById() {
    this.globalService
      .putRequest("procurement/getRaiseDataId", { id: this.id, user: 1 })
      .subscribe(
        (response: any) => {
          if (response && response.sc == 1) {
            

            this.typeRaiseRequest = this.viewType;
            this.isInfraSelected = false;
            this.requestRaised = true;
            this.dropdownForm.isFormInvalid = false;

            if (
              this.typeRaiseRequest == 1 &&
              response.result[0] &&
              response.result[0].length
            ) {
              this.dropdownForm.newForm.controls["location"].disable();
              this.dropdownForm.newForm.controls["category"].disable();

              this.showTotalCostRow = true;
              if (!this.tableHeader.length) {
                if (this.userRole == "CFO" || this.userRole == "GCFO") {
                  this.tableHeader = [
                    "S.No.",
                    "Category",
                    "Sub Category",
                    "Value",
                    "Unit",
                    "Total Cost",
                    "Mark Item For Price Review",
                  ];
                } else if (
                  this.userRole == "IT HEAD 1" ||
                  this.userRole == "IT HEAD 2"
                ) {
                  this.tableHeader = [
                    "S.No.",
                    "Category",
                    "Sub Category",
                    "Value",
                    "Unit",
                    "Total Cost",
                    "Mark for Replacement",
                  ];
                } else {
                  this.tableHeader = [
                    "S.No.",
                    "Category",
                    "Sub Category",
                    "Value",
                    "Unit",
                    "Total Cost",
                  ];
                }
              }
              // this.tableHeader=["S.No.","Category","Sub Category","Value","Unit","Total Cost"];
              // this.isMarked = [];
              _.each(response.result[0], (item) => {
                let obj = {};
                // let categorySel=_.findWhere(this.categoryOptions, {value:(this.dropdownForm.newForm.controls['category'].value)});
                // let sub_categorySel=_.findWhere(this.sub_categoryOptions, {value:item.subcategory_id.toString()});
                obj["1S.No."] = this.tableData.length + 1;
                obj["2Category"] = item.category_name || "";
                // obj["3Sub Category"]=item.subcategory_name;
                if (item.configuration)
                  obj["3Sub Category"] = item.subcategory_name;
                else obj["33Sub Category"] = item.subcategory_name;
                // obj["44Config"]=item.configuration || "";
                obj["Poshow"] = item.po_required;
                obj["4Value"] = item.value;
                obj["5Unit"] = item.unit;

                obj["6Total Cost"] = item.price ? item.price : 0;

                if (this.userRole == "CFO" || this.userRole == "GCFO")
                  obj["expensive"] = obj["expensive"] ? true : false;
                if (
                  this.userRole == "IT HEAD 1" ||
                  this.userRole == "IT HEAD 2"
                ) {
                  obj["replacement"] = obj["replacement"] ? true : false;
                  this.isMarked.push(!obj["replacement"]);
                }
                obj["id"] = item.id || null;

                this.tableData.push(obj);
                this.totalValue = this.tableData.reduce(
                  (s, f) => s + f["6Total Cost"],
                  0
                );

                let obj2 = {
                  subcategory: item.subcategory_id,
                  category: item.category_id,
                  value: item.value,
                  unit: item.unit,
                  level: item.level,
                  configuration: item.configuration,
                };
                this.apiData.push(obj2);
                
              });
            } else {
              this.dropdownForm.newForm.controls["location"].disable();
              this.dropdownForm.newForm.controls["category"].disable();

              this.showTotalCostRow = false;

              this.isInfraSelected = true;
              this.tableHeader = [];
              this.tableData = [];
              this.apiData = [];

              this.hideAddBtn = true;
            }

            if (response.result[2] && response.result[2].length) {
              let temp = Object.assign({}, response.result[2][0]);

              let subCat = temp.subcategory && temp.subcategory.split(",");

              temp.location =
                (temp.location_id && temp.location_id.toString()) || null;
              temp.category =
                (temp.category_id && temp.category_id.toString()) || null;
              if (subCat && subCat.length)
                temp.sub_category = subCat[subCat.length - 1] || null;

              this.reasonOfRequest = temp.remark || null;

              this.dropdownForm.newForm.patchValue(temp);

              if (response.result[2][0].filepath) {
                let attachedFiles =
                  response.result[2][0].filepath &&
                  response.result[2][0].filepath.split(",");
                _.each(attachedFiles, (eventList) => {
                  this.propertyAttachments.push(eventList);
                  this.fileDetails =
                    this.propertyAttachments.length.toString() +
                    " file(s) selected";
                });
              }
            }
          }
        },
        (err) => {
          this.apihitting = false;
        }
      );
  }

  getRaisedDataById() {
    return new Promise((resolve, reject) => {
      this.globalService
        .putRequest("procurement/getRaiseDataId", { id: this.id, user: 1 })
        .subscribe(
          (response: any) => {
            if (response && response.sc == 1) {
              if (response.result[1].length) {
                // this.isDeliveryRequest = true

                _.each(response.result[1], (item, index) => {
                  if (item.iscurrent == 1) {
                    this.approverDate = moment(item.approvalDate).format(
                      "YYYY-MM-DD"
                    );
                 
                  }
                });
              }
              if (response.result[2].length) {
                if (this.viewType == 1) {
                  this.raisedByUserHeader = [
                    "Order ID",
                    "Requested on",
                    "Delivery location",
                  ]; }
                  // else if (response.result[2][0].category_name === "New Recruit") {
                  //   this.raisedByUserHeader = [
                  //     "Order ID",
                  //     "Requested on",
                  //     "Delivery location",
                  //     "Category",
                  //   ];
  
                  //   this.raisedByRecruit = [
                  //     "New Joiner Name",
                  //     "Company",
                  //     "Joining Date",
                  //   ]
                  // }
                else {
                  this.raisedByUserHeader = [
                    "Order ID",
                    "Requested on",
                    "Delivery location",
                    "Category",
                  ];
                }
                this.raisedByUserData.push(response.result[2][0].orderid);
                let raiseDate =
                  response.result[2][0].raise_time &&
                  moment(response.result[2][0].raise_time).format(
                    "YYYY-MM-DD HH:mm"
                  );
                this.raisedByUserData.push(raiseDate);
                // if ( response.result[2][0].category_name === "New Recruit" ) {
                //   this.raisedByRecruitData.push(response.result[2][0].new_joiners_name);
                //   this.raisedByRecruitData.push(response.result[2][0].joining_date);
                //   this.raisedByRecruitData.push(response.result[2][0].new_joiner_company);
                //  }
                this.raisedByUserData.push(response.result[2][0].location_name);
                if (this.viewType != 1)
                  this.raisedByUserData.push(
                    response.result[2][0].category_name
                  );
              }

              this.apiData = response.result[0];
              this.reasonOfRequest = response.result[2][0].remark;

              this.candidateAttachments = [];
              this.attachmentFiles = [];

              if (response.result[1].length) {
                _.each(response.result[1], (item, index) => {
                  if (item.iscurrent) {
                    this.currentArrow = index;
                    if (index > 1)
                      this.currentArrowStatus = `${item.approval_status_name} by ${item.approvar_level_name}`;
                  }
                });
              }

              if (response.result[1].length) {
                // this.isMarked = [];
                _.each(response.result[1], (item, index) => {
                  let obj = {};
                  obj["name"] = item.approver_name;
                  obj["date"] =
                    item.approvalDate &&
                    moment(item.approvalDate).format("YYYY-MM-DD HH:mm");
                  obj["level"] = item.approvar_level_name;
                  obj["remark"] = item.remark;
                  obj["status"] = item.approval_status_name;

                  if (
                    item.approvar_level_name == "COST ADMIN 1" &&
                    item.approver_id == this.authInfo.userInfo.value.id &&
                    item.iscurrent
                  )
                    this.isCurrentcostAdmin = true;

                  if (item.iscurrent) {
                    this.currentArrow = index;
                    if (index > 1)
                      this.currentArrowStatus = `${item.approval_status_name} by ${item.approvar_level_name}`;
                  }

                  if (
                    this.userRole == "IT HEAD 1" ||
                    this.userRole == "IT HEAD 2"
                  ) {
                    obj["replacement"] = obj["replacement"] ? true : false;
                    this.isMarked.push(!obj["replacement"]);
                  }

                  this.approverTableData.push(obj);
                });
              }

              let attachments =
                response.result[2][0].filepath &&
                response.result[2][0].filepath.split(",");

              if (attachments && attachments.length) {
                this.candidateAttachments = _.map(attachments, (image) => {
                  let type = image
                    .split(".")
                    [image.split(".").length - 1].toLowerCase();
                  return this.sanitizer.bypassSecurityTrustResourceUrl(
                    type != "doc" && type != "docx"
                      ? environment.apiUrl + image
                      : "https://view.officeapps.live.com/op/embed.aspx?src=" +
                          environment.apiUrl +
                          image
                  );
                });

                _.each(attachments, (image) => {
                  let obj = {};
                  let type = image
                    .split(".")
                    [image.split(".").length - 1].toLowerCase();
                  obj["type"] = type;
                  obj["name"] = image;
                  obj["blob"] = this.sanitizer.bypassSecurityTrustResourceUrl(
                    type != "doc" && type != "docx"
                      ? environment.apiUrl + image
                      : "https://view.officeapps.live.com/op/embed.aspx?src=" +
                          environment.apiUrl +
                          image
                  );
                  this.attachmentFiles.push(obj);
                });

             
              }

              if (this.viewType == 1) {
                this.standardForm = true;
                this.showTotalCostRow = true;
                // this.tableHeader=["S.No.","Sub Category","Value","Unit","Total Cost"];

                if (this.userRole == "CFO" || this.userRole == "GCFO") {
                  this.tableHeader = [
                    "S.No.",
                    "Sub Category",
                    "Value",
                    "Unit",
                    "Total Cost",
                    "Mark Item For Price Review",
                  ];
                } else if (
                  this.userRole == "IT HEAD 1" ||
                  this.userRole == "IT HEAD 2"
                ) {
                  this.tableHeader = [
                    "S.No.",
                    "Sub Category",
                    "Value",
                    "Unit",
                    "Total Cost",
                    "Mark for Replacement",
                  ];
                } else if (this.isUserDelivery) {
                  this.tableHeader = [
                    "S.No.",
                    "Sub Category",
                    "Value",
                    "Unit",
                    "Total Cost",
                    "Delivery Date",
                    "Delivery Remark",
                    "Confirm",
                  ];
                } else if (this.isUserDeliveryView) {
                  this.tableHeader = [
                    "S.No.",
                    "Sub Category",
                    "Value",
                    "Unit",
                    "Total Cost",
                    "Delivery Date",
                    "Delivery Remark",
                    "Confirm",
                  ];
                } else {
                  this.tableHeader = [
                    "S.No.",
                    "Sub Category",
                    "Value",
                    "Unit",
                    "Total Cost",
                  ];
                }
                // this.isMarked = [];
                _.each(this.apiData, (item) => {
                  let obj = {};
               
                  if (!item.asset_tracking_required){
                    return
                  }
                  obj["1S.No."] = this.tableData.length + 1;
                  // obj["2Category"]=item.category_name;
                  // obj["3Sub Category"]=item.subcategory_name;
                  if (item.configuration)
                    obj["3Sub Category"] = item.subcategory_name;
                  else obj["33Sub Category"] = item.subcategory_name;
                  obj["Poshow"] = item.po_required;
                  // obj["4Location"]=item.location_name;
                  obj["5Value"] = item.value;
                  obj["6Unit"] = item.unit;
                  obj["7Total Cost"] = item.price ? item.price : 0;
                  (obj["delivery_remark"] = item.delivery_remark),
                    (obj["eckbox"] = item.confirmed_at),
                    
                    (obj["delivered_at"] = item.delivered_at);
                  if (this.userRole == "CFO" || this.userRole == "GCFO")
                    obj["expensive"] = obj["expensive"] ? true : false;
                  if (
                    this.userRole == "IT HEAD 1" ||
                    this.userRole == "IT HEAD 2"
                  ) {
                    obj["replacement"] = obj["replacement"] ? true : false;
                    this.isMarked.push(!obj["replacement"]);
                  }
                  if (item.confirmed_at == null) {
                    this.isUserDeliveryBtn = true;
                  
                  }
                  obj["id"] = item.id || null;

                  this.tableData.push(obj);
                  let obj2 = { configuration: item.configuration };
                  this.apiData.push(obj2);
                  
                  this.apiData.push(this.approverDate);
                });
                this.raisedTableData = this.tableData;
                this.totalValue = this.tableData.reduce(
                  (s, f) => s + f["7Total Cost"],
                  0
                );
                // this.ngxService.stop();
              } else {
                this.nonStandardForm = true;
                let catId =
                  response.result[2] &&
                  response.result[2][0] &&
                  response.result[2][0].category_id;
                this.showTotalCostRow = false;
                this.description = response.result[2][0].description;
                if (
                  response.result[2][0].category_name == "Infra" ||
                  response.result[2][0].category_name == "New Recruit" ||
                  response.result[2][0].category_name == "Consummables" ||
                  response.result[2][0].category_name == "Device" ||
                  response.result[2][0].category_name == "License"
                ) {
                  // let finalApproval=_.findWhere(response.result[1], {iscurrent:1}).approval_status_name;

                  let finalApproval =
                    response.result[0] && response.result[0].length;

                  if (
                    (response.result[2][0].category_name == "Infra" ||
                      response.result[2][0].category_name == "New Recruit" ||
                      response.result[2][0].category_name == "Consummables" ||
                      response.result[2][0].category_name == "Device" ||
                      response.result[2][0].category_name == "License") &&
                    finalApproval
                  ) {
                    this.stationaryReasonOfRequest =
                      response.result[1][0].remark;

                    this.stationarySubCategory = true;

                    this.pendingStationary = true;

                    if (response.result[0].length) {
                      this.stationaryApproved = true;

                      // this.stationaryTableHeader=["S.No.","Name","Unit","Cost per unit","Total Cost","Remarks"];

                      if (this.userRole == "CFO" || this.userRole == "GCFO") {
                        this.stationaryTableHeader = [
                          "S.No.",
                          "Name",
                          "Unit",
                          "Cost per unit",
                          "Total Cost",
                          "Remarks",
                          "Mark Item For Price Review",
                        ];
                      } else if (
                        this.userRole == "IT HEAD 1" ||
                        this.userRole == "IT HEAD 2"
                      ) {
                        this.stationaryTableHeader = [
                          "S.No.",
                          "Name",
                          "Unit",
                          "Cost per unit",
                          "Total Cost",
                          "Remarks",
                          "Mark for Replacement",
                        ];
                      } else if (
                        this.isDeliveryRequest ||
                        this.isDeliveryView
                      ) {
                        this.stationaryTableHeader = [
                          "S.No.",
                          "Name",
                          "Unit",
                          "Cost per unit",
                          "Total Cost",
                          "Remarks",

                          "Delivery Date",

                          "Delivery Remark",
                        ];
                      } else if (this.isUserDelivery) {
                        this.stationaryTableHeader = [
                          "S.No.",
                          "Name",
                          "Unit",
                          "Cost per unit",
                          "Total Cost",
                          "Remarks",

                          "Delivery Date",

                          "Delivery Remark",
                          "Confirm",
                        ];
                      } else if (this.isUserDeliveryView) {
                        this.stationaryTableHeader = [
                          "S.No.",
                          "Name",
                          "Unit",
                          "Cost per unit",
                          "Total Cost",
                          "Remarks",

                          "Delivery Date",

                          "Delivery Remark",
                        ];
                      } else {
                        this.stationaryTableHeader = [
                          "S.No.",
                          "Name",
                          "Unit",
                          "Cost per unit",
                          "Total Cost",
                          "Remarks",
                        ];
                      }

                      _.each(response.result[0], (item, index) => {
                        let obj = {};
                  
                        obj["1S.No."] = index + 1;
                        // obj["2Name"]=item.subcategory_name;
                        if (item.configuration)
                          obj["2Name"] = item.subcategory_name;
                        else obj["22Name"] = item.subcategory_name;
                        // obj["3Value"]=item.value;

                        obj["84Remarks"] = item.remark;
                        obj["5Unit"] = item.unit;
                        obj["6Cost Per Unit"] = item.value;
                        obj["7Total Cost"] = item.price ? item.price : 0;
                        (obj["delivery_remark"] = item.delivery_remark),
                        
                        obj["delivered_at"] = item.delivered_at && moment(item.delivered_at).format("YYYY-MM-DD"),
                        console.log("price iss iss2", item.price);
                        if (item.asset_tracking_required == 1 ) {
                          (obj["eckbox"] = item.confirmed_at)
                          }
                        else {
                          (obj["eckbox"] = "N/A")
                        }
                        if (this.userRole == "CFO" || this.userRole == "GCFO")
                          obj["expensive"] = obj["expensive"] ? true : false;
                        if (
                          this.userRole == "IT HEAD 1" ||
                          this.userRole == "IT HEAD 2"
                        ) {
                          obj["replacement"] = obj["replacement"]
                            ? true
                            : false;
                          this.isMarked.push(!obj["replacement"]);
                        }
                        if (item.confirmed_at == null) {
                          this.isUserDeliveryBtn = true;
                          console.log(this.isUserDeliveryBtn, "userdelivery");
                        }
                        obj["id"] = item.id || null;

                        this.stationaryTableData.push(obj);

                        let obj2 = { configuration: item.configuration };
                        this.stationaryApiData.push(obj2);
                      });
                      this.stationaryTotalValue =
                        this.stationaryTableData.reduce(
                          (s, f) =>
                            parseFloat(s) + parseFloat(f["7Total Cost"]),
                          0
                        );
                    }

                    if (response.result[1].length) {
                      this.stationaryApprovedAttachments = [];
                      this.attachmentFilesStationary = [];
                      let filepaths = "";
                      if (
                        response.result[1] &&
                        response.result[1][0] &&
                        response.result[1][0].filepath
                      ) {
                        filepaths = response.result[1][0].filepath;
                      }

                      if (
                        response.result[1] &&
                        response.result[1][1] &&
                        response.result[1][1].filepath
                      ) {
                        if (filepaths)
                          filepaths =
                            filepaths + "," + response.result[1][1].filepath;
                        else filepaths = response.result[1][1].filepath;
                      }

                      let attachments = filepaths && filepaths.split(",");

                      if (attachments && attachments.length) {
                        this.stationaryApprovedAttachments = _.map(
                          attachments,
                          (image) => {
                            let type = image
                              .split(".")
                              [image.split(".").length - 1].toLowerCase();
                            return this.sanitizer.bypassSecurityTrustResourceUrl(
                              type != "doc" && type != "docx"
                                ? environment.apiUrl + image
                                : "https://view.officeapps.live.com/op/embed.aspx?src=" +
                                    environment.apiUrl +
                                    image
                            );
                          }
                        );

                        _.each(attachments, (image) => {
                          let obj = {};
                          let type = image
                            .split(".")
                            [image.split(".").length - 1].toLowerCase();
                          obj["type"] = type;
                          obj["name"] = image;
                          obj["blob"] =
                            this.sanitizer.bypassSecurityTrustResourceUrl(
                              type != "doc" && type != "docx"
                                ? environment.apiUrl + image
                                : "https://view.officeapps.live.com/op/embed.aspx?src=" +
                                    environment.apiUrl +
                                    image
                            );
                          this.attachmentFilesStationary.push(obj);
                        });
                      }
                    }
                  } else {
                    this.isInfraSelected = true;
                    this.tableHeader = [];
                    this.tableData = [];
                    this.apiData = [];
                  }
                }

                // this.ngxService.stop();
              }
            }
            // resolve();
          },
          (error: any) => {
            reject();
          }
        );
    });
  }

  downloadFile(file) {
    if (file) {
      this.globalService.downloadFile(file);
    }
  }
  date: any;
  onVendorDeliverySubmit(value) {
    let formData = new FormData();
    this.apihitting = true;
    var result = this.stationaryApiData.map((item) => ({
      id: item.id,
      delivery_remark: item.delivery_remark,
      delivered_at: item.delivered_at,
    }));
    this.sweetAlert
      .confirm(`Are you sure you want to Send this request?`)
      .then((value) => {
        console.log(
          this.stationaryTableData,
          "mayurt",
          this.stationaryApiData,
          result
        );
        formData.append("data", JSON.stringify(result));
        var filterValue = result.filter((selectedValue) => {
          return selectedValue.delivered_at != null;
        });
        this.globalService
          .putRequest("vendor/delivery-ack", filterValue)
          .subscribe((response: any) => {
            if (response && response.sc == 1) {
              this.apihitting = false;
              this.toasterService.showToaster(
                "success",
                "Delivery date added successfully"
              );
              this.router.navigate([`/delivery-confirmation`]);

              // resolve();
            }
          });
      });
  }

  onUserDeliverySubmit(value) {
    this.sweetAlert
      .confirm(`Are you sure you want to Send this request?`)
      .then((value) => {
        this.globalService
          .putRequest("procurement/confirm-delivery", this.Userdeliverydata)
          .subscribe((response: any) => {
            if (response && response.sc == 1) {
              this.apihitting = false;
              this.toasterService.showToaster(
                "success",
                "Delivery Confirmed Successfully"
              );
              this.router.navigate([`/procurement`]);

              // resolve();
            }
          });
      });
  }

  // onVendorDeliverySubmit(){
  //   let formData = new FormData();
  //     // formData.append('category',this.dropdownForm.newForm.controls['category'].value);
  //     // formData.append('location',this.dropdownForm.newForm.controls['location'].value)
  //     // if(this.isInfraSelected){

  //     // }
  //     // else{
  //     // }
  //     console.log(this.stationaryTableData, 'mayurt')
  //     formData.append("data", JSON.stringify(this.stationaryTableData));
  //     this.globalService
  //     .fileSelected(formData, "procurement/approveRequest")
  //     .then(() => {

  //     })
  // }
  getMasterData(master, categoryId?) {
    this.masterService
      .getMaster(master)
      .then((res: any) => {
        if (master == "company") {
          this.userCompanyOptions = _.filter(res, (item) => {
            return item.status == 1;
          });
          return;
        }
        if (categoryId == "subcatvendor") {
          this.vendorOrgOptions = res;
          
          return;
        }
        if (categoryId == "subcatvendorinfra") {
          this.vendorInfraOrgOptions = res;
         
          return;
        }
        this.createStationaryData = true;
        this.data = JSON.parse(JSON.stringify(res));
        if (categoryId == "New Recruit") {
          this.data = _.filter(
            this.data,
            (item) =>
              item.category_name != "Consummables" &&
              item.category_name != "Infra" &&
              item.status == 1
          );
        } else if (master != "infra" && categoryId) {
          this.data = _.filter(
            this.data,
            (item) =>
              item.category_id == categoryId &&
              item.type == 2 &&
              item.status == 1
          );
        } else {
          this.data = _.filter(this.data, (item) => item.status == 1);
        }
        _.each(this.data, (item) => {
          item.value = item.id && item.id.toString();
          item.label = item.name;
        });
      
        // let options = JSON.parse(JSON.stringify(this.data));
        this.approversSubCategoryOptions = [...this.data];
      })
      .catch((err) => err);
  }

  onItemSelection(value) {
  
    // this.vendorHeaderList=[];
    // this.vendorOptions=[];

    // this.stationaryTableData=[];
    // this.stationaryApiData=[];
    if (value && value.length) {
      if (!this.stationaryTableHeader.length) {
        // this.stationaryTableHeader=["S.No.","Name","Value","Unit","Cost per unit","Total Cost","Remarks","Vendor"];

        if (this.userRole == "CFO" || this.userRole == "GCFO") {
          this.stationaryTableHeader = [
            "S.No.",
            "Name",
            "Value",
            "Unit",
            "Cost per unit",
            "Total Cost",
            "Remarks",
            "Vendor",
            "Mark Item For Price Review",
          ];
        } else if (
          this.userRole == "IT HEAD 1" ||
          this.userRole == "IT HEAD 2"
        ) {
          this.stationaryTableHeader = [
            "S.No.",
            "Name",
            "Unit",
            "Cost per unit",
            "Total Cost",
            "Remarks",
            "Vendor",
            "Mark for Replacement",
          ];
        } else {
          this.stationaryTableHeader = [
            "S.No.",
            "Name",
            "Value",
            "Unit",
            "Cost per unit",
            "Total Cost",
            "Remarks",
            "Vendor",
          ];
        }
      }

      _.each(this.stationaryApiData, (item, index) => {
        if (item) {
          let itemSelected2 = _.contains(value, item.subcategory);
        

          if (!itemSelected2) {
            this.stationaryTableData.splice(index, 1);
            this.stationaryApiData.splice(index, 1);
            this.vendorOptions.splice(index, 1);
            return false;
          }
        }
      });

      this.stationaryTotalValue = this.stationaryTableData.reduce(
        (s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]),
        0
      );
      // if(i<this.stationaryTableData.length){
      for (let j = 0; j < this.stationaryTableData.length; j++) {
        this.stationaryTableData[j]["1S.No."] = j + 1;
      }
      // }

      _.each(value, (item, index) => {
        // let option=_.filter(this.vendorOrgOptions,item2=>{
        //   return item2.subcategory_id==item
        // });
        // this.vendorOptions.push(option);
        // let prefer=_.findWhere(option, {preferred:1}).value;
        // console.log("options vendor iss",option);
        // console.log("vendorOptions vendor iss",this.vendorOptions);

        if (this.stationaryApiData.length) {
          let itemSelected = _.findWhere(this.stationaryApiData, {
            subcategory: item,
          });
        
          if (!itemSelected) {
            let obj3 = {};
            let obj = _.findWhere(this.approversSubCategoryOptions, {
              value: item,
            });
        
            obj3["1S.No."] = this.stationaryTableData.length + 1;
            // obj3["2Name"]=obj.name;
            if (obj.configuration) obj3["2Name"] = obj.name;
            else obj3["22Name"] = obj.name;

            // obj3["33Configuration"]=obj.configuration;
            obj3["ShowPo1"] = item.po_required;
            obj3["3Value"] = obj.price;
            obj3["84Remarks"] = "";
            obj3["5Unit"] = "1";
            obj3["6Cost Per Unit"] = obj.price;
            obj3["7Total Cost"] = obj.price ? obj.price : 0;

            let option = [];
            if (this.isInfraSubCatVendor) {
              option = _.filter(this.vendorInfraOrgOptions, (item2) => {
                return item2.id == item;
              });
            } else {
              console.log(this.vendorOrgOptions, "rvtvtv trvtrv trvtrv tvtrv ");
              option = _.filter(this.vendorOrgOptions, (item2) => {
                return item2.id == item;
              });
            }

            // let option=_.filter(this.vendorOrgOptions,item2=>{
            //   return item2.id==item
            // });
            let vendorarr = [];
            if (option && option.length) {
              if (option[0].vendor1) {
                let vendorobj = {};
                // vendorobj["id"]=item.id;
                vendorobj["label"] = option[0].vendor1name;
                vendorobj["value"] =
                  option[0].vendor1 && option[0].vendor1.toString();
                vendorarr.push(vendorobj);
               
              }
              if (option[0].vendor2) {
                let vendorobj = {};
                // vendorobj["id"]=item.id;
                vendorobj["label"] = option[0].vendor2name;
                vendorobj["value"] =
                  option[0].vendor2 && option[0].vendor2.toString();
                vendorarr.push(vendorobj);
              }
              if (option[0].vendor3) {
                let vendorobj = {};
                // vendorobj["id"]=item.id;
                vendorobj["label"] = option[0].vendor3name;
                vendorobj["value"] =
                  option[0].vendor3 && option[0].vendor3.toString();
                vendorarr.push(vendorobj);
              }

              this.vendorOptions.push(vendorarr);
              // this.vendorHeaderList=[];
              if (this.vendorOptions && this.vendorOptions.length) {
                _.each(this.vendorOptions, (itemVen) => {
                  if (itemVen && itemVen.length) {
                    _.each(itemVen, (itemdata) => {
                      if (
                        this.vendorHeaderList &&
                        this.vendorHeaderList.length
                      ) {
                        let itemobj = _.findWhere(this.vendorHeaderList, {
                          value: itemdata.value,
                        });
                        if (_.isEmpty(itemobj)) {
                          this.vendorHeaderList.push(itemdata);
                        }
                      } else {
                        this.vendorHeaderList.push(itemdata);
                      }
                    });
                  }
                });
              }
            } else {
              this.vendorOptions.push(vendorarr);
            }

            obj3["8Vendor"] =
              vendorarr &&
              vendorarr[0] &&
              vendorarr[0].value &&
              vendorarr[0].value.toString();

            // obj3["8Vendor"]="1";

            // console.log("price iss iss3",obj.price);
            if (this.userRole == "CFO" || this.userRole == "GCFO")
              obj3["expensive"] = obj3["expensive"] ? true : false;
            if (this.userRole == "IT HEAD 1" || this.userRole == "IT HEAD 2") {
              obj3["replacement"] = obj3["replacement"] ? true : false;
              this.isMarked.push(!obj["replacement"]);
            }
            obj3["id"] = vendorarr[0]?.id || null;

            this.stationaryTableData.push(obj3);
           
            this.stationaryTotalValue = this.stationaryTableData.reduce(
              (s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]),
              0
            );

            let obj2 = {
              subcategory: obj.id.toString(),
              value: obj.price,
              unit: "1",
              remarks: "",
              configuration: obj.configuration,
              vendor:
                vendorarr &&
                vendorarr[0] &&
                vendorarr[0].value &&
                vendorarr[0].value.toString(),
            };
            this.stationaryApiData.push(obj2);
          }
        } else {
          let obj3 = {};
          let obj = _.findWhere(this.approversSubCategoryOptions, {
            value: item,
          });
        
          obj3["1S.No."] = this.stationaryTableData.length + 1;
          // obj3["2Name"]=obj.name;
          if (obj.configuration) obj3["2Name"] = obj.name;
          else obj3["22Name"] = obj.name;
          // obj3["33Configuration"]=obj.configuration;
          obj3["3Value"] = obj.price;

          obj3["ShowPo1"] = obj.po_required;

          obj3["84Remarks"] = "";
          obj3["5Unit"] = "1";
          obj3["6Cost Per Unit"] = obj.price;
          obj3["7Total Cost"] = obj.price ? obj.price : 0;

          let option = [];
          if (this.isInfraSubCatVendor) {
            option = _.filter(this.vendorInfraOrgOptions, (item2) => {
              return item2.id == item;
            });
          } else {
            option = _.filter(this.vendorOrgOptions, (item2) => {
              return item2.id == item;
            });
          }

          // let option=_.filter(this.vendorOrgOptions,item2=>{
          //   return item2.id==item
          // });
          let vendorarr = [];
          if (option && option.length) {
            if (option[0].vendor1) {
              let vendorobj = {};
              // vendorobj["id"]=item.id;
              vendorobj["label"] = option[0].vendor1name;
              vendorobj["value"] =
                option[0].vendor1 && option[0].vendor1.toString();
              vendorarr.push(vendorobj);
            }
            if (option[0].vendor2) {
              let vendorobj = {};
              // vendorobj["id"]=item.id;
              vendorobj["label"] = option[0].vendor2name;
              vendorobj["value"] =
                option[0].vendor2 && option[0].vendor2.toString();
              vendorarr.push(vendorobj);
            }
            if (option[0].vendor3) {
              let vendorobj = {};
              // vendorobj["id"]=item.id;
              vendorobj["label"] = option[0].vendor3name;
              vendorobj["value"] =
                option[0].vendor3 && option[0].vendor3.toString();
              vendorarr.push(vendorobj);
            }

            this.vendorOptions.push(vendorarr);
            // this.vendorHeaderList=[];
            if (this.vendorOptions && this.vendorOptions.length) {
              _.each(this.vendorOptions, (itemVen) => {
                if (itemVen && itemVen.length) {
                  _.each(itemVen, (itemdata) => {
                    if (this.vendorHeaderList && this.vendorHeaderList.length) {
                      let itemobj = _.findWhere(this.vendorHeaderList, {
                        value: itemdata.value,
                      });
                      if (_.isEmpty(itemobj)) {
                        this.vendorHeaderList.push(itemdata);
                      }
                    } else {
                      this.vendorHeaderList.push(itemdata);
                    }
                  });
                }
              });
            }
          } else {
            this.vendorOptions.push(vendorarr);
          }

          obj3["8Vendor"] =
            vendorarr &&
            vendorarr[0] &&
            vendorarr[0].value &&
            vendorarr[0].value.toString();

          // obj3["8Vendor"]="1";
          // console.log("price iss iss3",obj.price);
          if (this.userRole == "CFO" || this.userRole == "GCFO")
            obj3["expensive"] = obj3["expensive"] ? true : false;
          if (this.userRole == "IT HEAD 1" || this.userRole == "IT HEAD 2") {
            obj3["replacement"] = obj3["replacement"] ? true : false;
            this.isMarked.push(!obj3["replacement"]);
          }
          obj3["id"] = vendorarr[0]?.id || null;

          this.stationaryTableData.push(obj3);
          
          this.stationaryTotalValue = this.stationaryTableData.reduce(
            (s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]),
            0
          );

          let obj2 = {
            subcategory: obj.id.toString(),
            value: obj.price,
            unit: "1",
            remarks: "",
            configuration: obj.configuration,
            vendor:
              vendorarr &&
              vendorarr[0] &&
              vendorarr[0].value &&
              vendorarr[0].value.toString(),
            po_required: obj.po_required,
            asset_tracking_required : obj.asset_tracking_required
          };
          this.stationaryApiData.push(obj2);
        }
      });
    } else {
      this.stationaryTableData = [];
      this.stationaryApiData = [];
      // this.vendorOptions=[];
    }
  }

  onLevelClick(i, level) {
    this.createStationaryData = false;
    if (this.pendingStationary && i == 1) {
      this.stationaryApiData = [];
      this.stationaryTableData = [];
      this.getMasterData("stationary");
    }
    this.approver = this.arrowData[i].approver;
    this.currentArrow = i;
  }
  getMasterDropdown(master) {
    return new Promise((resolve, reject) => {
      this.masterService
        .getMaster(master)
        .then((res: any) => {
          resolve(res);
         
        })
        .catch((err) => {
          reject();
        });
    });
  }
  ngAfterViewInit() {
   
    this.dropdownForm.newForm.controls["category"].valueChanges.subscribe(
      (val) => {
        if (val) {
          let categorySel = _.findWhere(this.categoryOptions, {
            value: this.dropdownForm.newForm.controls["category"].value,
          }).label;
          this.dropdownForm.newForm.controls["sub_category"].disable();
          this.dropdownForm.newForm.controls["bu_id"].disable();

         

          if (categorySel == "New Recruit") {
            this.dropdownForm.newForm.controls[
              "sub_category"
            ].clearValidators();
            this.dropdownForm.newForm.controls[
              "sub_category"
            ].updateValueAndValidity();

            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "sub_category",
              })
            ].hideField = true;

            this.dropdownForm.newForm.controls["bu_id"].setValidators([
              Validators.required,
            ]);
            this.dropdownForm.newForm.controls["new_joiners_name"].setValidators([
              Validators.required,
            ]);
            this.dropdownForm.newForm.controls["joining_date"].setValidators([
              Validators.required,
            ]);
            this.dropdownForm.newForm.controls["new_joiner_company"].setValidators([
              Validators.required,
            ]);
            this.dropdownForm.newForm.controls["recruit_department"].setValidators([
              Validators.required,
            ]);
            this.dropdownForm.newForm.controls[
              "bu_id"
            ].updateValueAndValidity();
        
            this.dropdownForm.newForm.controls["license_project"].clearValidators();
            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "bu_id",
              })
            ].hideField = false;
            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "new_joiners_name",
              })
            ].hideField = false;
            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "joining_date",
              })
            ].hideField = false;
            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "new_joiner_company",
              })
            ].hideField = false;
            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "recruit_department",
              })
            ].hideField = false;
            // this.formFieldDropdownArray[
            //   _.findIndex(this.formFieldDropdownArray, {
            //     control_name: "license_project",
            //   })
            // ].hideField = true;
            // this.formFieldDropdownArray[
            //   _.findIndex(this.formFieldDropdownArray, {
            //     control_name: "license_company",
            //   })
            // ].hideField = true;
            this.getMasterDropdown('company').then(data => {
              data = _.filter(data, item => {
                return item.status == 1
              });
             
              let options = JSON.parse(JSON.stringify(data));
              // console.log(this.companyOptions, 'company')
              let indexCompany = _.findIndex(this.formFieldDropdownArray, { control_name: 'company' });
              this.formFieldDropdownArray[
                _.findIndex(this.formFieldDropdownArray, {
                  control_name: "new_joiner_company",
                })
              ].options = options;
            })
            this.dropdownForm.newForm.controls["bu_id"].enable();
            this.dropdownForm.newForm.controls["new_joiners_name"].enable();
            this.dropdownForm.newForm.controls["joining_date"].enable();
            this.dropdownForm.newForm.controls["new_joiner_company"].enable();
            this.dropdownForm.newForm.controls["recruit_department"].enable();
          }
          // else if  (categorySel == "License") {
          //   this.dropdownForm.newForm.controls[
          //     "sub_category"
          //   ].clearValidators();
          //   this.dropdownForm.newForm.controls[
          //     "sub_category"
          //   ].updateValueAndValidity();
          //   this.dropdownForm.newForm.controls["license_company"].setValidators([
          //     Validators.required,
          //   ]);
          //   this.dropdownForm.newForm.controls["license_project"].setValidators([
          //     Validators.required,
          //   ]);
          //   this.formFieldDropdownArray[
          //     _.findIndex(this.formFieldDropdownArray, {
          //       control_name: "bu_id",
          //     })
          //   ].hideField = true;
          //   this.formFieldDropdownArray[
          //     _.findIndex(this.formFieldDropdownArray, {
          //       control_name: "new_joiners_name",
          //     })
          //   ].hideField = true;
          //   this.formFieldDropdownArray[
          //     _.findIndex(this.formFieldDropdownArray, {
          //       control_name: "joining_date",
          //     })
          //   ].hideField = true;
          //   this.formFieldDropdownArray[
          //     _.findIndex(this.formFieldDropdownArray, {
          //       control_name: "new_joiner_company",
          //     })
          //   ].hideField = true;
          //   this.formFieldDropdownArray[
          //     _.findIndex(this.formFieldDropdownArray, {
          //       control_name: "recruit_department",
          //     })
          //   ].hideField = true;
          //   this.formFieldDropdownArray[
          //     _.findIndex(this.formFieldDropdownArray, {
          //       control_name: "license_project",
          //     })
          //   ].hideField = false;
          //   this.formFieldDropdownArray[
          //     _.findIndex(this.formFieldDropdownArray, {
          //       control_name: "license_company",
          //     })
          //   ].hideField = false;
          //   this.dropdownForm.newForm.controls[
          //     "new_joiners_name"
          //   ].clearValidators();
          //   this.dropdownForm.newForm.controls[
          //     "joining_date"
          //   ].clearValidators();
          //   this.dropdownForm.newForm.controls[
          //     "new_joiner_company"
          //   ].clearValidators();
          //   this.dropdownForm.newForm.controls[
          //     "recruit_department"
          //   ].clearValidators();
          //   this.getMasterDropdown('company').then(data => {
          //     data = _.filter(data, item => {
          //       return item.status == 1
          //     });
          //     console.log(data , 'dataCheckcompany')
          //     let options = JSON.parse(JSON.stringify(data));
          //     // console.log(this.companyOptions, 'company')
          //     let indexCompany = _.findIndex(this.formFieldDropdownArray, { control_name: 'licence_company' });
          //     this.formFieldDropdownArray[
          //       _.findIndex(this.formFieldDropdownArray, {
          //         control_name: "license_company",
          //       })
          //     ].options = options;
          //   })
          //   this.getMasterDropdown('project').then(data => {
          //     data = _.filter(data, item => {
          //       return item.status == 1
          //     });
          //     console.log(data , 'dataCheckcompany')
          //     let options = JSON.parse(JSON.stringify(data));
          //     // console.log(this.companyOptions, 'company')
          //     let indexCompany = _.findIndex(this.formFieldDropdownArray, { control_name: 'license_project' });
          //     this.formFieldDropdownArray[
          //       _.findIndex(this.formFieldDropdownArray, {
          //         control_name: "license_project",
          //       })
          //     ].options = options;
          //   })
          //   this.dropdownForm.newForm.controls["new_joiners_name"].disable();
          //   this.dropdownForm.newForm.controls["joining_date"].disable();
          //   this.dropdownForm.newForm.controls["new_joiner_company"].disable();
          //   this.dropdownForm.newForm.controls["recruit_department"].disable();
          //   this.dropdownForm.newForm.controls["sub_category"].setValidators([
          //     Validators.required,
          //   ]);
          //   this.dropdownForm.newForm.controls[
          //     "sub_category"
          //   ].updateValueAndValidity();

          //   this.formFieldDropdownArray[
          //     _.findIndex(this.formFieldDropdownArray, {
          //       control_name: "sub_category",
          //     })
          //   ].hideField = false;

          //   this.getDropdownData("sub_category", val);
          //   this.dropdownForm.newForm.controls["sub_category"].enable();
          // }
          
          else {
            
            this.dropdownForm.newForm.controls["license_project"].clearValidators();
            this.dropdownForm.newForm.controls[
              "license_project"
            ].updateValueAndValidity();
     
           
            this.dropdownForm.newForm.controls[
              "sub_category"
            ].clearValidators();
            this.dropdownForm.newForm.controls[
              "sub_category"
            ].updateValueAndValidity();

            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "bu_id",
              })
            ].hideField = true;
            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "new_joiners_name",
              })
            ].hideField = true;
            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "joining_date",
              })
            ].hideField = true;
            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "license_project",
              })
            ].hideField = true;
        
           
            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "new_joiner_company",
              })
            ].hideField = true;
            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "recruit_department",
              })
            ].hideField = true;
            // if(categorySel == "License"){
            //   console.log('checkLicense')
             
            //   this.formFieldDropdownArray[
            //     _.findIndex(this.formFieldDropdownArray, {
            //       control_name: "license_project",
            //     })
            //   ].hideField = false;
            //   this.dropdownForm.newForm.controls["license_project"].setValidators([Validators.required]);
             
            //   this.dropdownForm.newForm.controls["license_project"].enable();
            
          
            //   this.getMasterDropdown('project').then(data => {
            //     data = _.filter(data, item => {
            //       return item.status == 1
            //     });
            //     console.log(data , 'dataCheckcompany')
            //     let options = JSON.parse(JSON.stringify(data));
            //     // console.log(this.companyOptions, 'company')
            //     let indexCompany = _.findIndex(this.formFieldDropdownArray, { control_name: 'license_project' });
            //     this.formFieldDropdownArray[
            //       _.findIndex(this.formFieldDropdownArray, {
            //         control_name: "license_project",
            //       })
            //     ].options = options;
            //   })

            // }
       
            this.dropdownForm.newForm.controls["new_joiners_name"].disable();
            this.dropdownForm.newForm.controls["joining_date"].disable();
            this.dropdownForm.newForm.controls["new_joiner_company"].disable();
            this.dropdownForm.newForm.controls["recruit_department"].disable();
            this.dropdownForm.newForm.controls["sub_category"].setValidators([
              Validators.required,
            ]);
            this.dropdownForm.newForm.controls[
              "sub_category"
            ].updateValueAndValidity();

            this.formFieldDropdownArray[
              _.findIndex(this.formFieldDropdownArray, {
                control_name: "sub_category",
              })
            ].hideField = false;

            this.getDropdownData("sub_category", val);
            this.dropdownForm.newForm.controls["sub_category"].enable();
          
          }
        } else {
          this.formFieldDropdownArray[
            _.findIndex(this.formFieldDropdownArray, { control_name: "bu_id" })
          ].hideField = true;
          this.dropdownForm.newForm.controls["sub_category"].disable();
        }
      }
    );
    this.dropdownForm.newForm.controls["sub_category"].valueChanges.subscribe(
      (val) => {
        if (val) {
          if (!this.maxHeaderLevel) {
            let level = _.findWhere(this.sub_categoryOptions, {
              value: val,
            }).level;
            if (level && level == 2) {
              this.headerData = this.orgHeaderData;
            } else {
              let data = this.orgHeaderData[0];
              if (data) {
                this.headerData = data.split(",");
              }
            }
          }
        }
      }
    );
  }

  getDropdownData(masterType, type?) {
    let obj = {};
    if (masterType == "category") {
      obj = { masterType: masterType };
    } else if (masterType == "sub_category") {
      obj = { masterType: masterType, category: type };
    } else if (masterType == "masterdata" && type == "location") {
      if (this.locationOptions.length) {
        return;
      }
      obj = { masterType: masterType, mastercode: type };
    } else if (masterType == "subvendormapping") {
      obj = { masterType: masterType };
    } else if (masterType == "project") {
      obj = { masterType: masterType };
    } else if (masterType == "vendor") obj = { masterType: masterType };

    return new Promise((resolve, reject) => {
      this.globalService
        .getRequest("procurement/getDropdownData", obj)
        .subscribe(
          (response: any) => {
            if (response && response.sc == 1) {
              // this.ngxService.stop();

              _.each(response.result, (item) => {
                item.value = item.id && item.id.toString();
                item.label =
                  masterType == "subvendormapping"
                    ? item.vendor_name
                    : masterType == "masterdata"
                    ? item.master_value
                    : masterType == "sub_category"
                    ? item.name +
                      " (" +
                      (item.type == 2 ? "Non Standard" : "Standard") +
                      ")"
                    : item.name;
              });
              let options = JSON.parse(JSON.stringify(response.result));

              // if(masterType=="subvendormapping"){
              //   this.vendorOrgOptions=[...options];
              //   return;
              // }

              if (masterType == "vendor") {
                this.vendorList = JSON.parse(JSON.stringify(response.result));
              
                return;
              }

              if (masterType == "project") {
                this.projectOptions = [...options];
                // if(this.projectOptions.length)
                // this.optionsAvailable.next(this.projectOptions.length)
                return;
              }

              if (masterType == "category") {
                if (this.showRaiseRequest) {
                  options = _.filter(options, (item) => {
                    return !item.label.toLowerCase().startsWith("ou");
                  });
                }

                this.categoryOptions = [...options];
              } else if (masterType == "sub_category") {
               

                this.sub_categoryOptions = [...options];
              }

              if (masterType == "masterdata" && type == "location") {
                this.formFieldDropdownArray[
                  _.findIndex(this.formFieldDropdownArray, {
                    control_name: "location",
                  })
                ].options = options;
                this.locationOptions = [...options];
              } else {
               

                this.formFieldDropdownArray[
                  _.findIndex(this.formFieldDropdownArray, {
                    control_name: masterType,
                  })
                ].options = options;
              }
            }
            // resolve();
          },
          (error: any) => {
            reject();
          }
        );
    });
  }

  raiseProcurement() {
    
    if (this.dropdownForm && this.dropdownForm.newForm.valid) {
      if (this.typeRaiseRequest && this.apiData.length) {
        let categorySel = _.findWhere(this.categoryOptions, {
          value: this.dropdownForm.newForm.controls["category"].value,
        });
        if (categorySel.label == "New Recruit") {
          this.toasterService.showToaster(
            "error",
            "Items of different types cannot be clubbed together."
          );
          return;
        }
        let subtype = _.findWhere(this.sub_categoryOptions, {
          value: this.dropdownForm.newForm.controls["sub_category"].value,
        }).type;
        if (subtype != this.typeRaiseRequest) {
          this.toasterService.showToaster(
            "error",
            "Items of different types cannot be clubbed together."
          );
          return;
        } else if (
          categorySel.initial_approver != this.apiData[0].initial_approver
        ) {
          this.toasterService.showToaster(
            "error",
            "Initial Approver are different thus items cannot be clubbed together."
          );
          return;
        }
      }
      this.isInfraSelected = false;
      this.requestRaised = true;
      this.dropdownForm.isFormInvalid = false;
      let subCatSel = this.dropdownForm.newForm.controls["sub_category"].value;
    
      if (subCatSel)
        this.typeRaiseRequest = _.findWhere(this.sub_categoryOptions, {
          value: this.dropdownForm.newForm.controls["sub_category"].value,
        }).type;
      else this.typeRaiseRequest = 2;

      if (!this.maxHeaderLevel) {
        let categorySel = _.findWhere(this.categoryOptions, {
          value: this.dropdownForm.newForm.controls["category"].value,
        });
        if (categorySel.label != "New Recruit") {
          let level = _.findWhere(this.sub_categoryOptions, {
            value: this.dropdownForm.newForm.controls["sub_category"].value,
          }).level;
          if (level && level == 2) {
            this.headerData = this.orgHeaderData;
            this.maxHeaderLevel = true;
          } else {
            let data = this.orgHeaderData[0];
            if (data) {
              this.headerData = data.split(",");
            }
          }
        }
      }

      if (this.typeRaiseRequest == 1) {
        if (this.apiData.length) {
          let duplicateSubCat = _.findWhere(this.apiData, {
            subcategory:
              this.dropdownForm.newForm.controls["sub_category"].value,
          });

          if (duplicateSubCat) {
            this.toasterService.showToaster(
              "error",
              "Not allowed to add sub category which is already choosen."
            );
            return;
          }
        }
        this.dropdownForm.newForm.controls["location"].disable();
        this.dropdownForm.newForm.controls["category"].disable();
        this.showTotalCostRow = true;
        if (!this.tableHeader.length) {
          if (this.userRole == "CFO" || this.userRole == "GCFO") {
            this.tableHeader = [
              "S.No.",
              "Category",
              "Sub Category",
              "Value",
              "Unit",
              "Total Cost",
              "Mark Item For Price Review",
            ];
          } else if (
            this.userRole == "IT HEAD 1" ||
            this.userRole == "IT HEAD 2"
          ) {
            this.tableHeader = [
              "S.No.",
              "Category",
              "Sub Category",
              "Value",
              "Unit",
              "Total Cost",
              "Mark for Replacement",
            ];
          } else {
            this.tableHeader = [
              "S.No.",
              "Category",
              "Sub Category",
              "Value",
              "Unit",
              "Total Cost",
            ];
          }
        }
        // this.tableHeader=["S.No.","Category","Sub Category","Value","Unit","Total Cost"];
        let obj = {};
        let categorySel = _.findWhere(this.categoryOptions, {
          value: this.dropdownForm.newForm.controls["category"].value,
        });
        let sub_categorySel = _.findWhere(this.sub_categoryOptions, {
          value: this.dropdownForm.newForm.controls["sub_category"].value,
        });
        obj["1S.No."] = this.tableData.length + 1;
        obj["2Category"] = categorySel.label;
        if (sub_categorySel.configuration)
          obj["3Sub Category"] = sub_categorySel.label;
        else obj["33Sub Category"] = sub_categorySel.label;

        // obj["44Config"]=sub_categorySel.configuration;
        obj["4Value"] = sub_categorySel.price;
        obj["5Unit"] = "1";
        obj["6Total Cost"] = sub_categorySel.price ? sub_categorySel.price : 0;

        if (this.userRole == "CFO" || this.userRole == "GCFO")
          obj["expensive"] = obj["expensive"] ? true : false;

        if (this.userRole == "IT HEAD 1" || this.userRole == "IT HEAD 2") {
          obj["replacement"] = obj["replacement"] ? true : false;
          this.isMarked.push(!obj["replacement"]);
        }

        this.tableData.push(obj);
       
        this.totalValue = this.tableData.reduce(
          (s, f) => s + f["6Total Cost"],
          0
        );
      
        let obj2 = {
          subcategory: this.dropdownForm.newForm.controls["sub_category"].value,
          category: this.dropdownForm.newForm.controls["category"].value,
          value: sub_categorySel.price,
          unit: "1",
          level: sub_categorySel.level,
          configuration: sub_categorySel.configuration,
          initial_approver: categorySel.initial_approver,
          vendor: sub_categorySel.vendor1,
          po_required: sub_categorySel.po_required,
          asset_tracking_required : sub_categorySel.asset_tracking_required
        };
        this.apiData.push(obj2);
      
      
      
      } else {
        // let categorySel=_.findWhere(this.categoryOptions, {value:(this.dropdownForm.newForm.controls['category'].value)}).label;
        this.showTotalCostRow = false;

        this.dropdownForm.newForm.controls["location"].disable();
        this.dropdownForm.newForm.controls["category"].disable();
        this.isInfraSelected = true;
        this.tableHeader = [];
        this.tableData = [];
        this.apiData = [];

        this.hideAddBtn = true;
      }
    } else {
      this.dropdownForm.isFormInvalid = true;
    }
   
    let obj: { 
      data: any;
      type: any;
      category: any;
      subcategory: any;
      bu_id?: any; // Make BuId an optional property
    } = {
      data: this.apiData,
      type: this.typeRaiseRequest ? this.typeRaiseRequest : 2,
      category: this.dropdownForm.newForm.controls["category"].value,
      subcategory: this.dropdownForm.newForm.controls["sub_category"].value,
      };
    if((this.typeRaiseRequest != 1) && (!this.dropdownForm.newForm.controls["bu_id"].value)) {
      obj.bu_id = null
    }
    if ( this.typeRaiseRequest != 1 && this.dropdownForm.newForm.controls["bu_id"].value) {
      obj.bu_id = this.dropdownForm.newForm.controls["bu_id"].value,
      obj.subcategory = null;
    }
 
    //   this.approvarData = [
    //     {
    //         "Business Approval": [
    //             {
    //                 "id": 18,
    //                 "level": 0,
    //                 "approvar_value": "PRE HOD",
    //                 "approvar_name": "Admin (admin@dlf.in)"
    //             }
    //         ],
    //         "Cost Approval": [
    //             {
    //                 "id": 3,
    //                 "level": 5,
    //                 "approvar_value": "COST ADMIN 1",
    //                 "approvar_name": "Ram Krishna (yadav-ramkrishna@dlf.in)"
    //             }
    //         ],
    //         "IT Approval": [
    //             {
    //                 "id": 16,
    //                 "level": 7,
    //                 "approvar_value": "IT HEAD 1",
    //                 "approvar_name": "Admin (admin@dlf.in)"
    //             },
    //             {
    //                 "id": 17,
    //                 "level": 8,
    //                 "approvar_value": "IT HEAD 2",
    //                 "approvar_name": "Admin (admin@dlf.in)"
    //             },
    //             {
    //                 "id": 4,
    //                 "level": 9,
    //                 "approvar_value": "IT HEAD 3",
    //                 "approvar_name": "Admin (admin@dlf.in)"
    //             }
    //         ]
    //     }
    // ];
    //console.log("result0", this.approvarData);
    if (this.typeRaiseRequest != 1) {
      this.showDisclaimerData = true;
    } else {
      this.showDisclaimerData = false;
    }
    if (this.typeRaiseRequest == 1){
      this.globalService.getRequest('procurement/getApprovalPreviewStandard', obj ).subscribe(
        (response: any) => {
        //console.log("result1", response.result);
        this.approvarData = response.result;
      // this.approvarData =  [
      //     {
      //         "Business Approval": [
      //             {
      //                 "id": 18,
      //                 "level": 0,
      //                 "approvar_value": "PRE HOD",
      //                 "approvar_name": "Admin (admin@dlf.in)"
      //             },
      //             {
      //               "id": 18,
      //               "level": 0,
      //               "approvar_value": "PRE HOD",
      //               "approvar_name": "Admin (admin@dlf.in)"
      //           },
                
      //         ],
      //         "Cost Approval": [
      //             {
      //            "approvar_name" : "Cost Related Approval"
      //             }
      //         ],
      //         "IT Approval": [
      //        {
      //         "approvar_name" : "It Related Approval"
      //        }
      //         ]
      //     }
      // ],
        //console.log("result2", this.approvarData);
        this.approversHeadings = Object.keys(this.approvarData[0]);
        //console.log("appHeading", this.approversHeadings);
        } ) 
    }
    if(this.typeRaiseRequest != 1) {
    this.globalService.getRequest('procurement//getApprovalPreviewNonStandard', obj ).subscribe(
      (response: any) => {
      
      this.approvarData = response.result;
    //   this.approvarData =  [
    //     {
    //       "Cost Approval": [
    //         {
    //           "id": 18,
    //           "level": 0,
    //           "approvar_value": "PRE HOD",
    //           "approvar_name": "Admin (admin@dlf.in)"
    //       },
    //       {
    //         "id": 18,
    //         "level": 0,
    //         "approvar_value": "PRE HOD",
    //         "approvar_name": "Admin (admin@dlf.in)"
    //     }
    //     ],
    //     "User Approval": [
    //       {
    //      "approvar_name" : "Your Approval"
    //       }
    //   ],
    //         "Business Approval": [ 
    //             {
    //                 "id": 18,
    //                 "level": 0,
    //                 "approvar_value": "PRE HOD",
    //                 "approvar_name": "Admin (admin@dlf.in)"
    //             },
    //             {
    //               "id": 18,
    //               "level": 0,
    //               "approvar_value": "PRE HOD",
    //               "approvar_name": "Admin (admin@dlf.in)"
    //           },
    //           {
    //             "id": 18,
    //             "level": 0,
    //             "approvar_value": "PRE HOD",
    //             "approvar_name": "Admin (admin@dlf.in)"
    //         },
    //         {
    //           "id": 18,
    //           "level": 0,
    //           "approvar_value": "PRE HOD",
    //           "approvar_name": "Devender Paliw(paliwal-devendra@dlf.in)"
    //       }
          

    //         ],
          
    //         "IT Approval": [
    //        {
    //         "approvar_name" : "It Related Approval"
    //        }
    //         ]
    //     }
    // ],
      this.approversHeadings = Object.keys(this.approvarData[0]);
      } )
    }
  

      //this.approversHeadings = Object.keys(this.approvarData[0]);
         
    
  }

  viewStationaryConfiguration(index) {
    this.subCatConfiguration = this.stationaryApiData[index].configuration;
    // this.subCatConfiguration=config && config.replace(/<[^>]*>?/gm, '');
    if (this.subCatConfiguration) this.configurationDisplay = true;
    else
      return this.toasterService.showToaster(
        "error",
        "No configuration available"
      );
  }

  viewConfiguration(index) {
    this.subCatConfiguration = this.apiData[index].configuration;

    // this.subCatConfiguration=config && config.replace(/<[^>]*>?/gm, '');

    if (this.subCatConfiguration) this.configurationDisplay = true;
    else
      return this.toasterService.showToaster(
        "error",
        "No configuration available"
      );
  }

  onsendpodetail(event) {
   
    this.globalService
      .getRequestWithParams("po/item-detail", {
        subcategory_id: this.apiData[0].subcategory_id,
        header_id: this.apiData[0].header_id,
      })
      .subscribe((res: any) => {
      

        if (res && res.sc == 1 && res.result && res.result.length) {
          _.each(res.result, (item) => {
            item["typename"] = item.type == 1 ? "Standard" : "Non-Standard";
          });
        }

        this.displayPo = true;
        this.poData = res.result[0];
      
        this.poData = _.omit(this.poData);
        for (var key in this.poData) {
          this.poData[key] = this.poData[key] && this.poData[key].toString();
        }
     

        setTimeout(() => {
          this.form.newForm.patchValue(this.poData);
        }, 100);
      });
  }

  onsendpodetail1(event) {
   
    this.globalService
      .getRequestWithParams("po/item-detail", {
        subcategory_id: event.subcategory_id,
        header_id: event.header_id,
      })
      .subscribe((res: any) => {
        console.log(res, "poooooooooo");

        this.displayPo = true;
        this.poData = res.result[0];
       
        this.poData = _.omit(this.poData);
        for (var key in this.poData1) {
          this.poData[key] = this.poData[key] && this.poData[key].toString();
        }
        console.log(event.rowData, this.form, "hhhhh");

        setTimeout(() => {
          this.form.newForm.patchValue(this.poData);
        }, 100);
      });
  }

  // this.router.navigate([`/po/po-details/` ,event.rowData ]);
  // console.log(event.rowData,'rowwwwwwdata')

  number: any;

  isPoRemarkRequired: boolean = false;
  onSendpodetailpo(event) {
    if (this.form && this.form.newForm && this.form.newForm.valid) {
      let obj = this.form.newForm && this.form.newForm.value;
    

      this.sweetAlert
        .confirm(`Are you sure you want to Send this request?`)
        .then((value) => {
         
          this.globalService
            .putRequest("po/save-detail", {
              subcategory_id: this.poData.subcategory_id.toString(),
              header_id: this.poData.id.toString(),
              number: obj.number,
              date: obj.date,
            })
            .subscribe((response: any) => {
              if (response && response.sc == 1) {
                this.displayPo = false;
                this.toasterService.showToaster(
                  "success",
                  "PO added successfully"
                );
                // this.router.navigate([`/po/`]);
                // window.location.reload();
                // resolve();
              }
            });
        });
    } else {
      this.form.isFormInvalid = true;
    }
  }

  onInputChangeName(event, value, index, key) {
    this.tableData[index][key] = value;
    // this.apiData[index].description=value;
 
  }

  onStationaryInputChangeName(event, value, index, key) {
    if (key == "5Unit") {
      this.stationaryApiData[index].unit = value;
      // console.log("iss",value,index,key);
      var regex = new RegExp(/^[0-9]*$/);
      if (event && event.inputType && event.inputType == "insertFromPaste") {
        if (!regex.test(value)) {
          event.target.value = "";
          return false;
        }
      }

      if (!regex.test(value)) {
        event.target.value = "";
        return false;
      }

      let price = this.stationaryTableData[index]["6Cost Per Unit"];
      this.stationaryTableData[index]["7Total Cost"] =
        parseFloat(price) * parseFloat(value);
      this.stationaryTotalValue = this.stationaryTableData.reduce(
        (s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]),
        0
      );
      this.stationaryTableData[index][key] = value;
    } else if (key == "6Cost Per Unit") {
      this.stationaryApiData[index].value = value;
      // console.log("iss",value,index,key);
      var regex = new RegExp(/^[0-9]*$/);
      if (event && event.inputType && event.inputType == "insertFromPaste") {
        if (!regex.test(value)) {
          event.target.value = "";
          return false;
        }
      }

      if (!regex.test(value)) {
        event.target.value = "";
        return false;
      }

      let price = this.stationaryTableData[index]["5Unit"];
      this.stationaryTableData[index]["7Total Cost"] =
        parseFloat(price) * parseFloat(value);
      this.stationaryTotalValue = this.stationaryTableData.reduce(
        (s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]),
        0
      );
      this.stationaryTableData[index][key] = value;
    } else if (key == "84Remarks") {
      this.stationaryApiData[index].remarks = value;
      this.stationaryTableData[index][key] = value;
    }
  }

  ondeliverysubmit(event, value, index, key) {
    
    if (this.isDeliveryRequest && this.firstTimeEntry) {
      this.firstTimeEntry = false;
      this.stationaryApiData = this.stationaryTableData.map((e) => {
        return { ...e };
      });
    }
    
    if (key == "delivery_remark") {
      this.stationaryApiData[index].delivery_remark = value;
      // this.stationaryTableData[index][key] = value;

      console.log(
        this.stationaryApiData,
        "stationafry",
        this.stationaryTableData,
        event,
        index
      );
    } else if (key == "delivered_at") {
      this.stationaryApiData[index].delivered_at = value;
      // this.stationaryTableData[index][key] = value;
      console.log(index, this.stationaryApiData, "date", value);
    } else if (key == "checkbox") {
      this.stationaryApiData[index].checkbox = value;
      // this.stationaryTableData[index][key] = value;
    }

    console.log(this.stationaryApiData, "api data 1");
    // console.log(this.stationaryApiData, 'stationafry', this.stationaryTableData , event  , value )
  }
  toggelCheck(e, data) {}

  onStationaryInputChange(event, value, index, key) {
    // itemdata.key!="4Unit" && itemdata.key!="5Cost Per Unit" && itemdata.key!="7Remarks"
    // if(key=="4Unit"){
    //   this.stationaryApiData[index].unit=value;
    //   // console.log("iss",value,index,key);
    //   if(event && event.inputType && event.inputType=="insertFromPaste"){
    //     event.target.value = "";
    //     return false;
    //   }
    //   var regex = new RegExp(/^[0-9]*$/);
    //   if(!(regex.test(value))) {
    //     event.target.value = event.target.value.slice(0, -1);
    //     return false;
    //   }
    //   let price=this.stationaryTableData[index]["5Cost Per Unit"];
    //   this.stationaryTableData[index]["6Total Cost"]=parseFloat(price)*parseFloat(value);
    //   this.stationaryTotalValue = this.stationaryTableData.reduce((s, f) => parseFloat(s) + parseFloat(f["6Total Cost"]), 0);
    // this.stationaryTableData[index][key]=value;
    // }
  }

  onStationaryKeyPress(event, value, index, key) {
    if (key == "6Cost Per Unit") {
      var regex = new RegExp(/^[0-9]*$/);
      if (event && event.inputType && event.inputType == "insertFromPaste") {
        if (!regex.test(value)) {
          event.target.value = "";
          return false;
        }
      } else if (!regex.test(value)) {
        event.target.value = event.target.value.slice(0, -1);
        return false;
      }
    }
  }

  onKeyPress(event, value, index, key) {
    var regex = new RegExp(/^[0-9]*$/);
    if (event && event.inputType && event.inputType == "insertFromPaste") {
      if (!regex.test(value)) {
        event.target.value = "";
        return false;
      }
    } else if (!regex.test(value)) {
      event.target.value = event.target.value.slice(0, -1);
      return false;
    }
  }

  onInputChange(event, value, index, key) {
    this.apiData[index].unit = value;
    // console.log("iss",value,index,key);
    var regex = new RegExp(/^[0-9]*$/);
    if (event && event.inputType && event.inputType == "insertFromPaste") {
      if (!regex.test(value)) {
        event.target.value = "";
        return false;
      }
    }

    if (!regex.test(value)) {
      event.target.value = "";
      return false;
    }

    let price = this.tableData[index]["4Value"];
    this.tableData[index]["6Total Cost"] =
      parseFloat(price) * parseFloat(value);
    this.totalValue = this.tableData.reduce((s, f) => s + f["6Total Cost"], 0);
    this.tableData[index][key] = value;
    let obj = {
      data : this.apiData,
      type : this.typeRaiseRequest ? this.typeRaiseRequest : 2,
      category :   this.dropdownForm.newForm.controls["category"].value,
      subcategory : this.dropdownForm.newForm.controls["sub_category"].value,
      
      }
    this.globalService.getRequest('procurement/getApprovalPreviewStandard', obj ).subscribe(
      (response: any) => {
       this.approvarData = response.result;
       this.approversHeadings = Object.keys(this.approvarData[0]);
      } )
    
  }

  onStationarySelectFile(event) {
    if (event.target.files && event.target.files[0]) {
      _.each(event.target.files, (eventList) => {
        if (
          this.allowedFormats.indexOf(
            eventList.name
              .split(".")
              [eventList.name.split(".").length - 1].toLowerCase()
          ) > -1
        ) {
          if (eventList.size > 10485760) {
            return this.toasterService.showToaster(
              "error",
              "file size is too large, allowed maximum size is 10 MB."
            );
          } else {
           
            this.stationaryPropertyAttachments.push(eventList);
           
            this.fileDetails =
              this.stationaryPropertyAttachments.length.toString() +
              " file(s) selected";
          }
        } else {
          this.toasterService.showToaster(
            "error",
            `Invalid file format.The allowed file formats are ${this.allowedFormats.toString()}`
          );
          eventList.target.files[0] = null;
        }
      });
    }
  }

  onSelectFile(event) {
    if (event.target.files && event.target.files[0]) {
      _.each(event.target.files, (eventList) => {
        if (
          this.allowedFormats.indexOf(
            eventList.name
              .split(".")
              [eventList.name.split(".").length - 1].toLowerCase()
          ) > -1
        ) {
          if (eventList.size > 10485760) {
            return this.toasterService.showToaster(
              "error",
              "file size is too large, allowed maximum size is 10 MB."
            );
          } else {
        
            this.propertyAttachments.push(eventList);
           
            this.fileDetails =
              this.propertyAttachments.length.toString() + " file(s) selected";
          }
        } else {
          this.toasterService.showToaster(
            "error",
            `Invalid file format.The allowed file formats are ${this.allowedFormats.toString()}`
          );
          eventList.target.files[0] = null;
        }
      });
    }
  }

  stationaryDeleteItem(i) {
    this.stationaryTableData.splice(i, 1);
    this.stationaryApiData.splice(i, 1);
    this.stationaryTotalValue = this.stationaryTableData.reduce(
      (s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]),
      0
    );
    if (i < this.stationaryTableData.length) {
      for (let j = i; j <= this.stationaryTableData.length; j++) {
        this.stationaryTableData[j]["1S.No."] = j + 1;
      }
    }
  }
 onDeleteClick() {
  this.requestRaised=false;
  this.typeRaiseRequest=0; 
  this.dropdownForm.newForm.controls['category'].enable();
   this.dropdownForm.newForm.controls['location'].enable(); 
   this.dropdownForm.newForm.reset();
    this.hideAddBtn= !this.hideAddBtn;
    this.formFieldDropdownArray[
      _.findIndex(this.formFieldDropdownArray, {
        control_name: "bu_id",
      })
    ].hideField = true;
    this.formFieldDropdownArray[
      _.findIndex(this.formFieldDropdownArray, {
        control_name: "new_joiners_name",
      })
    ].hideField = true;
    this.formFieldDropdownArray[
      _.findIndex(this.formFieldDropdownArray, {
        control_name: "joining_date",
      })
    ].hideField = true;
    this.formFieldDropdownArray[
      _.findIndex(this.formFieldDropdownArray, {
        control_name: "new_joiner_company",
      })
    ].hideField = true;
    this.formFieldDropdownArray[
      _.findIndex(this.formFieldDropdownArray, {
        control_name: "recruit_department",
      })
    ].hideField = true;
    this.formFieldDropdownArray[
      _.findIndex(this.formFieldDropdownArray, {
        control_name: "license_project",
      })
    ].hideField = true;
 
    this.dropdownForm.newForm.controls["sub_category"].setValidators([
      Validators.required,
    ]);
    this.dropdownForm.newForm.controls[
      "sub_category"
    ].updateValueAndValidity();

    this.formFieldDropdownArray[
      _.findIndex(this.formFieldDropdownArray, {
        control_name: "sub_category",
      })
    ].hideField = false;
    this.dropdownForm.newForm.controls["sub_category"].enable();
    
 }
  deleteItem(i) {
    this.tableData.splice(i, 1);
    this.apiData.splice(i, 1);
    this.totalValue = this.tableData.reduce((s, f) => s + f["6Total Cost"], 0);

    if (i < this.tableData.length) {
     
      for (let j = i; j < this.tableData.length; j++) {
        this.tableData[j]["1S.No."] = j + 1;
      }
    }
  
    if (this.url == "raise-request" && this.tableData.length == 0) {
      this.maxHeaderLevel = false;
      this.dropdownForm.newForm.controls["category"].enable();
      this.dropdownForm.newForm.controls["location"].enable();
      this.formFieldDropdownArray[
        _.findIndex(this.formFieldDropdownArray, {
          control_name: "license_project",
        })
      ].hideField = true;
   
      this.dropdownForm.newForm.reset();
    
      this.dropdownForm.newForm.controls["license_project"].clearValidators();
      this.requestRaised = false;

    }
    
    let obj = {
      data : this.apiData,
      type : this.typeRaiseRequest ? this.typeRaiseRequest : 2,
      category :   this.dropdownForm.newForm.controls["category"].value,
      subcategory : this.dropdownForm.newForm.controls["sub_category"].value,
      
      }
    this.globalService.getRequest('procurement/getApprovalPreviewStandard', obj ).subscribe(
      (response: any) => {
       this.approvarData = response.result;
       this.approversHeadings = Object.keys(this.approvarData[0]);
      } )
  }

  stationaryRemove(i) {
    if (
      this.stationaryPropertyAttachments &&
      this.stationaryPropertyAttachments.length
    ) {
      this.stationaryPropertyAttachments.splice(i, 1);
      this.stationaryPropertyAttachments.length
        ? (this.fileDetails =
            this.stationaryPropertyAttachments.length.toString() +
            " file(s) selected")
        : (this.fileDetails =
            "Click to upload or Drag your files here for attachments.");
    }
  }

  remove(i) {
    if (this.propertyAttachments && this.propertyAttachments.length) {
      this.propertyAttachments.splice(i, 1);
      this.propertyAttachments.length
        ? (this.fileDetails =
            this.propertyAttachments.length.toString() + " file(s) selected")
        : (this.fileDetails =
            "Click to upload or Drag your files here for attachments.");
    }
  }

  isSuspensionRemarkRequired: boolean = false;
  suspensionRemark: any;
  onSuspendFormSubmit() {
    this.isSuspensionRemarkRequired = false;
    if (!this.suspensionRemark) {
      this.isSuspensionRemarkRequired = true;
      return;
    }
    this.sweetAlert
      .confirm(`Are you sure you want to Suspend this request?`)
      .then((value) => {
        this.apihitting = true;
        return new Promise((resolve, reject) => {
          this.globalService
            .postRequest("procurement/suspend-request", {
              id: this.id,
              remark: this.suspensionRemark,
            })
            .subscribe(
              (response: any) => {
                this.apihitting = false;
                if (response && response.sc == 1) {
                  this.toasterService.showToaster(
                    "success",
                    `Request Suspended successfully.`
                  );
                  this.router.navigate([`/deactivate-request`]);
                }
                // resolve();
              },
              (error: any) => {
                this.apihitting = false;
                reject();
              }
            );
        });
      })
      .catch((value) => {
        this.apihitting = false;
      });
  }

  poNumber: any;
  onPoFormSubmit() {
    this.isSuspensionRemarkRequired = false;

    this.sweetAlert
      .confirm(`Are you sure you want to submit details?`)
      .then((value) => {
        this.apihitting = true;
        return new Promise((resolve, reject) => {
          this.globalService
            .postRequest("/po/save-detail", {
              header_id: this.id,
              date: new Date(),
              subcategory_id: 17569,
            })
            .subscribe(
              (response: any) => {
                this.apihitting = false;
                if (response && response.sc == 1) {
                  this.toasterService.showToaster(
                    "success",
                    `Request Suspended successfully.`
                  );
                  this.router.navigate([`/deactivate-request`]);
                }
                // resolve();
              },
              (error: any) => {
                this.apihitting = false;
                reject();
              }
            );
        });
      })
      .catch((value) => {
        this.apihitting = false;
      });
  }

  onCancelClick() {
    if (this.isSuspendRequest) {
      this.router.navigate([`/deactivate-request`]);
    } else if (this.isDeliveryView) {
      this.router.navigate([`/delivery-confirmation`]); }
      else if (this.isDeliveryRequest) {
        this.router.navigate([`/delivery-confirmation`]);
    } else this.router.navigate([`/procurement`]);
  }
  onCancelClick1() {
    this.displayPo = false;
    this.form && this.form.newForm && this.form.newForm.reset();
  }

  onPoCancelClick() {
    if (this.isPoRequest) this.router.navigate([`/po-request`]);
    else this.router.navigate([`/procurement`]);
  }

  onApproverCancelClick() {
    if (this.isdisplayRequest) this.router.navigate([`/all-request`]);
    else {
      if (this.reviewCompleted) {
        let status = window.btoa(this.currentTabindex.toString());
        this.router.navigate([`/procurement/approve-request/${status}`]);
      } else {
        this.router.navigate([`/procurement/approve-request`]);
      }
    }
  }

  onFormSubmit() {
    this.reasonRequired = false;
    this.employeeNamesRequired = false;
    if (this.reasonOfRequest.trim() == "") {
      this.reasonOfRequest = this.reasonOfRequest.trim();
      this.reasonRequired = true;

      // if(this.employeeNames.trim()=="" && this.showEmployeesField){
      //   this.employeeNames=this.employeeNames.trim();
      //   this.employeeNamesRequired=true;
      // }
      return;
    }

    if (this.typeRaiseRequest == 1) {
      let noUnit = false;
      this.apiData.find((o, i) => {
        if (!o.unit || o.unit == "" || o.unit == 0) {
          noUnit = true;
          return;
        }
      });

      if (noUnit) {
        return this.toasterService.showToaster(
          "error",
          "Unit must be 1 or more"
        );
      }
    }
    let totalCost = 0;

   
    
    this.apiData.forEach((item) => {
      const value = parseFloat(item.value);
      const unit = parseFloat(item.unit);
      const itemTotalCost = value * unit;
  
    
      // Accumulate totalCost for each object
      totalCost += itemTotalCost;
     
    });
    
    const isAmountLessThan3000 = totalCost <= 3000;
    
    // isAmountLessThan3000 will be true if the total cost is less than or equal to 3000 for all objects combined
    console.log(isAmountLessThan3000);
    let formData = new FormData();
    formData.append(
      "category",
      this.dropdownForm.newForm.controls["category"].value
    );
    formData.append(
      "location",
      this.dropdownForm.newForm.controls["location"].value
    );
  
    if (this.isInfraSelected) {
    } else {
      formData.append("data", JSON.stringify(this.apiData));
    }
    if (isAmountLessThan3000) {
      formData.append("is_less_amount", "1");
    } else {
      formData.append("is_less_amount", "0");
    }
    let api = "";
    if (this.editRaisedRequest) {
      formData.append("id", this.id.toString());
      api = "procurement/edituserdetail";
    } else {
      api = "procurement/raiseRequest";
    }

    let categorySel = _.findWhere(this.categoryOptions, {
      value: this.dropdownForm.newForm.controls["category"].value,
    }).label;categorySel == "New Recruit"

    // if ( categorySel == "License") {
    //   formData.append(
    //     "license_project",
    //     this.dropdownForm.newForm.controls["license_project"].value
    //   );
    // }

    if (this.typeRaiseRequest != 1 && categorySel == "New Recruit") {
      formData.append(
        "bu_id",
        this.dropdownForm.newForm.controls["bu_id"].value
      );
      formData.append(
        "new_joiner_company",
        this.dropdownForm.newForm.controls["new_joiner_company"].value
      );
      formData.append(
        "recruit_department",
        this.dropdownForm.newForm.controls["recruit_department"].value
      );
      formData.append(
        "new_joiners_name",
        this.dropdownForm.newForm.controls["new_joiners_name"].value
      );
     
      formData.append(
        "joining_date",
        this.dropdownForm.newForm.controls["joining_date"].value
      );
    }
  //  else if (this.typeRaiseRequest ==1 && categorySel == "License") {
  //   formData.append(
  //     "license_company",
  //     this.dropdownForm.newForm.controls["license_company"].value
  //   );
  //   formData.append(
  //     "license_project",
  //     this.dropdownForm.newForm.controls["license_project"].value
  //   );
  //  }
    formData.append("description", this.employeeNames);
    formData.append("type", this.typeRaiseRequest ? this.typeRaiseRequest : 2);
    formData.append("reason", this.reasonOfRequest);
    _.each(this.propertyAttachments, (item) => {
      formData.append("file", item);
    });
 
    this.sweetAlert
      .confirm(`Are you sure you want to raise this request?`)
      .then((value) => {
        this.apihitting = true;
        this.globalService
          .fileSelected(formData, api)
          .then(() => {
            this.router.navigate([`/procurement`]);
            this.toasterService.showToaster(
              "success",
              `Request raised successfully.`
            );
            this.apihitting = false;
          })
          .catch((err) => {
            this.apihitting = false;
          
          });
      })
      .catch((value) => {
        this.apihitting = false;
      });
  }
  onApprovalView(){
    let formdata = new FormData();    
    let obj = {
      data : this.apiData,
      type : this.typeRaiseRequest ? this.typeRaiseRequest : 2,
      category :   this.dropdownForm.newForm.controls["category"].value
      }
    this.globalService.getRequest('procurement/getApprovalPreviewStandard', obj ).subscribe(
      (response: any) => {
      this.approvarData = response.result;
      } )
   
  }
  getTableHeaders() {
    return this.approvarData.map(item => item.approvar_value);
  }

  getTableCells(headerIndex: number) {
    return this.approvarData.map(item => item.approvar_name);
  }
  viewHistory() {
    this.historyDisplay = true;
  }
 
  defaultVendorChecked: boolean = false;
  onVendorDefaultChange(event) {
    if (this.defaultVendorChecked) {
      return new Promise((resolve, reject) => {
        this.globalService
          .postRequest("procurement/reset-vendor", { header_id: this.id })
          .subscribe(
            (response: any) => {
              this.VendorHeaderCode = "";
              this.getApproveforRaisedDataById();
              // resolve();
            },
            (error: any) => {
              // this.apihitting = false;
              // this.apihitting2 = false;
              reject();
            }
          );
      });
    }
  }
  podate: any;
  // onUpdateVendorClick() {
  //   // let updatedVendorList=_.intersection(this.updateVendorArr,this.vendorHeaderList,function(item1,item2){
  //   //   return item1.vendor==item2.value
  //   // });

  //   // let updatedVendorList=this.vendorHeaderList.filter(a => this.updateVendorArr.includes(a.user)).map(a => a.id);
  //   if (this.updateVendorArr && this.updateVendorArr.length) {
  //     let updatedVendorList = [];
  //     let updatedVendorNames = [];

  //     _.filter(this.vendorHeaderList, (item) => {
  //       _.each(this.updateVendorArr, (item2) => {
  //         if (item2.vendor == item.value) {
  //           updatedVendorList.push(item);
  //         }
  //       });
  //     });
  //     if (updatedVendorList && updatedVendorList.length) {
  //       updatedVendorList = _.uniq(updatedVendorList, "label");
  //       updatedVendorNames = _.pluck(updatedVendorList, "label");
  //     }

  //     let vendorNames = "";
  //     if (updatedVendorNames && updatedVendorNames.length) {
  //       vendorNames = updatedVendorNames.toString();
  //     }

  //     this.sweetAlert
  //       .confirm(
  //         `${vendorNames} ${
  //           updatedVendorNames &&
  //           updatedVendorNames.length &&
  //           updatedVendorNames.length > 1
  //             ? "vendors"
  //             : "vendor"
  //         } will receive email containing Order details.Are you sure you want to update vendor?`
  //       )
  //       .then((value) => {
  //         this.apihitting = true;
  //         return new Promise((resolve, reject) => {
  //           this.globalService
  //             .postRequest("procurement/update-multiple-vendor", {
  //               data: this.updateVendorArr,
  //               number: this.poNumber,
  //               date: this.podate,
  //             })
  //             .subscribe(
  //               (response: any) => {
  //                 this.apihitting = false;
  //                 if (response && response.sc == 1) {
  //                   // if(vendorNames){
  //                   //   this.toasterService.displayToaster('success',`${vendorNames} vendor(s) will receive email containing Order details.`,true);
  //                   // }
  //                   // else{
  //                   //   this.toasterService.showToaster('success',`Vendor updated successfully.`);
  //                   // }
  //                   let status = window.btoa(this.currentTabindex.toString());
  //                   this.router.navigate([
  //                     `/procurement/approve-request/${status}`,
  //                   ]);
  //                 }
  //                 // resolve();
  //               },
  //               (error: any) => {
  //                 this.apihitting = false;
  //                 reject();
  //               }
  //             );
  //         });
  //       })
  //       .catch((value) => {
  //         this.apihitting = false;
  //       });
  //   } else {
  //     return this.toasterService.showToaster(
  //       "error",
  //       "Please choose alternate vendor to update vendor."
  //     );
  //   }
  // }
  // onUpdateVendorFromTableData() {
  //   // Collect all data from the current table
  //   let vendorData = [];
    
  //   // For standard requests
  //   if (this.standardForm) {
  //     // Loop through your table data to get all rows
  //     this.apiData.forEach((item, index) => {
  //       if (item.id && item.vendor) { // Check if both id and vendor exist
  //         vendorData.push({
  //           id: item.id, // The table row ID
  //           vendor: item.vendor // The vendor ID
  //         });
  //       }
  //     });
  //   }
    
  //   // For non-standard requests
  //   if (this.nonStandardForm) {
  //     // Loop through your stationary table data
  //     this.stationaryApiData.forEach((item, index) => {
  //       if (item.id && item.vendor) { // Check if both id and vendor exist
  //         vendorData.push({
  //           id: item.id, // The table row ID
  //           vendor: item.vendor // The vendor ID
  //         });
  //       }
  //     });
  //   }
    
  //   // If no data found, show message
  //   if (vendorData.length === 0) {
  //     this.toasterService.showToaster("info", "No vendor data found in table.");
  //     return;
  //   }
    
  //   // Prepare the payload
  //   const payload = {
  //     data: vendorData
  //   };
    
  //   console.log("Vendor data payload:", payload);
    
  //   // Show confirmation dialog
  //   this.sweetAlert.confirm("Are you sure you want to update vendors with current table data?")
  //     .then((value) => {
  //       if (value && value.value) {
  //         this.apihitting = true;
          
  //         // Make the API call
  //         this.globalService.postRequest("procurement/update-multiple-vendor", payload)
  //           .subscribe(
  //             (response: any) => {
  //               this.apihitting = false;
  //               if (response && response.sc == 1) {
  //                 this.toasterService.showToaster("success", "Vendors updated successfully.");
  //                 // Refresh the data or navigate back
  //                 this.getApproveforRaisedDataById(); // or whatever method refreshes your data
  //               } else {
  //                 this.toasterService.showToaster("error", response.message || "Failed to update vendors.");
  //               }
  //             },
  //             (error: any) => {
  //               this.apihitting = false;
  //               this.toasterService.showToaster("error", "Error updating vendors.");
  //               console.error("Error updating vendors:", error);
  //             }
  //           );
  //       }
  //     })
  //     .catch((value) => {
  //       this.apihitting = false;
  //     });
  // }
  onIssuedFromStockChange(value: any, index: number) {
    console.log('onIssuedFromStockChange called with:', { value, index, standardForm: this.standardForm, nonStandardForm: this.nonStandardForm });
    
    // Update the value in your apiData array
    if (this.apiData[index]) {
      this.apiData[index]['9XIssuedFromStock'] = value;
      console.log('Updated apiData:', this.apiData[index]);
    }
    // Also update in stationaryTableData for non-standard requests
    if (this.stationaryApiData && this.stationaryApiData[index]) {
      this.stationaryApiData[index]['9XIssuedFromStock'] = value;
      console.log('Updated stationaryTableData:', this.stationaryApiData[index]);
    }
    console.log('Issued From Stock changed:', value, 'at index:', index);
  }

  onRemarksChange(event: any, value: any, index: number, key: string) {
    console.log('onRemarksChange called with:', { event, value, index, key, standardForm: this.standardForm, nonStandardForm: this.nonStandardForm });
    
    // Update the value in your apiData array
    if (this.apiData[index]) {
      this.apiData[index]['9YStockRemarks'] = value;
      console.log('Updated apiData remarks:', this.apiData[index]);
    }
    // Also update in stationaryTableData for non-standard requests
    if (this.stationaryApiData && this.stationaryApiData[index]) {
      this.stationaryApiData[index]['9YStockRemarks'] = value;
      console.log('Updated stationaryTableData remarks:', this.stationaryApiData[index]);
    }
    console.log('Stock Remarks changed:', value, 'at index:', index, 'key:', key);
  }

  onActualCostChange(event: any, value?: any, index?: number, key?: string) {
    let actualCostValue: number;
  
    // Check if this is called from table row (with value, index, key) or global input (just event)
    if (value !== undefined && index !== undefined && key !== undefined) {
      // Called from table row
      actualCostValue = parseFloat(value);
  
      if (isNaN(actualCostValue)) {
        return;
      }
  
      // Get the approved cost (price) from apiData
      let approvedCost: number = 0;
      if (this.standardForm && this.apiData && this.apiData[index]) {
        // For standard form, get the price from the original item data
        const originalItem = this.apiData[index];
        if (originalItem && originalItem.price) {
          approvedCost = parseFloat(originalItem.price);
        }
      } else if (this.nonStandardForm && this.stationaryApiData && this.stationaryApiData[index]) {
        // For non-standard form, get the price from stationary data
        const originalItem = this.stationaryApiData[index];
        if (originalItem && originalItem.price) {
          approvedCost = parseFloat(originalItem.price);
        }
      }

      // Check if actual cost exceeds approved cost
      if (approvedCost > 0 && actualCostValue > approvedCost) {
        this.toasterService.showToaster('error', `Actual cost (${actualCostValue}) cannot exceed approved cost (${approvedCost})`);
        return;
      }
  
      // Update the data model
      if (this.standardForm && this.apiData && this.apiData[index]) {
        this.apiData[index][key] = actualCostValue;
      } else if (this.nonStandardForm && this.stationaryApiData && this.stationaryApiData[index]) {
        this.stationaryApiData[index][key] = actualCostValue;
      }
    } else {
      // Called from global actual cost input
      actualCostValue = parseFloat(event.target.value);
  
      if (isNaN(actualCostValue)) {
        return;
      }

      // For global actual cost, we need to check against the total approved cost
      let totalApprovedCost: number = 0;
      
      if (this.standardForm && this.apiData) {
        // Calculate total approved cost from all items
        totalApprovedCost = this.apiData.reduce((total, item) => {
          return total + (item.price ? parseFloat(item.price) : 0);
        }, 0);
      } else if (this.nonStandardForm && this.stationaryApiData) {
        // Calculate total approved cost from all stationary items
        totalApprovedCost = this.stationaryApiData.reduce((total, item) => {
          return total + (item.price ? parseFloat(item.price) : 0);
        }, 0);
      }

      // Check if global actual cost exceeds total approved cost
      if (totalApprovedCost > 0 && actualCostValue > totalApprovedCost) {
        this.toasterService.showToaster('error', `Total actual cost (${actualCostValue}) cannot exceed total approved cost (${totalApprovedCost})`);
        return;
      }
  
      // You can store or process the global actual cost here if needed
    
    }
  }

  
onUpdateVendorFromTableData() {
  // Collect all data from the current table
  let vendorData: any[] = [];
  
  // For standard requests
  if (this.standardForm) {
    // Loop through your table data to get all rows
    this.apiData.forEach((item, index) => {
      if (item.id && item.vendor) { // Check if both id and vendor exist
        let rowData: any = {
          id: item.id, // The table row ID
          vendor: item.vendor // The vendor ID
        };
        
        // Add issued from stock value from global variable
        if (this.issued_from_stock !== undefined && this.issued_from_stock !== null) {
        
          // Always extract the value and convert to integer
          if (typeof this.issued_from_stock === 'object' && this.issued_from_stock !== null) {
            // It's a dropdown object, extract the value and convert to integer
            rowData.issued_from_stock = parseInt(this.issued_from_stock.value);
           
          } else {
            // It's already a direct value, convert to integer
            rowData.issued_from_stock = parseInt(this.issued_from_stock);
            
          }
        }
        
        // Add stock remarks if it exists
        if (item['9YStockRemarks'] !== undefined) {
          rowData.stock_remarks = item['9YStockRemarks'];
        }
        
        // Add actual cost from table data if it exists
        if (item['9ZActualCost'] !== undefined) {
          if (typeof item['9ZActualCost'] === 'object' && item['9ZActualCost'] !== null) {
            rowData.actual_cost = parseFloat(item['9ZActualCost'].value);
          } else {
            rowData.actual_cost = parseFloat(item['9ZActualCost']);
          }
        }
        
        vendorData.push(rowData);
      }
    });
  }
  
  // For non-standard requests
  if (this.nonStandardForm) {
    // Loop through your stationary API data (not table data)
    this.stationaryApiData.forEach((item, index) => {
      if (item.id && item.vendor) {
        let rowData: any = {
          id: item.id,
          vendor: item.vendor
        };
        
        // Add issued from stock value from global variable
        if (this.issued_from_stock !== undefined && this.issued_from_stock !== null) {
        
          
          // Always extract the value and convert to integer
          if (typeof this.issued_from_stock === 'object' && this.issued_from_stock !== null) {
            // It's a dropdown object, extract the value and convert to integer
            rowData.issued_from_stock = parseInt(this.issued_from_stock.value);
        
          } else {
            // It's already a direct value, convert to integer
            rowData.issued_from_stock = parseInt(this.issued_from_stock);
          
          }
        }
        
        // Add stock remarks if it exists (use correct field name)
        if (item['9YStockRemarks'] !== undefined) {
          rowData.stock_remarks = item['9YStockRemarks'];
        }
        
        // Add actual cost from table data if it exists (use correct field name)
        if (item['9ZActualCost'] !== undefined) {
          if (typeof item['9ZActualCost'] === 'object' && item['9ZActualCost'] !== null) {
            rowData.actual_cost = parseFloat(item['9ZActualCost'].value);
          } else {
            rowData.actual_cost = parseFloat(item['9ZActualCost']);
          }
        }
        
        vendorData.push(rowData);
      }
    });
  }
  
  // Make API call with the collected data
  if (vendorData.length > 0) {
    this.apihittingResend = true;
    this.globalService
      .postRequest("procurement/update-multiple-vendor", { data: vendorData })
      .subscribe(
        (response) => {
          this.apihittingResend = false;
          this.toasterService.showToaster("success", "Vendor updated successfully");
        },
        (error) => {
          this.apihitting = false;
          this.toasterService.showToaster("error", "Failed to update vendor");
        }
      );
  }
}


// onUpdateVendorClick() {
//   // Collect all data from the current table
//   let vendorData: any[] = [];
  

  
  
//   // For standard requests
//   if (this.standardForm) {
//     console.log('Processing standard form...');
//     // Loop through your table data to get all rows
//     this.apiData.forEach((item, index) => {
//       console.log(`Standard item ${index}:`, item);
//       if (item.id && item.vendor) { // Check if both id and vendor exist
//         let rowData: any = {
//           id: item.id, // The table row ID
//           vendor: item.vendor // The vendor ID
//         };
        
//         // Add issued from stock value from global variable
//         if (this.issued_from_stock !== undefined && this.issued_from_stock !== null) {
        
          
//           // Always extract the value and convert to integer
//           if (typeof this.issued_from_stock === 'object' && this.issued_from_stock !== null) {
//             // It's a dropdown object, extract the value and convert to integer
//             rowData.issued_from_stock = parseInt(this.issued_from_stock.value);
           
//           } else {
//             // It's already a direct value, convert to integer
//             rowData.issued_from_stock = parseInt(this.issued_from_stock);
          
//           }
//         }
        
//         // Add stock remarks if it exists
//         if (item['9YStockRemarks'] !== undefined) {
//           rowData.stock_remarks = item['9YStockRemarks'];
//           console.log('Added stock remarks:', rowData.stock_remarks);
//         }
        
//         // Add actual cost from table data if it exists
//         if (item['9ZActualCost'] !== undefined) {
//           if (typeof item['9ZActualCost'] === 'object' && item['9ZActualCost'] !== null) {
//             rowData.actual_cost = parseFloat(item['9ZActualCost'].value);
//           } else {
//             rowData.actual_cost = parseFloat(item['9ZActualCost']);
//           }
//           console.log('Added actual cost:', rowData.actual_cost);
//         }
        
//         console.log('Final rowData:', rowData);
//         vendorData.push(rowData);
//       }
//     });
//   }
  
//   // For non-standard requests
//   if (this.nonStandardForm) {
//     console.log('Processing non-standard form...');
//     // Loop through your stationary API data (not table data)
//     this.stationaryApiData.forEach((item, index) => {
//       console.log(`Non-standard item ${index}:`, item);
//       if (item.id && item.vendor) {
//         let rowData: any = {
//           id: item.id,
//           vendor: item.vendor
//         };
        
//         // Add issued from stock value from global variable
//         if (this.issued_from_stock !== undefined && this.issued_from_stock !== null) {
        
          
//           // Always extract the value and convert to integer
//           if (typeof this.issued_from_stock === 'object' && this.issued_from_stock !== null) {
//             // It's a dropdown object, extract the value and convert to integer
//             rowData.issued_from_stock = parseInt(this.issued_from_stock.value);
           
//           } else {
//             // It's already a direct value, convert to integer
//             rowData.issued_from_stock = parseInt(this.issued_from_stock);
          
//           }
//         }
        
//         // Add stock remarks if it exists (use correct field name)
//         if (item['9YStockRemarks'] !== undefined) {
//           rowData.stock_remarks = item['9YStockRemarks'];
//           console.log('Added stock remarks:', rowData.stock_remarks);
//         }
        
//         // Add actual cost from table data if it exists (use correct field name)
//         if (item['9ZActualCost'] !== undefined) {
//           if (typeof item['9ZActualCost'] === 'object' && item['9ZActualCost'] !== null) {
//             rowData.actual_cost = parseFloat(item['9ZActualCost'].value);
//           } else {
//             rowData.actual_cost = parseFloat(item['9ZActualCost']);
//           }
//           console.log('Added actual cost:', rowData.actual_cost);
//         }
        
//         console.log('Final rowData:', rowData);
//         vendorData.push(rowData);
//       }
//     });
//   }
  
//   console.log('Final vendorData array:', vendorData);
//   console.log('updateVendorArr:', this.updateVendorArr);

//   // Get vendor names for confirmation message
//   let updatedVendorList = [];
//   let updatedVendorNames = [];

//   if (this.updateVendorArr && this.updateVendorArr.length) {
//     _.filter(this.vendorHeaderList, (item) => {
//       _.each(this.updateVendorArr, (item2) => {
//         if (item2.vendor == item.value) {
//           updatedVendorList.push(item);
//         }
//       });
//     });
//     if (updatedVendorList && updatedVendorList.length) {
//       updatedVendorList = _.uniq(updatedVendorList, "label");
//       updatedVendorNames = _.pluck(updatedVendorList, "label");
//     }
//   }

//   let vendorNames = "";
//   if (updatedVendorNames && updatedVendorNames.length) {
//     vendorNames = updatedVendorNames.toString();
//   }

//   // Show confirmation dialog
//   this.sweetAlert
//     .confirm(
//       `${vendorNames} ${
//         updatedVendorNames &&
//         updatedVendorNames.length &&
//         updatedVendorNames.length > 1
//           ? "vendors"
//           : "vendor"
//       } will receive email containing Order details.Are you sure you want to update vendor?`
//     )
//     .then((value) => {
//       this.apihitting = true;
//       return new Promise((resolve, reject) => {
//         // Use collected data with issued_from_stock, stock_remarks, and actual_cost from table
//         const payloadData = vendorData.length > 0 ? vendorData : this.updateVendorArr;
        
//         console.log('Final payload data:', payloadData);
        
//         this.globalService
//           .postRequest("procurement/update-vendordata", {
//             data: payloadData,
//             number: this.poNumber,
//             date: this.podate,
//           })
//           .subscribe(
//             (response: any) => {
//               this.apihitting = false;
//               if (response && response.sc == 1) {
//                 let status = window.btoa(this.currentTabindex.toString());
//                 this.router.navigate([
//                   `/procurement/approve-request/${status}`,
//                 ]);
//               }
//             },
//             (error: any) => {
//               this.apihitting = false;
//               reject();
//             }
//           );
//       });
//     })
//     .catch((value) => {
//       this.apihitting = false;
//     });
// }

onUpdateVendorClick() {

  let vendorData: any[] = [];

  // ---------- STANDARD FORM ----------
  if (this.standardForm) {

    this.apiData.forEach((item, index) => {

      if (item.id) {

        let rowData: any = {
          id: item.id,
          vendor: item.vendor || null   // vendor optional
        };

        // issued_from_stock (global)
        if (this.issued_from_stock !== undefined && this.issued_from_stock !== null) {

          if (typeof this.issued_from_stock === 'object') {
            rowData.issued_from_stock = parseInt(this.issued_from_stock.value);
          } else {
            rowData.issued_from_stock = parseInt(this.issued_from_stock);
          }
        }

        // stock remarks
        if (item['9YStockRemarks'] !== undefined) {
          rowData.stock_remarks = item['9YStockRemarks'];
        }

        // actual cost
        if (item['9ZActualCost'] !== undefined) {
          if (typeof item['9ZActualCost'] === 'object') {
            rowData.actual_cost = parseFloat(item['9ZActualCost'].value);
          } else {
            rowData.actual_cost = parseFloat(item['9ZActualCost']);
          }
        }

        vendorData.push(rowData);
      }

    });
  }

  // ---------- NON STANDARD FORM ----------
  if (this.nonStandardForm) {

    this.stationaryApiData.forEach((item, index) => {

      if (item.id) {

        let rowData: any = {
          id: item.id,
          vendor: item.vendor || null   // vendor optional
        };

        // issued_from_stock
        if (this.issued_from_stock !== undefined && this.issued_from_stock !== null) {

          if (typeof this.issued_from_stock === 'object') {
            rowData.issued_from_stock = parseInt(this.issued_from_stock.value);
          } else {
            rowData.issued_from_stock = parseInt(this.issued_from_stock);
          }
        }

        // stock remarks
        if (item['9YStockRemarks'] !== undefined) {
          rowData.stock_remarks = item['9YStockRemarks'];
        }

        // actual cost
        if (item['9ZActualCost'] !== undefined) {
          if (typeof item['9ZActualCost'] === 'object') {
            rowData.actual_cost = parseFloat(item['9ZActualCost'].value);
          } else {
            rowData.actual_cost = parseFloat(item['9ZActualCost']);
          }
        }

        vendorData.push(rowData);
      }

    });
  }

  console.log("Final vendorData:", vendorData);

  // ---------- CONFIRMATION ----------
  this.sweetAlert.confirm(
    `Are you sure you want to update details?`
  )
  .then(() => {

    this.apihitting = true;

    this.globalService.postRequest("procurement/update-vendordata", {
      data: vendorData,
      number: this.poNumber,
      date: this.podate,
    })
    .subscribe(
      (response: any) => {

        this.apihitting = false;

        if (response && response.sc == 1) {
          let status = window.btoa(this.currentTabindex.toString());
          this.router.navigate([
            `/procurement/approve-request/${status}`,
          ]);
        }
      },
      () => {
        this.apihitting = false;
      }
    );

  })
  .catch(() => {
    this.apihitting = false;
  });

}

isItHead1CartridgesFlow() {
  const normalizedRole = (this.userRole || "")
    .toString()
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "");
  const roleMatch = normalizedRole === "ITHEAD1";
  if (!roleMatch) {
    return false;
  }
  const currentCategory = (this.category_name || "").toString().trim().toLowerCase();
  if (currentCategory === "cartridges" || currentCategory === "stationary") {
    return true;
  }
  const firstRowCategory = this.tableData && this.tableData[0]
    ? (this.tableData[0]["2Category"] || "").toString().trim().toLowerCase()
    : "";
  return firstRowCategory === "cartridges" || firstRowCategory === "stationary";
}
canEditCartridgesUnitAndRemarks() {
  return !this.reviewCompleted && (
    this.isCurrentcostAdmin ||
    this.costAdmin2Approval ||
    this.isItHead1CartridgesFlow()
  );
}

trackByStandardRow = (index: number, row: any) => {
  return row && (row.id !== undefined && row.id !== null) ? row.id : index;
};

trackByKeyValue = (index: number, item: any) => {
  return item && item.key !== undefined ? item.key : index;
};






  ngOnDestroy() {
    if (this.headerSub) this.headerSub.unsubscribe();
  }
}


