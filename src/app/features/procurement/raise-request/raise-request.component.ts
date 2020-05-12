import { Component, OnInit, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { FormField } from 'src/app/shared/dynamic-form/interface/form-field.interface';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import * as _ from 'underscore';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import { environment } from 'src/environments/environment';
import { MasterService } from 'src/app/core/services/master/master.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-raise-request',
  templateUrl: './raise-request.component.html',
  styleUrls: ['./raise-request.component.scss']
})
export class RaiseRequestComponent implements OnInit, AfterViewInit, OnDestroy {
  categoryOptions:any=[];
  sub_categoryOptions:any=[];
  projectOptions:any=[];
  locationOptions:any=[];
  approversSubCategoryOptions:any=[];
  tableHeader:any=[];
  tableData:any=[];
  apiData:any=[];
  stationaryTableHeader:any=[];
  stationaryTableData:any=[];
  stationaryApiData:any=[];
  stationaryDescription:string="";
  stationaryReasonOfRequest:string="";
  stationaryPropertyAttachments:any=[];
  data: any;
  arrowData:any=[];
  approversDataArray:any=[];
  raisedTableData:any=[];
  tinyInitObj: {} = {};
  currentArrow:number=0;
  id:number=0;
  userid:number=0;
  viewType:number=0;
  stationaryTotalValue:any;
  approver:string="";
  description:string="";
  typeRaiseRequest:any;
  employeeNames:string = '';
  candidateAttachments: any=[];
  stationaryApprovedAttachments:any=[];
  url: any;
  propertyAttachments:any=[];
  allowedFormats: any[] = ['pdf','jpeg','png','jpg','xls','xlsx'];
  fileDetails:string="Click to upload or Drag your files here for attachments.";
  totalValue:string="";
  reasonOfRequest:string="";
  approverTableData:any=[];
  reasonRequired:boolean=false;
  employeeNamesRequired:boolean;
  requestRaised:boolean=false;
  isInfraSelected:boolean=false;
  showTotalCostRow:boolean=false;
  showArrowData:boolean=false;
  showRaiseRequest:boolean=false;
  showUserView:boolean=false;
  showApproveRequest:boolean=false;
  apihitting:boolean=false;
  apihitting2:boolean=false;
  stationarySubCategory:boolean=false;
  hideAddBtn:boolean=false;
  pendingStationary:boolean=false;
  createStationaryData:boolean=false;
  stationaryApproved:boolean=false;
  @ViewChild('dropdownForm') dropdownForm;
  showEmployeesField : boolean;
  historyDisplay: boolean;
  formFieldDropdownArray: FormField[] = [
    // {
    //   label: 'Type',
    //   placeholder: 'Type',
    //   control_name: 'type',
    //   inputType: 'single-select',
    //   options: [{ label: 'Standard', value: '1' }, { label: 'Non-Standard', value: '2' }],
    //   validations: [Validators.required, Validators.maxLength(100)],
    //   field_width: 'col-md-3 col-from'
    // },
    {
      label: 'Category',
      placeholder: 'Category',
      control_name: 'category',
      inputType: 'single-select',
      options: [],
      validations: [Validators.required],
      field_width: 'col-md-4 col-from'
    },
    {
      label: 'Sub Category',
      placeholder: 'Sub Category',
      control_name: 'sub_category',
      inputType: 'single-select',
      options: [],
      disable:true,
      validations: [],
      field_width: 'col-md-4 col-from',
      hideField: false
    },
    {
      label: 'Delivery Location',
      placeholder: 'Delivery Location',
      control_name: 'location',
      inputType: 'single-select',
      options: [],
      disable:true,
      validations: [Validators.required],
      field_width: 'col-md-4 col-from',
      hideField: false
    },
  ];
  standardReason: any;
  standardReasonRequired: boolean;
  isCurrentcostAdmin: boolean;
  vendorList: any;
  costAdminVendorCode: any;
  costAdminGLCode: any;
  category_name: any;

  levelOptions : any[] = [
    {
      label : 'HOD',
      value : '1'
    },
    {
      label: 'BU',
      value : '2'
    }
  ];

  financeLevelOptions : any[] = [
    {
      label : 'CFO',
      value : '3'
    },
    {
      label: 'GCFO',
      value : '4'
    }
  ];
  showLevel:boolean;
  showFinanceLevel : boolean;
  level: any;
  finance_level: any;
  showProjectField: boolean;
  project: any;
  headerData: any;
  headerSub: Subscription;
  currentArrowStatus: string;

  constructor(private globalService:GlobalService,private masterService: MasterService,private toasterService:ToasterService,private sweetAlert:SweetAlertService, 
    private router: Router,private route:ActivatedRoute,public authInfo: AuthService) {

    this.route.params.subscribe(
      (params:any)=>{
        if(params && params['id'])
           this.id = +window.atob(params['id']);    

           if(params && params['type'])
           this.viewType = +window.atob(params['type']); 
           
      });

      this.route.url.subscribe((url: any)=>{
        this.url = url && url[0].path;
        if(url && url[0].path == "raise-request")
        {          
          console.log("url raise iss",url);
          this.showRaiseRequest=true;
          this.showArrowData=false;
          this.getDropdownData('category');
          this.getDropdownData('project','');
        }          
        else if(url && url[0].path == "view-request")
        {
          this.showUserView=true;
          console.log("url view iss",url);
          this.showArrowData=true;
          this.getRaisedDataById();

        }   
        else if(url && url[0].path == "approve-request")
        {
          this.userid= this.authInfo.userInfo.value && this.authInfo.userInfo.value.id;
          this.showApproveRequest=true;
          console.log("userid approve iss",this.userid);
          this.showArrowData=true;
          this.getApproveforRaisedDataById();
          this.getDropdownData('project','');
        }   
            
      });

      this.headerSub = this.authInfo.headerData.subscribe(val =>{
        console.log(val, "1111111111111");
        this.headerData = val && Object.values(val[2])
        
      })

    		
				this.tinyInitObj = {
          theme: "modern",
          height: 150,
          plugins: [
            'advlist autolink lists link image charmap print preview hr anchor pagebreak',
            'searchreplace wordcount visualblocks visualchars fullscreen',
            'insertdatetime media nonbreaking save table contextmenu directionality',
            'emoticons template paste textcolor colorpicker textpattern imagetools'
          ],
        }
    
    // masterType : project

   }

  ngOnInit(): void {
  }

  // getArrowData(){
  //   this.arrowData=[{level:"Level 1",approver:"Vibhor(Approved)"},{level:"Level 2",approver:"Yashneet(Pending)"},{level:"Level 3",approver:"Avinash(Pending)"}];
  //   this.approver=this.arrowData[0].approver;
  // }

