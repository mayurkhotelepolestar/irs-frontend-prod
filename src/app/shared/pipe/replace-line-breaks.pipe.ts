import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'replaceLineBreaks'
})
export class ReplaceLineBreaksPipe implements PipeTransform {

  transform(value: any, args?: any): any {
    if(value && value.length && typeof(value)== 'string'){

      return value && value.replace(/(\\r)?\\n/g, '<br />');;
    }else{
      return value;
    }
  }

}
