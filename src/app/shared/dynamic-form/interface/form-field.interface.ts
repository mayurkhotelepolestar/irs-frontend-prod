export interface FormField {
    label?: string;
    placeholder?: string;
    control_name?: string;
    inputType?: string; /*input,radio,checkbox,single-select,multi-select,editor,datepicker,rangepicker */
    options?: any[]; /*array for dropdownlist */
    additional?: any[]; /*addition info like mindate maxdate(datepicker) */
    initial_value?: any;
    validations?: any[];
    field_width?: string,
    disable?: Boolean,
    mask?:string,
    showDataKey?:string,
    min?:Date ,//datepicker
    max?:Date, //datepicker
    hideField?:Boolean ,
    validate_equal?:string ,
    custom_msg?:string ,//confirm password    
    patterns?:any,
    compareMinKey?:any,
    showcustomEvent?: any,
    virtual?:any,
    showClear?:Boolean,
    dropSpecialChar?:Boolean,
    domainName?:string,
    rows?: number


}

export interface EditableTableColumn {
    label?: string;
    placeholder? : string,
    control_name?: string;
    inputType?: string; /*input,radio,checkbox,single-select,multi-select,editor,datepicker,rangepicker,clock,password,number,yearpicker,slider,daterangeformat */
    showInputType?: string;
    options?: any[];/*array for dropdownlist */
    additional?: any[]/*addition info like mindate maxdate(datepicker) */
    initial_value?: any,
    validations?: any[];
    field_width?: string,
    disable?: Boolean,
    mask?:string,
    showDataKey?:string,
    min?:Date ,//datepicker
    max?:Date, //datepicker
    hideField?:Boolean ,
    validate_equal?:string ,  //confirm password    
    patterns?:any,//mask custom pattern
    colHide?:Boolean,
    virtual?:any,
    dropSpecialChar?:Boolean


}

export interface compareValidators {
    compareFields ? : compareFields[],
    equalFields ? : equalFields[],
    compareMaxFields ? : compareMaxFields[]
    }


export interface compareFields {
    targetKey:string,
    minKey:string,
    minKeyLabel?:string
}

export interface compareMaxFields {
    targetKey:string,
    maxKey:string,
    maxKeyLabel?:string
}

export interface equalFields {
    targetKey:string,
    compareKey:string,
    compareKeyLabel?:string
}


export interface addValidation {
   control:string,
   validations:any[]
}