  getApproveforRaisedDataById(){

    return new Promise((resolve,reject)=>{
      this.isCurrentcostAdmin = false;
      this.globalService.putRequest('procurement/getRaiseDataId',{id:this.id}).subscribe(
      (response:any)=>{    
        if(response && response.sc==1){ 

          if(response.result[1].length){            

            _.each(response.result[1],(item, index)=>{
              let obj={};
              obj["name"]=item.approver_name;
              obj["date"]=item.approvalDate && moment(item.approvalDate).format("DD-MM-YYYY");
              obj["level"]=item.approvar_level_name;
              obj["remark"]=item.remark;
              obj["status"]=item.approval_status_name;

              if(item.approvar_level_name == 'COST ADMIN 1' && item.approver_id == this.authInfo.userInfo.value.id && item.iscurrent)
                this.isCurrentcostAdmin = true;

                if(item.iscurrent){
                  this.currentArrow = index;
                    if(index > 1)
                      this.currentArrowStatus = `${item.approval_status_name} by ${item.approvar_level_name}`
                }

              this.approverTableData.push(obj);
              
            });
          }

          if(this.isCurrentcostAdmin)
            this.getDropdownData('vendor')
          if(response && response.result && response.result[2] && response.result[2][0] &&response.result[2][0].category_name && response.result[2][0].category_name == 'New Recruit'){
            this.showEmployeesField = true;
            this.employeeNames = response.result[2][0].description;
          }


          this.apiData=response.result[0];
          this.reasonOfRequest=response.result[2][0].remark;
          this.category_name = response.result[2][0].category_name;
          this.level = response.result[2][0].level;
          this.finance_level = response.result[2][0].finance_level;
          this.project = response.result[2][0].project;

          this.candidateAttachments=[];

          let attachments=response.result[2][0].filepath && response.result[2][0].filepath.split(',');

          if(attachments && attachments.length){

          

          _.each(attachments,item=>{
            let obj={};
            obj["name"]=item;
            this.candidateAttachments.push(obj);

          })

          // this.candidateAttachments=
          _.each(this.candidateAttachments,item=>{
            let image =  this.getExtension(item.name);
            item["filename"]=image;
            if(image == 'png' || image=='jpg' || image=='jpeg'){
              // this.getImagePath(item).then((val)=> {
              //   item.filepathimage = val || '';
              //   })
              // let imgPath=environment.apiUrl+item;
              // this.propertyDetails.push({path : item, blob: imgPath});
              item["filepathimage"]=environment.apiUrl+item.name;
            }
            });

            console.log("candidateAttachments iss",this.candidateAttachments);
          }
          this.arrowData=[];
          let initObj={levelname:"Raised",approver:""};
          this.arrowData.push(initObj);
      
          _.each(response.result[1],item=>{
            let obj={};
            obj["level"]=item.approvar_level_id;
            obj["levelname"]=item.approvar_level_name;
            let str1=item.approver_name;
            let str2=item.approval_status_name?item.approval_status_name:"Pending";
            obj["approver"]=str1.concat('(',str2,')');
            this.arrowData.push(obj);
          });

        

          console.log("arrow data",this.arrowData);
          

          this.approver=this.arrowData[0].approver;

        if(this.viewType==1){
          this.showTotalCostRow=true;
          this.tableHeader=["S.No.","Sub Category","Value","Unit","Total Cost"];
          _.each(this.apiData,item =>{
            let obj={};
            obj["1S.No."]=this.tableData.length+1;
            // obj["2Category"]=item.category_name;
            obj["3Sub Category"]=item.subcategory_name;
            // obj["4Location"]=item.location_name;
            obj["5Value"]=item.value;
            obj["6Unit"]=item.unit;
            obj["7Total Cost"]=item.price?item.price:0; 
            this.tableData.push(obj);
          });         
          this.raisedTableData=this.tableData;          
          this.totalValue = this.tableData.reduce((s, f) => s + f["7Total Cost"], 0);
    
        }
    
        else{
          this.showTotalCostRow=false;
          this.description=response.result[2][0].description;

          if(response.result[2][0].category_name=='Infra' || response.result[2][0].category_name=='New Recruit' || response.result[2][0].category_name=='Consummables' || response.result[2][0].category_name=='Device'){
            if(response.result[2][0].category_name=='Consummables'){
              this.stationarySubCategory=true;
              if(response.result[1].length==1){
                if(response.result[1][0].approvar_level_name=="COST ADMIN 1" && response.result[1][0].approval_status_name=="Pending"){
                  this.pendingStationary=true;
                  this.stationaryApiData=[];
                  this.stationaryTableData=[];
                  this.getMasterData('stationary');

                }
              }
              else{
                // approverTableData
                this.pendingStationary=true;

                if(response.result[0].length){

                  this.stationaryApproved=true;
  
                  this.stationaryTableHeader=["S.No.","Name","Remarks","Unit","Cost per unit","Total Cost"];
                  _.each(response.result[0], (item,index) => {
                  let obj={};
                  obj["1S.No."]=index+1;
                  obj["2Name"]=item.subcategory_name;
                  // obj["3Value"]=item.value;
                  obj["4Remarks"]=item.remark;
                  obj["5Unit"]=item.unit;
                  obj["6Cost Per Unit"]=item.value;
                  obj["7Total Cost"]=item.price?item.price:0; 
            
                  this.stationaryTableData.push(obj);
                 
                })
                this.stationaryTotalValue = this.stationaryTableData.reduce((s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]), 0);
            
                }

                if(response.result[1].length){


                  this.stationaryApprovedAttachments=[];

          let attachments=response.result[1][0].filepath && response.result[1][0].filepath.split(',');

          if(attachments && attachments.length){

          
          _.each(attachments,item=>{
            let obj={};
            obj["name"]=item;
            this.stationaryApprovedAttachments.push(obj);

          })

          // this.stationaryApprovedAttachments=
          _.each(this.stationaryApprovedAttachments,item=>{
            let image =  this.getExtension(item.name);
            item["filename"]=image;
            if(image == 'png' || image=='jpg' || image=='jpeg'){
              // this.getImagePath(item).then((val)=> {
              //   item.filepathimage = val || '';
              //   })
              // let imgPath=environment.apiUrl+item;
              // this.propertyDetails.push({path : item, blob: imgPath});
              item["filepathimage"]=environment.apiUrl+item.name;
            }
            });

            console.log("stationaryApprovedAttachments iss",this.stationaryApprovedAttachments);
          }



                }

                // let obj2={subcategory:item.id, value: item.price, unit: "1",remarks:""};
                // this.stationaryApiData.push(obj2);

              }
            }

            if(response.result[2][0].category_name=='New Recruit' || response.result[2][0].category_name=='Infra' || response.result[2][0].category_name == 'Device'){
              // this.stationarySubCategory=true;
              this.showLevel = true;
              this.showFinanceLevel = true;
              response.result[2][0].category_name=='Infra' ? this.showProjectField = true : null;
              if(response.result[1].length==1){
                if(response.result[1][0].approvar_level_name=="COST ADMIN 1" && response.result[1][0].approval_status_name=="Pending"){
                  this.pendingStationary=true;
                  this.stationaryApiData=[];
                  this.stationaryTableData=[];
                  switch (response.result[2][0].category_name){
                    case 'New Recruit' : case 'Device':{
                      this.getMasterData('sub_category','New Recruit');
                      break;
                  }
                    case 'Infra' : {
                      this.getMasterData('infra');
                      break;
                    }
                    
                  }

                }
              }
              else{
                // approverTableData
                this.pendingStationary=true;

                if(response.result[0].length){

                  this.stationaryApproved=true;
  
                  this.stationaryTableHeader=["S.No.","Name","Remarks","Unit","Cost per unit","Total Cost"];
                  _.each(response.result[0], (item,index) => {
                  let obj={};
                  obj["1S.No."]=index+1;
                  obj["2Name"]=item.subcategory_name;
                  // obj["3Value"]=item.value;
                  obj["4Remarks"]=item.remark;
                  obj["5Unit"]=item.unit;
                  obj["6Cost Per Unit"]=item.value;
                  obj["7Total Cost"]=item.price?item.price:0; 
            console.log("price iss iss",item.price);
            
                  this.stationaryTableData.push(obj);
                 
                })
                this.stationaryTotalValue = this.stationaryTableData.reduce((s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]), 0);
            
                }

                if(response.result[1].length){


                  this.stationaryApprovedAttachments=[];

          let attachments=response.result[1][0].filepath && response.result[1][0].filepath.split(',');

          if(attachments && attachments.length){

          
          _.each(attachments,item=>{
            let obj={};
            obj["name"]=item;
            this.stationaryApprovedAttachments.push(obj);

          })

          // this.stationaryApprovedAttachments=
          _.each(this.stationaryApprovedAttachments,item=>{
            let image =  this.getExtension(item.name);
            item["filename"]=image;
            if(image == 'png' || image=='jpg' || image=='jpeg'){
              // this.getImagePath(item).then((val)=> {
              //   item.filepathimage = val || '';
              //   })
              // let imgPath=environment.apiUrl+item;
              // this.propertyDetails.push({path : item, blob: imgPath});
              item["filepathimage"]=environment.apiUrl+item.name;
            }
            });

            console.log("stationaryApprovedAttachments iss",this.stationaryApprovedAttachments);
          }



                }

                // let obj2={subcategory:item.id, value: item.price, unit: "1",remarks:""};
                // this.stationaryApiData.push(obj2);

              }
            }

          //   if(response.result[2][0].category_name=='Device'){
          //     if(response.result[1].length==1){
          //       if(response.result[1][0].approvar_level_name=="COST ADMIN 1" && response.result[1][0].approval_status_name=="Pending"){
          //         this.pendingStationary=true;
          //         this.stationaryApiData=[];
          //         this.stationaryTableData=[];
                  
          //       }

          //       if(response.result[0].length){

          //         response.result[1][0].approvar_level_name!="COST ADMIN 1" ? this.stationaryApproved=true : null;
          //         response.result[1][0].approvar_level_name!="COST ADMIN 1" ? this.createStationaryData=true : null;

          //         this.stationaryTableHeader=["S.No.","Name","Value","Remarks","Unit","Cost per unit","Total Cost"];
          //         _.each(response.result[0], (item,index) => {
          //           item.value = item.value || 1;
          //           item.price = item.price || 1;
          //         let obj={};
          //         obj["1S.No."]=index+1;
          //         obj["2Name"]=item.subcategory_name;
          //         obj["3Value"]=item.value;
          //         obj["4Remarks"]=item.remark;
          //         obj["5Unit"]=1;
          //         obj["6Cost Per Unit"]=item.value;
          //         obj["7Total Cost"]=item.price ; 
          //         // obj['id'] = item.id;
            
          //         this.stationaryTableData.push(obj);
                 
          //       })
          //       this.stationaryTotalValue = this.stationaryTableData.reduce((s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]), 0);
            
          //       }

          //       if(response.result[1].length){


          //         this.stationaryApprovedAttachments=[];

          // let attachments=response.result[1][0].filepath && response.result[1][0].filepath.split(',');

          // if(attachments && attachments.length){

          
          // _.each(attachments,item=>{
          //   let obj={};
          //   obj["name"]=item;
          //   this.stationaryApprovedAttachments.push(obj);

          // })

          // // this.stationaryApprovedAttachments=
          // _.each(this.stationaryApprovedAttachments,item=>{
          //   let image =  this.getExtension(item.name);
          //   item["filename"]=image;
          //   if(image == 'png' || image=='jpg' || image=='jpeg'){
          //     // this.getImagePath(item).then((val)=> {
          //     //   item.filepathimage = val || '';
          //     //   })
          //     // let imgPath=environment.apiUrl+item;
          //     // this.propertyDetails.push({path : item, blob: imgPath});
          //     item["filepathimage"]=environment.apiUrl+item.name;
          //   }
          //   });

          //   console.log("stationaryApprovedAttachments iss",this.stationaryApprovedAttachments);
          // }



          //       }

          //       // let obj2={subcategory:item.id, value: item.price, unit: "1",remarks:""};
          //       // this.stationaryApiData.push(obj2);

          //     }
          //   }
            this.isInfraSelected=true;
            this.tableHeader=[];
            this.tableData=[];
            this.apiData=[];
          }
          
          else{            
            this.tableHeader=["S.No.","Sub Category"];
            
            _.each(this.apiData,item =>{
              let obj={};
              obj["1S.No."]=this.tableData.length+1;
              // obj["2Category"]=item.category_name;
              obj["3Sub Category"]=item.subcategory_name;
              // obj["4Location"]=item.location_name;
              // obj["5Description"]=item.description;
              this.tableData.push(obj);
            });         
            this.raisedTableData=this.tableData;    
          }
    
        }
        





        //   this.apiData=response.result[0];
          this.approversDataArray=response.result[1];
        //   this.reasonOfRequest=response.result[2][0].raise_reason;

        //   let initObj={levelname:"Raised",approver:""};
        //   this.arrowData.push(initObj);
      
        //   _.each(response.result[1],item=>{
        //     let obj={};
        //     obj["level"]=item.approvar_level_id;
        //     obj["levelname"]=item.approvar_level;
        //     let str1=item.approvar_name;
        //     let str2=item.approval_status_name?item.approval_status_name:"Pending";
        //     obj["approver"]=str1.concat('(',str2,')');
        //     this.arrowData.push(obj);
        //   });

        //   console.log("arrow data",this.arrowData);
          

        //   this.approver=this.arrowData[0].approver;

        // if(this.viewType==1){
        //   this.showTotalCostRow=true;
        //   this.tableHeader=["S.No.","Category","Sub Category","Location","Value","Unit","Total Cost"];
        //   _.each(this.apiData,item =>{
        //     let obj={};
        //     obj["1S.No."]=this.tableData.length+1;
        //     obj["2Category"]=item.category_name;
        //     obj["3Sub Category"]=item.subcategory_name;
        //     obj["4Location"]=item.location_name;
        //     obj["5Value"]=item.value;
        //     obj["6Unit"]=item.unit;
        //     obj["7Total Cost"]=item.price; 
        //     this.tableData.push(obj);
        //   });         
        //   this.raisedTableData=this.tableData;          
        //   this.totalValue = this.tableData.reduce((s, f) => s + f["7Total Cost"], 0);
    
        // }
    
        // else{
        //   this.showTotalCostRow=false;
        //   if(response.result[0][0].category_name=='Infra' || response.result[0][0].category_name=='New Recruit'){
        //     this.isInfraSelected=true;
        //     this.tableHeader=[];
        //     this.tableData=[];
        //     this.apiData=[];
        //   }
       
         
    
        //   else{            
        //     this.tableHeader=["S.No.","Category","Sub Category","Location","Description"];
            
        //     _.each(this.apiData,item =>{
        //       let obj={};
        //       obj["1S.No."]=this.tableData.length+1;
        //       obj["2Category"]=item.category_name;
        //       obj["3Sub Category"]=item.subcategory_name;
        //       obj["4Location"]=item.location_name;
        //       obj["5Description"]=item.description;
        //       this.tableData.push(obj);
        //     });         
        //     this.raisedTableData=this.tableData;    
        //   }
    
        // }
        
        }
        resolve();
      },
      (error:any)=>{
        reject();
      }
    )
   });


  }

  stationaryOnApproveRejectClick(status){
      
      let formData = new FormData();
      // formData.append('category',this.dropdownForm.newForm.controls['category'].value);
      // formData.append('location',this.dropdownForm.newForm.controls['location'].value)
      // if(this.isInfraSelected){
        
      // }
      // else{
      // }
      
      let levelFlag = (this.showLevel && !this.level);
      let financeFlag = (this.showFinanceLevel && !this.finance_level);
      let projectFlag = (this.showProjectField && !this.project);
      if(levelFlag || financeFlag || projectFlag){
        return this.toasterService.showToaster('error','Please fill all the required fields!')
      }
      
      formData.append('data',JSON.stringify(this.stationaryApiData));
      formData.append('approval_status',status);
      formData.append('remark',this.stationaryReasonOfRequest);
      formData.append('level',(this.level || "1"));
      this.finance_level ? formData.append('finance_level',this.finance_level) : null;
      formData.append('type',this.viewType.toString());      
      this.project ? formData.append('project',this.project) : null;
      formData.append('header_id',this.id.toString());
      // if(this.stationarySubCategory){
      //   formData.append('subcategory_id',this.dropdownForm.newForm.controls['sub_category'].value)
      // }
      
      // formData.append('description',this.description);      
      // formData.append('type',this.dropdownForm.newForm.controls['type'].value);
      // formData.append('reason',this.stationaryReasonOfRequest);
      _.each(this.stationaryPropertyAttachments, item => {
        formData.append('file', item);
      });
      
      this.sweetAlert.confirm(`Are you sure you want to ${status==1?" approve ":" reject "} this request?`).then((value) => {
        if(status==1){
          this.apihitting = true;
        }
        else{
          this.apihitting2 = true;
        }
        this.globalService.fileSelected(formData, 'procurement/approveRequest').then(() => { 
          this.apihitting = false;
              this.apihitting2 = false;  
                this.toasterService.showToaster('success',`Request ${status==1?" approved ":" rejected "} successfully.`);
                this.router.navigate([`/procurement/approve-request`]);
        }).catch((err) => {
          this.apihitting = false;
          console.log('err123', err);
        });

      }).catch((value) => {
        this.apihitting = false;
      });
      
 

  }

  onApproveRejectClick(status){

    let approvar_level_id=_.findWhere(this.approversDataArray, {approver_id:this.userid}).approvar_level_id;

    let obj = {
      approval_status:status,
      header_id:this.id,
      level:approvar_level_id,
      approver_id:this.userid,
      remark: this.stationaryReasonOfRequest?this.stationaryReasonOfRequest:this.standardReason
    }

    if(this.viewType == 1 && !this.standardReason ){
      this.standardReasonRequired = true;
      return
    } else
      this.standardReasonRequired = false;

    // this.approversDataArray
    if(this.isCurrentcostAdmin && !this.costAdminVendorCode){
      this.standardReasonRequired = true;
      return
    } else {
      obj['vendor_id'] = this.costAdminVendorCode;
      obj['gl_code'] = this.costAdminGLCode;
      if(this.category_name == 'Cartridges')
      obj['isstandard'] = 1
    }
    
      this.sweetAlert.confirm(`Are you sure you want to ${status==1?" approve ":" reject "} this request?`).then((value) => {
        if(status==1){
          this.apihitting = true;
        }
        else{
          this.apihitting2 = true;
        }
        return new Promise((resolve, reject) => {
          this.globalService.postRequest('procurement/approveRequest',obj).subscribe(
            (response: any) => {
              this.apihitting = false;
              this.apihitting2 = false;
              if (response && response.sc == 1) {    
                this.toasterService.showToaster('success',`Request ${status==1?" approved ":" rejected "} successfully.`);
                this.router.navigate([`/procurement/approve-request`]);
                
              }
              resolve();
            },
            (error: any) => {
              this.apihitting = false;
              this.apihitting2 = false;
              reject();
            }
          )
        });

      }).catch((value) => {
        this.apihitting = false;
        this.apihitting2 = false;

      });

  }

  getExtension(name,filepath?){
    var ext
    if(name){
      ext = (name.split('.')[name.split('.').length-1]).toLowerCase()
      return (name.split('.')[name.split('.').length-1]).toLowerCase();
    }

  } 
  
  
