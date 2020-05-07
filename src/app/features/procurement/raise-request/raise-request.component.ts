import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { FormField } from 'src/app/shared/dynamic-form/interface/form-field.interface';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import * as _ from 'underscore';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth/auth.service';

@Component({
  selector: 'app-raise-request',
  templateUrl: './raise-request.component.html',
  styleUrls: ['./raise-request.component.scss']
})
export class RaiseRequestComponent implements OnInit, AfterViewInit {
  categoryOptions:any=[];
  sub_categoryOptions:any=[];
  projectOptions:any=[];
  locationOptions:any=[];
  tableHeader:any=[];
  tableData:any=[];
  apiData:any=[];
  arrowData:any=[];
  approversDataArray:any=[];
  raisedTableData:any=[];
  currentArrow:number=0;
  id:number=0;
  userid:number=0;
  viewType:number=0;
  approver:string="";
  propertyAttachments:any=[];
  allowedFormats: any[] = ['pdf','jpeg','png','jpg','xls','xlsx'];
  fileDetails:string="Drag your files here or click in this area.";
  totalValue:string="";
  reasonOfRequest:string="";
  reasonRequired:boolean=false;
  requestRaised:boolean=false;
  isInfraSelected:boolean=false;
  showTotalCostRow:boolean=false;
  showArrowData:boolean=false;
  showRaiseRequest:boolean=false;
  showUserView:boolean=false;
  showApproveRequest:boolean=false;
  apihitting:boolean=false;
  apihitting2:boolean=false;
  @ViewChild('dropdownForm') dropdownForm;
  formFieldDropdownArray: FormField[] = [
    {
      label: 'Type',
      placeholder: 'Type',
      control_name: 'type',
      inputType: 'single-select',
      options: [{ label: 'Standard', value: '1' }, { label: 'Non-Standard', value: '2' }],
      validations: [Validators.required, Validators.maxLength(100)],
      field_width: 'col-md-3 col-from'
    },
    {
      label: 'Category',
      placeholder: 'Category',
      control_name: 'category',
      inputType: 'single-select',
      options: [],
      disable:true,
      validations: [Validators.required, Validators.maxLength(100)],
      field_width: 'col-md-3 col-from'
    },
    {
      label: 'Sub Category',
      placeholder: 'Sub Category',
      control_name: 'sub_category',
      inputType: 'single-select',
      options: [],
      disable:true,
      validations: [],
      field_width: 'col-md-3 col-from',
      hideField: false
    },
    {
      label: 'Location',
      placeholder: 'Location',
      control_name: 'location',
      inputType: 'single-select',
      options: [],
      disable:true,
      validations: [],
      field_width: 'col-md-3 col-from',
      hideField: false
    },
  ];

  constructor(private globalService:GlobalService,private toasterService:ToasterService,private sweetAlert:SweetAlertService, 
    private router: Router,private route:ActivatedRoute,private authInfo: AuthService) {

    this.route.params.subscribe(
      (params:any)=>{
        if(params && params['id'])
           this.id = +window.atob(params['id']);    

           if(params && params['type'])
           this.viewType = +window.atob(params['type']); 
           
      });

      this.route.url.subscribe((url: any)=>{
        if(url && url[0].path == "raise-request")
        {          
          console.log("url raise iss",url);
          this.showRaiseRequest=true;
          this.showArrowData=false;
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
        }   
            
      });
    
    
    // masterType : project

   }

  ngOnInit(): void {
  }

  getArrowData(){
    this.arrowData=[{level:"Level 1",approver:"Vibhor(Approved)"},{level:"Level 2",approver:"Yashneet(Pending)"},{level:"Level 3",approver:"Avinash(Pending)"}];
    this.approver=this.arrowData[0].approver;
  }

