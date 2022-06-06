import { Component, OnInit, ViewChild } from '@angular/core';
import * as XLSX from 'xlsx';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { MatPaginator } from '@angular/material';
import { FormBuilder,FormGroup, FormArray, FormControl,Validators } from '@angular/forms';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import {MatDialogRef} from '@angular/material'
import * as _ from 'underscore';

@Component({
  selector: 'app-userdata',
  templateUrl: './userdata.component.html',
  styleUrls: ['./userdata.component.scss']
})
export class UserdataComponent implements OnInit {
  data = Array();
  apiresponse = Array();
  collection: any;
  loading = false;
  display : boolean;
  click : boolean = false;
  clicked = false;
  disabled:boolean;
  apihitting = false
  form: FormGroup;
  checks: boolean;
  p : number = 1;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  config: { itemsPerPage: number; currentPage: number; totalItems: any; };
  PartyRoles: any;
  beforeUpdate: boolean;
  isAllChecked: boolean;
  isExcelFile: boolean;
  check: boolean;

  constructor( private fb:FormBuilder , private globalService:GlobalService ,private dialogRef: MatDialogRef<UserdataComponent>, private toaster:ToasterService) {
    this.beforeUpdate = true;
    this.form =this.fb.group({
      checkArray : this.fb.array([]),
    })
  }
  ngOnInit(): void {
    
  }
    
   


  submitForm(){
    console.log
  }

  onCancelClick(event){
    this.display = false;
    
  }
  
   bulk(e , data){
     const checked = e.target.checked;
     this.isAllChecked = checked;
     data.forEach(e => {
       e.isChecked = checked;
     });
   }


   
 toggelCheck(e,data){
    data.isChecked = !data.isChecked;
    if(!data.isChecked) this.isAllChecked = false;
 }
   


onupdateClick(event){
   this.loading=true;
  this.check=true;
  this.apihitting = true;
   event.target.disabled = true;
   const userlist = this.data.filter(e => e.isChecked);
   if( userlist.length>=1){ 
   let obj = { masterType:'bulk-user-update',data : userlist}
   console.log('frrgvtrtgtgytgytgytbytbtyb' , obj)
    this.globalService.putRequest('master/update',obj).subscribe(
      (res:any)=>{
        this.apihitting = false;
       console.log('hxbdexbexbehx' , res)  
       this.loading=false;  
        if( res.sc==1){
          this.beforeUpdate = false;
          this.apihitting = false;
          this.data= res.result.message;
          this.toaster.showToaster('success',"User Updated successfully");
           
        }
      }
    )
  }else {
    this.loading=false;
    this.apihitting=false;
    event.target.disabled = false;
    this.toaster.showToaster('error',"Please Select atleast one record");  
  }
}


closeall(){
  this.dialogRef.close();
}

onCheckboxChange(e) {
  const website: FormArray = this.form.get('website') as FormArray;
 
  if (e.target.checked) {
    website.push(new FormControl(e.target.value));
  } else {
     const index = website.controls.findIndex(x => x.value === e.target.value);
     website.removeAt(index);
  }
}
  
reloadpage(){
  window.location.reload();
}


  onFileChange(evt:any){
    const target: DataTransfer=<DataTransfer>(evt.target);
    this.isExcelFile = !!target.files[0]?.name.match(/(.xls|.xlsx)/);
  
  if (target.files.length == 3) throw new Error('Cannot Use Multiple Files');
  const reader: FileReader =new FileReader();
 this.beforeUpdate = true;
 const excelData = [];
 reader.onload = (e:any) => {
   const bstr: string =e.target.result;
   const wb: XLSX.WorkBook = XLSX.read (bstr, {type: 'binary'});
   this.display=true
   const wsname : string =wb.SheetNames[0];
   const ws : XLSX.WorkSheet = wb.Sheets[wsname];
   console.log(ws, "wjhdgeyhdejhdcjgdjechbkecj" )
   
   const data = (XLSX.utils.sheet_to_json(ws, {header:1, range: 1}));

   if(data){
    _.each(data ,item =>{
    var  tempitem ={
    name : item[0]?.trim(),
    company :item[1]?.trim(),
    contact :item[2]?.trim(),
    email :item[3]?.trim(),
    level :item[4],
    role :item[5]?.trim(),
    hod_email :item[6]?.trim(),
    bu_head_email :item[7]?.trim(),
    cfo_email :item[8]?.trim(),
    gcfo_email :item[9]?.trim(),
    cost_admin1_email : item[10]?.trim(),
    cost_admin2_email : item[11]?.trim(),
    it1_email: item[12]?.trim(),
    it2_email: item[13]?.trim(),
    it3_email:item[14]?.trim(),
    isChecked: false
 }

 excelData.push(tempitem);
 console.log(excelData,'exceldata')
});
}

};
  
 reader.readAsBinaryString(target.files[0]);
 this.globalService.getRequest('master/get-users').subscribe(
  (res: any) => {
    console.log('response checking' , res)
     if (res ){
       const apiresponse = res.result;
       this.data = excelData.filter( function( u, idx ) {
        let index = -1;
        for(let i = 0; i < apiresponse.length; i++){
          if(apiresponse[i].email == u.email){
            index = i;
            break;
          }
        }
        const user = apiresponse[index];
    
        if(user){
          user.role= user.role==1? 'Admin' : 'User'
          console.log('Checkk---------------',u.name,'---',user.name)
          return (
               u.name != user.name
            || u.company != user.company_name
            || u.contact != user.contactno
            || u.email != user.email
            || u.level != user.level
            || u.role != user.role
            || u.hod_email != user.hod_email
            || u.bu_head_email != user.bu_email
            || u.cfo_email != user.cfo_email
            || u.gcfo_email != user.gcfo_email
            || u.cost_admin1_email !=  user.cost_admin1_email
            || u.cost_admin2_email !=  user.cost_admin2_email
            || u.it1_email !=  user.it_l1_email
            || u.it2_email !=  user.it_l2_email
            || u.it3_email != user.it_l3_email
          )
        }
        return false;
      });
     }

  });

  
  
  // this.data = changed;
  // console.log(changed)
 }
 
}