getImagePath(path){
  return new Promise((resolve,reject)=>{
    path = path.indexOf('getfile?url=/uploads') >= 0 ? path.replace('getfile?url=/uploads', '') : path;
    this.globalService.viewfile(path).then((fileUrl) => {
       this.url = this.globalService.sanitizeResourceUrl(fileUrl);
         resolve(this.url);
}).catch((err)=>reject()
);
  })
 

}

  getRaisedDataById(){

    return new Promise((resolve,reject)=>{
      this.globalService.putRequest('procurement/getRaiseDataId',{id:this.id,user:1}).subscribe(
      (response:any)=>{    
        if(response && response.sc==1){ 
          this.apiData=response.result[0];
          this.reasonOfRequest=response.result[2][0].remark;

          this.candidateAttachments=[];

          if(response.result[1].length){            

            _.each(response.result[1],(item, index)=>{
              if(item.iscurrent){
                this.currentArrow = index;
                  if(index > 1)
                    this.currentArrowStatus = `${item.approval_status_name} by ${item.approvar_level_name}`
              }
            });
          }

          if(response.result[1].length){            

            _.each(response.result[1],(item, index)=>{
              let obj={};
              obj["name"]=item.approver_name;
              obj["date"]=item.approvalDate && moment(item.approvalDate).format("DD-MM-YYYY");
              obj["level"]=item.approvar_level_name;
              obj["remark"]=item.remark;
              obj["status"]=item.approval_status_name;

              if(item.approvar_level_name == 'COST ADMIN 1' && item.approver_id == this.authInfo.userInfo.value.id && item.iscurrent)
                this.isCurrentcostAdmin = true;

                if(item.iscurrent){
                  this.currentArrow = index;
                    if(index > 1)
                      this.currentArrowStatus = `${item.approval_status_name} by ${item.approvar_level_name}`
                }

              this.approverTableData.push(obj);
              
            });
          }

          console.log(this.currentArrow, "888888");

          // let filesData = response.result[2][0].filepath && response.result[2][0].filepath.split(',');
          // this.candidateAttachments = [];
          
          // if (filesData && filesData.length) {
          //   _.each(filesData, item => {
          //     let imgPath=environment.apiUrl+item;
          //     this.candidateAttachments.push({path : item, blob: imgPath});
          //   });
          // }


          let attachments=response.result[2][0].filepath && response.result[2][0].filepath.split(',');

          if(attachments && attachments.length){

          

          _.each(attachments,item=>{
            let obj={};
            obj["name"]=item;
            this.candidateAttachments.push(obj);

          })

          // this.candidateAttachments=
          _.each(this.candidateAttachments,item=>{
            let image =  this.getExtension(item.name);
            item["filename"]=image;
            if(image == 'png' || image=='jpg' || image=='jpeg'){
              // this.getImagePath(item).then((val)=> {
              //   item.filepathimage = val || '';
              //   })
              // let imgPath=environment.apiUrl+item;
              // this.propertyDetails.push({path : item, blob: imgPath});
              item["filepathimage"]=environment.apiUrl+item.name;
            }
            });

            console.log("candidateAttachments iss",this.candidateAttachments);
          }

          // let initObj={levelname:"Raised",approver:""};
          // this.arrowData.push(initObj);
      
          // _.each(response.result[1],item=>{
          //   let obj={};
          //   obj["level"]=item.approvar_level_id;
          //   obj["levelname"]=item.approvar_level_name;
          //   let str1=item.approver_name;
          //   let str2=item.approval_status_name?item.approval_status_name:"Pending";
          //   obj["approver"]=str1.concat('(',str2,')');
          //   this.arrowData.push(obj);
          // });

          // console.log("arrow data",this.arrowData);
          

          // this.approver=this.arrowData[0].approver;

        if(this.viewType==1){
          this.showTotalCostRow=true;
          this.tableHeader=["S.No.","Sub Category","Value","Unit","Total Cost"];
          _.each(this.apiData,item =>{
            let obj={};
            obj["1S.No."]=this.tableData.length+1;
            // obj["2Category"]=item.category_name;
            obj["3Sub Category"]=item.subcategory_name;
            // obj["4Location"]=item.location_name;
            obj["5Value"]=item.value;
            obj["6Unit"]=item.unit;
            obj["7Total Cost"]=item.price?item.price:0; 
            this.tableData.push(obj);
          });         
          this.raisedTableData=this.tableData;          
          this.totalValue = this.tableData.reduce((s, f) => s + f["7Total Cost"], 0);
    
        }
    
        else{
          this.showTotalCostRow=false;
          this.description=response.result[2][0].description;

          if(response.result[2][0].category_name=='Infra' || response.result[2][0].category_name=='New Recruit' || response.result[2][0].category_name=='Consummables'){
            let finalApproval=_.findWhere(response.result[1], {iscurrent:1}).approval_status_name;



            if(response.result[2][0].category_name=='Consummables' && finalApproval!="Pending"){

              this.stationaryReasonOfRequest=response.result[1][0].remark;

              this.stationarySubCategory=true;

              this.pendingStationary=true;

                if(response.result[0].length){

                  this.stationaryApproved=true;
  
                  this.stationaryTableHeader=["S.No.","Name","Remarks","Unit","Cost per unit","Total Cost"];
                  _.each(response.result[0], (item,index) => {
                  let obj={};
                  obj["1S.No."]=index+1;
                  obj["2Name"]=item.subcategory_name;
                  // obj["3Value"]=item.value;
                  obj["4Remarks"]=item.remark;
                  obj["5Unit"]=item.unit;
                  obj["6Cost Per Unit"]=item.value;
                  obj["7Total Cost"]=item.price?item.price:0; 
            console.log("price iss iss2",item.price);

            
                  this.stationaryTableData.push(obj);
                 
                })
                this.stationaryTotalValue = this.stationaryTableData.reduce((s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]), 0);
            
                }

                if(response.result[1].length){


                  this.stationaryApprovedAttachments=[];

          let attachments=response.result[1][0].filepath && response.result[1][0].filepath.split(',');

          if(attachments && attachments.length){

          
          _.each(attachments,item=>{
            let obj={};
            obj["name"]=item;
            this.stationaryApprovedAttachments.push(obj);

          })
          _.each(this.stationaryApprovedAttachments,item=>{
            let image =  this.getExtension(item.name);
            item["filename"]=image;
            if(image == 'png' || image=='jpg' || image=='jpeg'){
              item["filepathimage"]=environment.apiUrl+item.name;
            }
            });
          }
                }

              
            }

            if(response.result[2][0].category_name=='New Recruit'){
              this.showEmployeesField = true;
              this.employeeNames = response && response.result && response.result[2] && response.result[2][0] && response.result[2][0].description;
            }         


            else{
              this.isInfraSelected=true;
              this.tableHeader=[];
              this.tableData=[];
              this.apiData=[];
            }
          }
          
          else{            
            this.tableHeader=["S.No.","Sub Category"];

            
            _.each(this.apiData,item =>{
              let obj={};
              obj["1S.No."]=this.tableData.length+1;
              // obj["2Category"]=item.category_name;
              obj["3Sub Category"]=item.subcategory_name;
              // obj["4Location"]=item.location_name;
              // obj["5Description"]=item.description;
              this.tableData.push(obj);
            });         
            this.raisedTableData=this.tableData;    
          }
    
        }
        
        }
        resolve();
      },
      (error:any)=>{
        reject();
      }
    )
   });

  }

  downloadFile(file){

    var link = document.createElement("a");
    link.download = file.name;
    link.target = "_blank";

    // Construct the URI
    link.href = file.filepathimage;
    document.body.appendChild(link);
    link.click();

    // Cleanup the DOM
    document.body.removeChild(link);
    // delete link;
    // console.log("file iss",file);
    
    // if(file && file.name)
    // {
    //   this.globalService.downloadFile(file.name,file.filepathimage);
    // }  
   }

