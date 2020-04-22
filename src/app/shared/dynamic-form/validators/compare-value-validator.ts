import { FormGroup, ValidatorFn } from '@angular/forms';
import * as _ from 'underscore';

export function compareValueValidator(obj:any): ValidatorFn {
  console.log("compareeeeeeeee");
  
  return (group: FormGroup): { [key: string]: any } => {
    var compareArray = obj && obj.compareFields || [];
    var equalArray = obj && obj.equalFields || [];
    var compareMaxFields = obj && obj.compareMaxFields || [];

    _.each(compareArray,item=>{
      console.log(compareArray,"compareArray");
      
      let targetKey = item.targetKey;
      let minKey = item.minKey;
      let minKeyLabel = item.minKeyLabel || item.minKey;
      var target = group && group.controls && group.controls[targetKey];
      var min = group && group.controls && group.controls[minKey];
      
      if (target && min) {
        const isMin = +target.value < +min.value;
        if (isMin && (target.valid || target.hasError('customMin')) && min.value && target.value) {
          target.setErrors({ customMin: `${minKeyLabel} is ${min.value}` });
          // return { 'customMin': true };
        }
        // debugger;
        if (!isMin && (target.valid || target.hasError('customMin'))) {
          target.setErrors(null);
          // return null;
        }
      }
      
    })
    
    _.each(equalArray,item=>{
      
      let targetKey = item.targetKey;
      let compareKey = item.compareKey;
      let compareKeyLabel = item.compareKeyLabel || item.compareKey;
      var target = group && group.controls && group.controls[targetKey];
      var compare = group && group.controls && group.controls[compareKey];
      
      if (target && compare) {
        const isMatch = (target.value == compare.value);
        if (!isMatch) {
          target.setErrors({ customMatch: `${compareKeyLabel} does not match` });
        }
        if (isMatch && target.valid) {
          target.setErrors(null);
        }
      }   
    }) 
    
    _.each(compareMaxFields,item=>{
      let targetKey = item.targetKey;
      let maxKey = item.maxKey;
      let maxKeyLabel = item.maxKeyLabel || item.maxKey;
      var target = group && group.controls && group.controls[targetKey];
      var max = group && group.controls && group.controls[maxKey];
      
      if (target && max) {
        const isMax = +target.value > +max.value;
        if (isMax && (target.valid || target.hasError('customMin')) && max.value && target.value) {
          target.setErrors({ customMin: `${maxKeyLabel} is ${max.value}` });
          // return { 'customMin': true };
        }
        // debugger;
        if (!isMax && (target.valid || target.hasError('customMin'))) {
          target.setErrors(null);
          // return null;
        }
      }
      
    })
      
      return null;
  };
}