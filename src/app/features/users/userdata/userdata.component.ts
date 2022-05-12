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
  form: FormGroup;
  checks: boolean;
  p : number = 1;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  config: { itemsPerPage: number; currentPage: number; totalItems: any; };
  PartyRoles: any;
  beforeUpdate: boolean;
  isAllChecked: boolean;
  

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
   const userlist = this.data.filter(e => e.isChecked);
   if( userlist.length>=1){ 
    let obj = { masterType:'bulk-user-update',data : userlist}
   console.log('frrgvtrtgtgytgytgytbytbtyb' , obj)
    this.globalService.putRequest('master/update',obj).subscribe(
      (res:any)=>{
       console.log('hxbdexbexbehx' , res)  
       this.loading=false
        if( res.sc==1){
          this.beforeUpdate = false;
          this.data= res.result.message;
          console.log('enjenckjervr', res)
          this.toaster.showToaster('success',"User Updated successfully");   
        }
      }
    )
  }else {
    this.loading=false;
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
  this.toaster.showToaster('success', "User Updated successfully"); 
}


  onFileChange(evt:any){
    const target: DataTransfer=<DataTransfer>(evt.target);
  if (target.files.length == 3) throw new Error('Cannot Use Multiple Files');
  const reader: FileReader =new FileReader();
 this.beforeUpdate = true;
 reader.onload = (e:any) => {
   const bstr: string =e.target.result;
   const wb: XLSX.WorkBook = XLSX.read (bstr, {type: 'binary'});
   this.display=true
   const wsname : string =wb.SheetNames[0];
   const ws : XLSX.WorkSheet = wb.Sheets[wsname];
   console.log(ws, "wjhdgeyhdejhdcjgdjechbkecj" )
   
   const data = (XLSX.utils.sheet_to_json(ws, {header:1, range: 1}));

   console.log(data, 'bdjbcbjbchujddhocfhu')
   if(data){
    _.each(data ,item =>{
    var  tempitem ={
    name : item[0],
    company :item[1],
    contact :item[2],
    email :item[3],
    level :item[4],
    role :item[5],
    hod_email :item[6],
    bu_head_email :item[7],
    cfo_email :item[8],
    gcfo_email :item[9],
    cost_admin1_email : item[10],
    cost_admin2_email : item[11],
    it1_email: item[12],
    it2_email: item[13],
    it3_email:item[14],
    isChecked: false
 }
 console.log ( tempitem , "jnxdjjdjijjfj");

 

 this.data.push(tempitem);
});
}

};
console.log ( this.data , "jnxdjjdhdbcdbchjedbcfjhbchjijjfj");
  
 reader.readAsBinaryString(target.files[0]);
 let apiresponse;
 this.globalService.getRequest('master/get-users').subscribe(
  (res: any) => {
    console.log('response checking' , res)
     if (res ){
       apiresponse=res.result
     }
    console.log('mayur api',apiresponse) 

  },
  
);
   this.data=this.data.filter(user=>{
   let userfinal;
   for(let i=1; i<=apiresponse.length; i++){
     if(apiresponse[i].email=user.email){
       userfinal=apiresponse;
       console.log('userfinal',userfinal)
       break
     }
   }
    
 })

  let changed = this.data.filter( function( p, idx ) {
    return Object.keys(p).some( function( prop ) {
      return p[prop] !== apiresponse[idx][prop];
    })
  })
  
  console.log(changed)
 }
 
}
