import { AbstractControl } from "@angular/forms";
export function checkSapceValidator(control : AbstractControl) : { [key : string] : boolean} | null {
    if(control.value ){
        if(/^\s*$/.test(control.value) ){
            return { 'checkspace': true };
        }
        return null;
    }
   
}