import { Injectable } from "@angular/core";
import { Observable, of, EMPTY, forkJoin } from 'rxjs';
import { take, mergeMap, catchError, map } from 'rxjs/operators';
import { ActivatedRouteSnapshot,Resolve } from "@angular/router";
import { MasterService } from 'src/app/core/services/master/master.service';
import { FieldsetModule } from "primeng/fieldset";
@Injectable({
    providedIn:'root'
})

export class ProcurementResolver implements Resolve<any> {
    masterData: any = {};

    constructor(
        private masterService: MasterService, 
     ) { }
    resolve(route: ActivatedRouteSnapshot): Observable<any> {
        var masterArr = ["category",'subcategory', 'vendor', 'project', 'location'];
       
        return forkJoin([

            this.masterService.getProcurementData(masterArr)
          .catch(error => {
                    return Observable.throw(error);
                })
        ]).pipe(
            map(result => {
                // console.log("resulttt",result);
                return {
                    masterArray: result[0],
                };
            })
        )
    };

}