getMasterData(master,categoryName?) {
  this.masterService.getMaster(master).then(
    (res: any) => {
      this.createStationaryData=true;
      this.data = JSON.parse(JSON.stringify(res));
      if(categoryName && categoryName == 'New Recruit'){
        this.data = _.filter(this.data,item=> (item.category_name != 'Consummables' && item.category_name != 'Infra'))
      }
      _.each(this.data, item => {
        item.value = item.id && item.id.toString();
        item.label = item.name;
      });
      // let options = JSON.parse(JSON.stringify(this.data));
      this.approversSubCategoryOptions=this.data;
      console.log("approversSubCategoryOptions iss",this.approversSubCategoryOptions);
      
    }
  )
    .catch(err => err)
}

onItemSelection(value){
  console.log("val iss",value);
  this.stationaryTableData=[];
  this.stationaryApiData=[];
  if(value && value.length){
if(!this.stationaryTableHeader.length){
  this.stationaryTableHeader=["S.No.","Name","Value","Remarks","Unit","Cost per unit","Total Cost"];
}


    _.each(value, (item) => {
      let obj3={};
      let obj=_.findWhere(this.approversSubCategoryOptions, {value:item});
      console.log("optionSel iss",obj);
      obj3["1S.No."]=this.stationaryTableData.length+1;
      obj3["2Name"]=obj.name;
obj3["3Value"]=obj.price;
obj3["4Remarks"]="";
obj3["5Unit"]="1";
obj3["6Cost Per Unit"]=obj.price;
obj3["7Total Cost"]=obj.price?obj.price:0; 
// console.log("price iss iss3",obj.price);

this.stationaryTableData.push(obj3);
this.stationaryTotalValue = this.stationaryTableData.reduce((s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]), 0);

let obj2={subcategory:obj.id, value: obj.price, unit: "1",remarks:""};
this.stationaryApiData.push(obj2);
    });
  }  
}

  onLevelClick(i,level){
    this.createStationaryData=false;
    if(this.pendingStationary && i==1){
      this.stationaryApiData=[];
      this.stationaryTableData=[];
      this.getMasterData('stationary');

    }
    this.approver=this.arrowData[i].approver;
    this.currentArrow=i;
   
  }

  ngAfterViewInit(){
    // this.dropdownForm.newForm.controls['type'].valueChanges.subscribe((val) => {
    //   if(val){
    //     this.getDropdownData('category',val);
    //     this.dropdownForm.newForm.controls['category'].enable();
    //   }
    //   else{
    //     this.dropdownForm.newForm.controls['category'].disable();
    //     this.dropdownForm.newForm.controls['sub_category'].disable();
    //     this.dropdownForm.newForm.controls['location'].disable();
    //   }
    // });
    this.dropdownForm.newForm.controls['category'].valueChanges.subscribe((val) => {
      if(val){
        let categorySel=_.findWhere(this.categoryOptions, {value:(this.dropdownForm.newForm.controls['category'].value)}).label;


        /***shuchi code starts ****/
        if (categorySel == 'New Recruit'){
            this.showEmployeesField = true;
        } else
          this.showEmployeesField = false;


        /****shuchi code ends  *****/
        
        if(categorySel=='New Recruit'){
          this.dropdownForm.newForm.controls['sub_category'].clearValidators();
          this.dropdownForm.newForm.controls['sub_category'].updateValueAndValidity();
          this.getDropdownData('masterdata','location');
          this.dropdownForm.newForm.controls['location'].enable();

          // this.dropdownForm.newForm.controls['location'].clearValidators();
          // this.dropdownForm.newForm.controls['location'].updateValueAndValidity();

          this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: 'sub_category' })].hideField = true;
          // this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: 'location' })].hideField = true;
        }
        else{
          this.dropdownForm.newForm.controls['sub_category'].setValidators([Validators.required]);
          this.dropdownForm.newForm.controls['sub_category'].updateValueAndValidity();

          // this.dropdownForm.newForm.controls['location'].setValidators([Validators.required]);
          // this.dropdownForm.newForm.controls['location'].updateValueAndValidity();

          this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: 'sub_category' })].hideField = false;
          // this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: 'location' })].hideField = false;
          this.getDropdownData('sub_category',val);
          this.dropdownForm.newForm.controls['sub_category'].enable();
        }
      }
      else{
        this.dropdownForm.newForm.controls['sub_category'].disable();
        this.dropdownForm.newForm.controls['location'].disable();
      }
    });
    this.dropdownForm.newForm.controls['sub_category'].valueChanges.subscribe((val) => {
      if(val){
        // if(this.typeRaiseRequest){
        //   let type=_.findWhere(this.sub_categoryOptions, {value:val}).type;
        //   if(type!=this.typeRaiseRequest){
        //     this.toasterService.showToaster('error','Not allowed to add sub category of different types.');
        //     return;
        //   }
          
        // }
        // else{
          this.getDropdownData('masterdata','location');
          if(this.url == 'raise-request' && this.tableData.length == 0)
            this.dropdownForm.newForm.controls['location'].enable();
        // }
      }
      else{
        this.dropdownForm.newForm.controls['location'].disable();
      }
    });
  }

  getDropdownData(masterType,type?){
    let obj={};
    if(masterType=="category"){
      obj= {'masterType':masterType};
    }
    else if(masterType=="sub_category"){
      obj= {'masterType':masterType,'category':type};
    }
    else if(masterType=="masterdata" && type=="location"){
      if(this.locationOptions.length)
      {
        return;
      }
      obj= {'masterType':masterType,'mastercode':type};
    }
    else if(masterType=="project"){
      obj= {'masterType':masterType};
    } else if(masterType == 'vendor')
      obj = {'masterType': masterType}

    return new Promise((resolve, reject) => {
      this.globalService.getRequest('procurement/getDropdownData',obj).subscribe(
        (response: any) => {

          if (response && response.sc == 1) {

            _.each(response.result, item => {
              item.value = item.id && item.id.toString();
              item.label = masterType=="masterdata"?item.master_value:item.name;
            });
            let options = JSON.parse(JSON.stringify(response.result));

            if(masterType == 'vendor'){
              this.vendorList = JSON.parse(JSON.stringify(response.result));
              return;
            }

            if(masterType=="project"){
              this.projectOptions=[...options];
              return;
            }

            if(masterType=="category"){
              console.log("options",options);
              
              this.categoryOptions=[...options];
            }
            else if(masterType=="sub_category"){
              console.log("suboptions",options);

              this.sub_categoryOptions=[...options];
            }
             
            if(masterType=="masterdata" && type=="location"){
              this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: 'location' })].options = options;
              this.locationOptions=[...options];
            }
            else{
              console.log("i was not in ",options);
              
              this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: masterType })].options = options;
            }
          }
          resolve();
        },
        (error: any) => {
          reject();
        }
      )
    });
  }

  raiseProcurement(){
    
    if(this.dropdownForm && this.dropdownForm.newForm.valid){
      if(this.typeRaiseRequest){
          let subtype=_.findWhere(this.sub_categoryOptions, {value:(this.dropdownForm.newForm.controls['sub_category'].value)}).type;
          if(subtype!=this.typeRaiseRequest){
            this.toasterService.showToaster('error','Not allowed to add sub category of different types.');
            return;
          }
          
        }
      this.isInfraSelected=false;
      this.requestRaised=true;
      this.dropdownForm.isFormInvalid = false;
      let subCatSel=this.dropdownForm.newForm.controls['sub_category'].value;
      console.log("subCatSel",subCatSel);
      if(subCatSel)
      this.typeRaiseRequest=_.findWhere(this.sub_categoryOptions, {value:(this.dropdownForm.newForm.controls['sub_category'].value)}).type;
      else
      this.typeRaiseRequest=2;
      // let type=1;
      // this.dropdownForm.newForm.controls['type'].disable();
      this.dropdownForm.newForm.controls['category'].disable();
    
    if(this.typeRaiseRequest==1){
      this.dropdownForm.newForm.controls['location'].disable();
      this.showTotalCostRow=true;
      this.tableHeader=["S.No.","Category","Sub Category","Value","Unit","Total Cost"];
      let obj={};
      let categorySel=_.findWhere(this.categoryOptions, {value:(this.dropdownForm.newForm.controls['category'].value)}).label;
      let sub_categorySel=_.findWhere(this.sub_categoryOptions, {value:(this.dropdownForm.newForm.controls['sub_category'].value)});
      obj["1S.No."]=this.tableData.length+1;
      obj["2Category"]=categorySel;
      obj["3Sub Category"]=sub_categorySel.label;
      obj["4Value"]=sub_categorySel.price;
      obj["5Unit"]="1";
      obj["6Total Cost"]=sub_categorySel.price?sub_categorySel.price:0; 
      this.tableData.push(obj);
      this.totalValue = this.tableData.reduce((s, f) => s + f["6Total Cost"], 0);

      let obj2={subcategory:this.dropdownForm.newForm.controls['sub_category'].value,category: this.dropdownForm.newForm.controls['category'].value, value: sub_categorySel.price, unit: "1",level:sub_categorySel.level};
      this.apiData.push(obj2);

    }

    else{
      // let categorySel=_.findWhere(this.categoryOptions, {value:(this.dropdownForm.newForm.controls['category'].value)}).label;
      this.showTotalCostRow=false;

      this.dropdownForm.newForm.controls['location'].disable();
        this.isInfraSelected=true;
        this.tableHeader=[];
        this.tableData=[];
        this.apiData=[];
      
      // if(categorySel=='Infra' || categorySel=='New Recruit' || categorySel=='Consummables'){
        this.hideAddBtn=true;
      //   if(categorySel=='Consummables'){
      //     this.stationarySubCategory=true;
      //     this.dropdownForm.newForm.controls['sub_category'].disable();          
      //   }
      //   this.dropdownForm.newForm.controls['location'].disable();
      //   this.isInfraSelected=true;
      //   this.tableHeader=[];
      //   this.tableData=[];
      //   this.apiData=[];
      // }      

      // else{
      //   this.dropdownForm.newForm.controls['location'].disable();
      //   this.tableHeader=["S.No.","Category","Sub Category"];
      //   let obj={};
      //   let sub_categorySel=_.findWhere(this.sub_categoryOptions, {value:(this.dropdownForm.newForm.controls['sub_category'].value)});
      //   obj["1S.No."]=this.tableData.length+1;
      //   obj["2Category"]=categorySel;
      //   obj["3Sub Category"]=sub_categorySel.label;
      //   // obj["4Description"]="";
      //   this.tableData.push(obj);


      // let obj2={subcategory:this.dropdownForm.newForm.controls['sub_category'].value};

      // this.apiData.push(obj2);
      // }

    }
  }
  else{
    this.dropdownForm.isFormInvalid=true;
  }
    
  }

  // worklocchanged(value,index,key){
  //   console.log("prooptions",this.projectOptions);    
  //   console.log("value",value,index,key);    
  //   this.tableData[index][key]=value;
  //   console.log("tabledata",this.tableData);
    
  // }

  

  onInputChangeName(event,value,index,key){
    this.tableData[index][key]=value;
    // this.apiData[index].description=value;
    console.log("tableData desc",this.tableData);
    console.log("apidata desc",this.apiData);
    
  }

  onStationaryInputChangeName(event,value,index,key){

    if(key=="5Unit"){
      this.stationaryApiData[index].unit=value;
      // console.log("iss",value,index,key);
      if(event && event.inputType && event.inputType=="insertFromPaste"){
        event.target.value = ""; 
        return false;
      }
  
      var regex = new RegExp(/^[0-9]*$/);
      if(!(regex.test(value))) {
        event.target.value = event.target.value.slice(0, -1); 
        return false;
      }
  
      let price=this.stationaryTableData[index]["6Cost Per Unit"];
      this.stationaryTableData[index]["7Total Cost"]=parseFloat(price)*parseFloat(value);    
      this.stationaryTotalValue = this.stationaryTableData.reduce((s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]), 0);
    this.stationaryTableData[index][key]=value;
    }
    else if(key=="6Cost Per Unit"){
      this.stationaryApiData[index].value=value;
      // console.log("iss",value,index,key);
      if(event && event.inputType && event.inputType=="insertFromPaste"){
        event.target.value = ""; 
        return false;
      }
  
      var regex = new RegExp(/^[0-9]*$/);
      if(!(regex.test(value))) {
        event.target.value = event.target.value.slice(0, -1); 
        return false;
      }
  
      let price=this.stationaryTableData[index]["5Unit"];
      this.stationaryTableData[index]["7Total Cost"]=parseFloat(price)*parseFloat(value);    
      this.stationaryTotalValue = this.stationaryTableData.reduce((s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]), 0);
    this.stationaryTableData[index][key]=value;   

    }
    else if(key=="4Remarks"){
      this.stationaryApiData[index].remarks=value;
      this.stationaryTableData[index][key]=value;
    }

  }

  onStationaryInputChange(event,value,index,key){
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


  onInputChange(event,value,index,key){
    this.apiData[index].unit=value;
    // console.log("iss",value,index,key);
    if(event && event.inputType && event.inputType=="insertFromPaste"){
      event.target.value = ""; 
      return false;
    }

    var regex = new RegExp(/^[0-9]*$/);
    if(!(regex.test(value))) {
      event.target.value = event.target.value.slice(0, -1); 
      return false;
    }

    // if(key=="5Unit"){
    let price=this.tableData[index]["4Value"];
    // console.log("price",price);
    this.tableData[index]["6Total Cost"]=parseFloat(price)*parseFloat(value);    
    this.totalValue = this.tableData.reduce((s, f) => s + f["6Total Cost"], 0);
    // }
    
    // else{
    //   let price=this.tableData[index]["5Value"];
    // console.log("price",price);
    // this.tableData[index]["7Total Cost"]=parseFloat(price)*parseFloat(value);
    
    // this.totalValue = this.tableData.reduce((s, f) => s + f["7Total Cost"], 0);
    // }
  
  this.tableData[index][key]=value;
  
  }

  onStationarySelectFile(event){
    if (event.target.files && event.target.files[0]) {
      _.each(event.target.files, eventList => {
        if (this.allowedFormats.indexOf(eventList.name.split('.')[eventList.name.split('.').length - 1].toLowerCase()) > -1) {
          if (eventList.size > 10485760) {
            return this.toasterService.showToaster('error','file size is too large, allowed maximum size is 10 MB.');
          }
          else {
            console.log("eventList iss", eventList);
            this.stationaryPropertyAttachments.push(eventList);
            console.log("stationaryPropertyAttachments iss", this.stationaryPropertyAttachments);
            this.fileDetails=this.stationaryPropertyAttachments.length.toString()+" file(s) selected";
          }
        }
        else {
          this.toasterService.showToaster('error',`Invalid file format.The allowed file formats are ${this.allowedFormats.toString()}`);
          eventList.target.files[0] = null;
        }
      });

    }

  }

  onSelectFile(event){
    if (event.target.files && event.target.files[0]) {
      _.each(event.target.files, eventList => {
        if (this.allowedFormats.indexOf(eventList.name.split('.')[eventList.name.split('.').length - 1].toLowerCase()) > -1) {
          if (eventList.size > 10485760) {
            return this.toasterService.showToaster('error','file size is too large, allowed maximum size is 10 MB.');
          }
          else {
            console.log("eventList iss", eventList);
            this.propertyAttachments.push(eventList);
            console.log("propertyAttachments iss", this.propertyAttachments);
            this.fileDetails=this.propertyAttachments.length.toString()+" file(s) selected";
          }
        }
        else {
          this.toasterService.showToaster('error',`Invalid file format.The allowed file formats are ${this.allowedFormats.toString()}`);
          eventList.target.files[0] = null;
        }
      });

    }

  }

  stationaryDeleteItem(i){
    this.stationaryTableData.splice(i,1);
    this.stationaryApiData.splice(i,1);   
    this.stationaryTotalValue = this.stationaryTableData.reduce((s, f) => parseFloat(s) + parseFloat(f["7Total Cost"]), 0);
    if(i<this.stationaryTableData.length){
      for(let j=i;j<=this.stationaryTableData.length;j++)
      {
        this.stationaryTableData[j]["1S.No."]=j+1;
      }
    }         
  }

  deleteItem(i){
    this.tableData.splice(i,1);
    this.apiData.splice(i,1);
    this.totalValue = this.tableData.reduce((s, f) => s + f["6Total Cost"], 0);

    if(i<this.tableData.length){
      for(let j=i;j<=this.tableData.length;j++)
      {
        this.tableData[j]["1S.No."]=j+1;
      }
    }

    if(this.url == 'raise-request' && this.tableData.length == 0){
      this.dropdownForm.newForm.controls['category'].enable();
      this.requestRaised = false;
    }
  }

  stationaryRemove(i){ 
    if(this.stationaryPropertyAttachments && this.stationaryPropertyAttachments.length){
      this.stationaryPropertyAttachments.splice(i,1); 
      this.stationaryPropertyAttachments.length?this.fileDetails=this.stationaryPropertyAttachments.length.toString()+" file(s) selected":this.fileDetails="Click to upload or Drag your files here for attachments.";   
    }
  }

  remove(i){   
    if(this.propertyAttachments && this.propertyAttachments.length){
      this.propertyAttachments.splice(i,1); 
      this.propertyAttachments.length?this.fileDetails=this.propertyAttachments.length.toString()+" file(s) selected":this.fileDetails="Click to upload or Drag your files here for attachments.";   
    }
  }

  onCancelClick(){
    this.router.navigate([`/procurement`]);
  }
  
  onFormSubmit(){  
    this.reasonRequired=false;
    this.employeeNamesRequired=false;
    if(this.reasonOfRequest.trim()==""){
      this.reasonOfRequest=this.reasonOfRequest.trim();
      this.reasonRequired=true;
      
      if(this.employeeNames.trim()=="" && this.showEmployeesField){
        this.employeeNames=this.employeeNames.trim();
        this.employeeNamesRequired=true;
      }
      return;
    } 
     
      let formData = new FormData();
      formData.append('category',this.dropdownForm.newForm.controls['category'].value);
      formData.append('location',this.dropdownForm.newForm.controls['location'].value)
      if(this.isInfraSelected){
        
      }
      else{
        formData.append('data',JSON.stringify(this.apiData));
      }

      let categorySel=_.findWhere(this.categoryOptions, {value:(this.dropdownForm.newForm.controls['category'].value)}).label;

      if(categorySel=="Consummables" || categorySel=="Infra"){
        formData.append('subcategory_id',this.dropdownForm.newForm.controls['sub_category'].value)
      }
      
      formData.append('description',this.employeeNames);      
      formData.append('type',this.typeRaiseRequest?this.typeRaiseRequest:2);
      formData.append('reason',this.reasonOfRequest);
      _.each(this.propertyAttachments, item => {
        formData.append('file', item);
      });
      
      this.sweetAlert.confirm(`Are you sure you want to raise this request?`).then((value) => {
        this.apihitting = true;
        this.globalService.fileSelected(formData, 'procurement/raiseRequest').then(() => {          
          // this.dropdownForm.newForm.reset();
          // this.requestRaised=false;
          // this.stationarySubCategory=false;
          // this.hideAddBtn=false;
          // this.reasonOfRequest="";
          // this.propertyAttachments=[];
          // this.apiData=[];
          // this.tableData=[];
          // this.tableHeader=[];
          // this.dropdownForm.newForm.controls['type'].enable();
          // this.dropdownForm.newForm.controls['category'].disable();
          // this.dropdownForm.newForm.controls['sub_category'].disable();
          // this.dropdownForm.newForm.controls['location'].disable();
          // this.fileDetails="Click to upload or Drag your files here for attachments.";
          this.router.navigate([`/procurement`]);
          this.toasterService.showToaster('success',`Request raised successfully.`);
          this.apihitting = false;
        }).catch((err) => {
          this.apihitting = false;
          console.log('err123', err);
        });

      }).catch((value) => {
        this.apihitting = false;
      });
      
  }

  viewHistory(){
    this.historyDisplay = true;
  }

  ngOnDestroy(){
    if(this.headerSub)
      this.headerSub.unsubscribe();
  }

}