  getApproveforRaisedDataById(){

    return new Promise((resolve,reject)=>{
      this.globalService.putRequest('procurement/getRaiseDataId',{id:this.id}).subscribe(
      (response:any)=>{    
        if(response && response.sc==1){ 
          this.apiData=response.result[0];
          this.approversDataArray=response.result[1];
          this.reasonOfRequest=response.result[2][0].raise_reason;

          let initObj={levelname:"Raised",approver:""};
          this.arrowData.push(initObj);
      
          _.each(response.result[1],item=>{
            let obj={};
            obj["level"]=item.approvar_level_id;
            obj["levelname"]=item.approvar_level;
            let str1=item.approvar_name;
            let str2=item.approval_status_name?item.approval_status_name:"Pending";
            obj["approver"]=str1.concat('(',str2,')');
            this.arrowData.push(obj);
          });

          console.log("arrow data",this.arrowData);
          

          this.approver=this.arrowData[0].approver;

        if(this.viewType==1){
          this.showTotalCostRow=true;
          this.tableHeader=["S.No.","Category","Sub Category","Location","Value","Unit","Total Cost"];
          _.each(this.apiData,item =>{
            let obj={};
            obj["1S.No."]=this.tableData.length+1;
            obj["2Category"]=item.category_name;
            obj["3Sub Category"]=item.subcategory_name;
            obj["4Location"]=item.location_name;
            obj["5Value"]=item.value;
            obj["6Unit"]=item.unit;
            obj["7Total Cost"]=item.price; 
            this.tableData.push(obj);
          });         
          this.raisedTableData=this.tableData;          
          this.totalValue = this.tableData.reduce((s, f) => s + f["7Total Cost"], 0);
    
        }
    
        else{
          this.showTotalCostRow=false;
          if(response.result[0][0].category_name=='Infra' || response.result[0][0].category_name=='New Recruit'){
            this.isInfraSelected=true;
            this.tableHeader=[];
            this.tableData=[];
            this.apiData=[];
          }
       
         
    
          else{            
            this.tableHeader=["S.No.","Category","Sub Category","Location","Description"];
            
            _.each(this.apiData,item =>{
              let obj={};
              obj["1S.No."]=this.tableData.length+1;
              obj["2Category"]=item.category_name;
              obj["3Sub Category"]=item.subcategory_name;
              obj["4Location"]=item.location_name;
              obj["5Description"]=item.description;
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

  onApproveRejectClick(status){

    let approvar_level_id=_.findWhere(this.approversDataArray, {approver_id:this.userid}).approvar_level_id;

    this.approversDataArray
    
      this.sweetAlert.confirm(`Are you sure you want to ${status==1?" approve ":" reject "} this request?`).then((value) => {
        if(status==1){
          this.apihitting = true;
        }
        else{
          this.apihitting2 = true;
        }
        return new Promise((resolve, reject) => {
          this.globalService.postRequest('procurement/approveRequest',{approval_status:status,header_id:this.id,level:approvar_level_id,approver_id:this.userid}).subscribe(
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

  getRaisedDataById(){

    return new Promise((resolve,reject)=>{
      this.globalService.putRequest('procurement/getRaiseDataId',{id:this.id,user:1}).subscribe(
      (response:any)=>{    
        if(response && response.sc==1){ 
          this.apiData=response.result[0];
          this.reasonOfRequest=response.result[2][0].raise_reason;

          let initObj={levelname:"Raised",approver:""};
          this.arrowData.push(initObj);
      
          _.each(response.result[1],item=>{
            let obj={};
            obj["level"]=item.approvar_level_id;
            obj["levelname"]=item.approvar_level;
            let str1=item.approvar_name;
            let str2=item.approval_status_name?item.approval_status_name:"Pending";
            obj["approver"]=str1.concat('(',str2,')');
            this.arrowData.push(obj);
          });

          console.log("arrow data",this.arrowData);
          

          this.approver=this.arrowData[0].approver;

        if(this.viewType==1){
          this.showTotalCostRow=true;
          this.tableHeader=["S.No.","Category","Sub Category","Location","Value","Unit","Total Cost"];
          _.each(this.apiData,item =>{
            let obj={};
            obj["1S.No."]=this.tableData.length+1;
            obj["2Category"]=item.category_name;
            obj["3Sub Category"]=item.subcategory_name;
            obj["4Location"]=item.location_name;
            obj["5Value"]=item.value;
            obj["6Unit"]=item.unit;
            obj["7Total Cost"]=item.price; 
            this.tableData.push(obj);
          });         
          this.raisedTableData=this.tableData;          
          this.totalValue = this.tableData.reduce((s, f) => s + f["7Total Cost"], 0);
    
        }
    
        else{
          this.showTotalCostRow=false;
          if(response.result[0][0].category_name=='Infra' || response.result[0][0].category_name=='New Recruit'){
            this.isInfraSelected=true;
            this.tableHeader=[];
            this.tableData=[];
            this.apiData=[];
          }
       
         
    
          else{            
            this.tableHeader=["S.No.","Category","Sub Category","Location","Description"];
            
            _.each(this.apiData,item =>{
              let obj={};
              obj["1S.No."]=this.tableData.length+1;
              obj["2Category"]=item.category_name;
              obj["3Sub Category"]=item.subcategory_name;
              obj["4Location"]=item.location_name;
              obj["5Description"]=item.description;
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

  downloadFile(){}

  onLevelClick(i,level){
    this.tableData=[];
    this.approver=this.arrowData[i].approver;
    this.currentArrow=i;
    if(i==0){
      this.tableData=this.raisedTableData;
      this.totalValue = this.tableData.reduce((s, f) => s + f["7Total Cost"], 0);
    
    }
    else{
      if(this.viewType==1){
        this.showTotalCostRow=true;
        _.each(this.apiData,item =>{
          if(level==item.level){
            let obj={};
            obj["1S.No."]=this.tableData.length+1;
            obj["2Category"]=item.category_name;
            obj["3Sub Category"]=item.subcategory_name;
            obj["4Location"]=item.location_name;
            obj["5Value"]=item.value;
            obj["6Unit"]=item.unit;
            obj["7Total Cost"]=item.price; 
            this.tableData.push(obj);
          }          
        });                 
        this.totalValue = this.tableData.reduce((s, f) => s + f["7Total Cost"], 0);
  
      }
      else{

        this.showTotalCostRow=false;
        if(this.apiData[0].category_name=='Infra' || this.apiData[0].category_name=='New Recruit'){
          this.isInfraSelected=true;
          this.tableHeader=[];
          this.tableData=[];
          this.apiData=[];
        }
        else{            
          this.tableHeader=["S.No.","Category","Sub Category","Location","Description"];
          
          _.each(this.apiData,item =>{
            let obj={};
            obj["1S.No."]=this.tableData.length+1;
            obj["2Category"]=item.category_name;
            obj["3Sub Category"]=item.subcategory_name;
            obj["4Location"]=item.location_name;
            obj["5Description"]=item.description;
            this.tableData.push(obj);
          });         
          this.raisedTableData=this.tableData;    
        }
  
      }
    }
  }

  ngAfterViewInit(){
    this.dropdownForm.newForm.controls['type'].valueChanges.subscribe((val) => {
      if(val){
        this.getDropdownData('category',val);
        this.dropdownForm.newForm.controls['category'].enable();
      }
      else{
        this.dropdownForm.newForm.controls['category'].disable();
        this.dropdownForm.newForm.controls['sub_category'].disable();
        this.dropdownForm.newForm.controls['location'].disable();
      }
    });
    this.dropdownForm.newForm.controls['category'].valueChanges.subscribe((val) => {
      if(val){
        let categorySel=_.findWhere(this.categoryOptions, {value:(this.dropdownForm.newForm.controls['category'].value)}).label;
        
        if((categorySel=='Infra' || categorySel=='New Recruit') && this.dropdownForm.newForm.controls['type'].value==2){
          this.dropdownForm.newForm.controls['sub_category'].clearValidators();
          this.dropdownForm.newForm.controls['sub_category'].updateValueAndValidity();

          this.dropdownForm.newForm.controls['location'].clearValidators();
          this.dropdownForm.newForm.controls['location'].updateValueAndValidity();

          this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: 'sub_category' })].hideField = true;
          this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: 'location' })].hideField = true;
        }
        else{
          this.dropdownForm.newForm.controls['sub_category'].setValidators([Validators.required]);
          this.dropdownForm.newForm.controls['sub_category'].updateValueAndValidity();

          this.dropdownForm.newForm.controls['location'].setValidators([Validators.required]);
          this.dropdownForm.newForm.controls['location'].updateValueAndValidity();

          this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: 'sub_category' })].hideField = false;
          this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: 'location' })].hideField = false;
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
        this.getDropdownData('masterdata','location');
        this.dropdownForm.newForm.controls['location'].enable();
      }
      else{
        this.dropdownForm.newForm.controls['location'].disable();
      }
    });
  }

  getDropdownData(masterType,type){
    let obj={};
    if(masterType=="category"){
      obj= {'masterType':masterType,'type':type};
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
    }
    return new Promise((resolve, reject) => {
      this.globalService.getRequest('procurement/getDropdownData',obj).subscribe(
        (response: any) => {

          if (response && response.sc == 1) {

            _.each(response.result, item => {
              item.value = item.id && item.id.toString();
              item.label = masterType=="masterdata"?item.master_value:item.name;
            });
            let options = JSON.parse(JSON.stringify(response.result));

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
    // console.log("this.dropdownForm.newForm iss",this.dropdownForm.newForm);
    console.log("sub_categoryOptions",this.sub_categoryOptions);
    console.log("categoryOptions",this.categoryOptions);

    if(this.dropdownForm && this.dropdownForm.newForm.valid){
      this.isInfraSelected=false;
      this.requestRaised=true;
      this.dropdownForm.isFormInvalid = false;
    
    if(this.dropdownForm.newForm.controls['type'].value==1){
      this.showTotalCostRow=true;
      this.dropdownForm.newForm.controls['type'].disable();
      this.tableHeader=["S.No.","Category","Sub Category","Value","Unit","Total Cost"];
      let obj={};
      let locationSel=_.findWhere(this.locationOptions, {value:(this.dropdownForm.newForm.controls['location'].value)}).label;
      let categorySel=_.findWhere(this.categoryOptions, {value:(this.dropdownForm.newForm.controls['category'].value)}).label;
      let sub_categorySel=_.findWhere(this.sub_categoryOptions, {value:(this.dropdownForm.newForm.controls['sub_category'].value)});
      obj["1S.No."]=this.tableData.length+1;
      obj["2Category"]=categorySel;
      obj["3Sub Category"]=sub_categorySel.label;
      obj["4Value"]=sub_categorySel.price;
      obj["5Unit"]="";
      obj["6Total Cost"]=sub_categorySel.price; 
      // obj["location"]=this.dropdownForm.newForm.controls['location'].value;
      this.tableData.push(obj);
      this.totalValue = this.tableData.reduce((s, f) => s + f["6Total Cost"], 0);

      let obj2={location: this.dropdownForm.newForm.controls['location'].value,locationname:locationSel, subcategory:this.dropdownForm.newForm.controls['sub_category'].value,subcategoryname:sub_categorySel.label, category: this.dropdownForm.newForm.controls['category'].value,categoryname:categorySel, value: sub_categorySel.price, unit: "",level:sub_categorySel.level};

      this.apiData.push(obj2);
      console.log("tableData iss",this.tableData);
      console.log("apiData iss",this.apiData);

    }

    else{
      let categorySel=_.findWhere(this.categoryOptions, {value:(this.dropdownForm.newForm.controls['category'].value)}).label;
      this.showTotalCostRow=false;
      this.dropdownForm.newForm.controls['type'].disable();
      this.dropdownForm.newForm.controls['category'].disable();
      if(categorySel=='Infra' || categorySel=='New Recruit'){
        this.isInfraSelected=true;
        this.tableHeader=[];
        this.tableData=[];
        this.apiData=[];
      }
      // if(categorySel=="New Recruit"){
      //   this.showTotalCostRow=true;
      //   this.tableHeader=["S.No.","Category","Sub Category","Candidate Name","Value","Unit","Total Cost"];
      // let obj={};      
      // let sub_categorySel=_.findWhere(this.sub_categoryOptions, {value:(this.dropdownForm.newForm.controls['sub_category'].value)});
      // obj["1S.No."]=this.tableData.length+1;
      // obj["2Category"]=categorySel;
      // obj["3Sub Category"]=sub_categorySel.label;
      // obj["4Candidate Name"]="";
      // obj["5Value"]=sub_categorySel.price;
      // obj["6Unit"]="";
      // obj["7Total Cost"]=sub_categorySel.price; 
      // this.tableData.push(obj);
      // this.totalValue = this.tableData.reduce((s, f) => s + f["7Total Cost"], 0);
      // }
      // else if(categorySel=="Infra"){
      //   this.showTotalCostRow=true;        
      //   this.tableHeader=["S.No.","Category","Sub Category","Project","Value","Unit","Total Cost"];
      // let obj={};      
      // let sub_categorySel=_.findWhere(this.sub_categoryOptions, {value:(this.dropdownForm.newForm.controls['sub_category'].value)});
      // obj["1S.No."]=this.tableData.length+1;
      // obj["2Category"]=categorySel;
      // obj["3Sub Category"]=sub_categorySel.label;
      // obj["4Project"]="";
      // obj["5Value"]=sub_categorySel.price;
      // obj["6Unit"]="";
      // obj["7Total Cost"]=sub_categorySel.price; 
      // this.tableData.push(obj);
      // this.totalValue = this.tableData.reduce((s, f) => s + f["7Total Cost"], 0);

      // }

      else{
        
        this.tableHeader=["S.No.","Category","Sub Category","Description"];
        let obj={};
        let sub_categorySel=_.findWhere(this.sub_categoryOptions, {value:(this.dropdownForm.newForm.controls['sub_category'].value)});
        let locationSel=_.findWhere(this.locationOptions, {value:(this.dropdownForm.newForm.controls['location'].value)}).label;
        obj["1S.No."]=this.tableData.length+1;
        obj["2Category"]=categorySel;
        obj["3Sub Category"]=sub_categorySel.label;
        obj["4Description"]="";
        this.tableData.push(obj);


      let obj2={location: this.dropdownForm.newForm.controls['location'].value, locationname:locationSel, subcategory:this.dropdownForm.newForm.controls['sub_category'].value,subcategoryname:sub_categorySel.label, category: this.dropdownForm.newForm.controls['category'].value,categoryname:categorySel, description: ""};

      this.apiData.push(obj2);
      }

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
    this.apiData[index].description=value;
    console.log("tableData desc",this.tableData);
    console.log("apidata desc",this.apiData);
    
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

  onSelectFile(event){
    console.log('EEEEEEEEEEEE', event.target.files);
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

  deleteItem(i){
    this.tableData.splice(i,1);
    this.apiData.splice(i,1);

    console.log("tableData desc",this.tableData);
    console.log("apidata desc",this.apiData);
  }

  remove(i){   
    if(this.propertyAttachments && this.propertyAttachments.length){
      this.propertyAttachments.splice(i,1); 
      this.propertyAttachments.length?this.fileDetails=this.propertyAttachments.length.toString()+" file(s) selected":this.fileDetails="Drag your files here or click in this area.";   
    }
  }

  onCancelClick(){
    this.router.navigate([`/procurement`]);
  }
  
  onFormSubmit(){  
    this.reasonRequired=false;
    if(this.reasonOfRequest.trim()==""){
      this.reasonOfRequest=this.reasonOfRequest.trim();
      this.reasonRequired=true;
      return;
    }  
      let formData = new FormData();
      if(this.isInfraSelected){
        formData.append('category',this.dropdownForm.newForm.controls['category'].value)
      }
      else{
        formData.append('data',JSON.stringify(this.apiData));
      }
      
      formData.append('type',this.dropdownForm.newForm.controls['type'].value);
      formData.append('reason',this.reasonOfRequest);
      _.each(this.propertyAttachments, item => {
        formData.append('file', item);
      });
      
      this.sweetAlert.confirm(`Are you sure you want to raise this request?`).then((value) => {
        this.apihitting = true;
        this.globalService.fileSelected(formData, 'procurement/raiseRequest').then(() => {
          this.dropdownForm.newForm.reset();
          this.requestRaised=false;
          this.reasonOfRequest="";
          this.propertyAttachments=[];
          this.apiData=[];
          this.tableData=[];
          this.tableHeader=[];
          this.dropdownForm.newForm.controls['type'].enable();
          this.dropdownForm.newForm.controls['category'].disable();
          this.dropdownForm.newForm.controls['sub_category'].disable();
          this.dropdownForm.newForm.controls['location'].disable();
          this.fileDetails="Drag your files here or click in this area.";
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

}
