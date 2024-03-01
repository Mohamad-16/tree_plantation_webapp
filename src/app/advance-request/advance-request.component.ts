import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
import { ApiService } from "@app/api.service";
import { ActivatedRoute, Router } from "@angular/router";
import { QueryParam } from '@app/Interface/query-param';
import { AdvanceSaplingsTableResponse } from '@app/Interface/schemes-table-response';
import { SaplingServiceService } from '@app/Services/sapling-service.service';

@Component({
  selector: 'app-advance-request',
  templateUrl: './advance-request.component.html',
  styleUrls: ['./advance-request.component.css']
})

export class AdvanceRequestComponent implements OnInit{
 
  openDetailedView(event: any) {
    console.log("Event:", event);
    console.log("Router:", this.router);
  
    const saplingId = event?.
    saplingRequestId; // Using optional chaining in case event is undefined
    if (saplingId) {
      this.saplingService.setSaplingId(saplingId);
      console.log("Navigating to saplingdetails");
      console.log("saplingId",saplingId);
      
      this.router.navigate(["/layout/advancesaplingDetail"]);
    } else {
      console.error("saplingId not found in event:", event);
    }
  }
  dataList: any;
tranferToROClick($event: any) {
throw new Error('Method not implemented.');
}
 

    public AdvanceRequestDetails =[];
    formDisabled: boolean = false;
    formEditable: boolean = false;
    tableName: string = '';
     id: string = '';
    selectedItem: any;
    data:any;
    selectedRowIds : any = []
    queryOptions: QueryParam ={
      index: 0,
      limit: 100,
      orderByTable: "saplingRequests",
      orderByField: "saplingRequestId",
      sort: "DESC",
      aggregator: "and",
      filters: [

          {
              tableName: "saplingRequests",
              fieldName: "executedStatus",
              operator: "=",
              fieldValue: "Pending"
          },      
            {
              tableName: "saplingRequests",
              fieldName: "currentBooking",
              operator: "=",
              fieldValue: false
          },
          // {
          //     tableName: "saplingRequests",
          //     fieldName: "autoApproved",
          //     operator: "=",
          //     fieldValue: true
          // },
          {
              tableName: "users",
              fieldName: "isActive",
              operator: "=",
              fieldValue: true
          },
          {
              tableName: "users",
              fieldName: "isDeleted",
              operator: "=",
              fieldValue: false
          }
      ]
  }
  
  
  
  
    constructor(public apiService: ApiService,private saplingService: SaplingServiceService, private route: ActivatedRoute, private router: Router,private cdr:ChangeDetectorRef){
    
    }
    
    // openDetailedView() {
    //   this.router.navigate(['advancesaplingDetail']);
    // }

  iconClickView(event:any){
    if(event.type === 'edit'){
      // console.log('event edit',event);
    }
    else{
      // console.log('event delete',event);
    }
  }

  
  cancelButtonClick($event: any) {
   this.isModalVisible = false;
  }
    isModalVisible = false;
  AddSaplingsClick($event: any) {
      this.isModalVisible=!this.isModalVisible
  }
    ngOnInit(): void {
      this.getList(this.queryOptions)
      
       
    
      }
    
    tabList = [
      {
        name: "Request",
        routerLink: "",
        current: true,
      },
    
      {
        name: "Approved",
        routerLink: "",
        current: false,
      },
      {
        name: "Rejected",
        routerLink: "",
        current: false,
      },
    ];
    columnlist = [
      {
        type: "checkbox",
        columnName: "Checkbox",
        dataField: "checkbox",
        isSorting: true,
      },
      {
        columnName: "Event Name",
        dataField: "eventName",
        type: "text",
        isSorting: false,
        subText: {
          type: "subText",
          subDataField: "district",
          rowCellClass: "text-gray-400 text-xs",
        },
      },
      {
        columnName: "Event Date",
        dataField: "eventStartDate",
        type: "date",
        isSorting: false,
      },
      {
        columnName: "Requested Name",
        dataField: "fullName",
        type: "text",
        isSorting: false,
      },
      
      // {
      //   type: "badge",
      //   columnName: "Approval Status",
      //   dataField: "executedStatus",
      //   columnIcon: "",
      //   isSorting: true,
      //   isAction: true,
      // },
      {
     
        columnName: "Approval Status",
        dataField: "executedStatus",
        columnIcon: "",
        isAction: true,
          type: "select",
        isSorting: false,
      },
      {
        type: "Action",
        columnName: "Action",
        dataField: "Action",
        isSorting: true,
        isAction: true,
        subStatus: "icon",
      },
    ];
    
  
  pageList = [10, 25, 50, 75, 100];
    total=10;
    excutedName = ''
    tabChange(event: any) {
      console.log(event ,'event tabbb');
      switch (event.name) {
        case "Request":
          this.queryOptions.filters[0].fieldValue = "Pending";
          console.log(this.queryOptions.filters[0].fieldValue,'fieldValues');
          
          this.getList(this.queryOptions); 

          break;
          // case "Transfer to Ro":
          //   this.queryOptions.filters[0].fieldValue = "Transferred to RO";
          //   this.getList(this.queryOptions); 
          //   break;
            case "Approved":
              this.queryOptions.filters[0].fieldValue = "Approved";
              console.log(this.queryOptions.filters[0].fieldValue,'approved');
              
              this.getList(this.queryOptions); 
              break;
          case "Rejected":
            this.queryOptions.filters[0].fieldValue = "Rejected";
            this.getList(this.queryOptions); 
            break;
            case "Auto Approved":
              this.queryOptions.filters[2].fieldValue = "true";
            this.getList(this.queryOptions); 
            break;
        default:
          break;
      }
      this.getList(this.queryOptions); 
  
      
    }
    async getList(payload1: QueryParam) {
      console.log(payload1,'get payload');
      
      try {
        const response = await this.apiService.getadvanceRequest(payload1);
        console.log("responseee",response);
        
        if (response && response.saplingRequestsList) {
          this.dataList = response.saplingRequestsList;
          this .total = response.total;
          this.cdr.detectChanges();
           console.log("payloaddd",payload1);
 console.log("dataList", this.dataList);
 console.log("totall",this.total);
 
        } else {
          console.error('Error: Sapling requests list not found in API response');
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Handle error if needed
      }
    }
    
    
    
    showDetailView(item: any) {
      this.selectedItem = item;
    }
    handleRowCheckboxChange(selectedRowIds: any[],checked : boolean) {
      // console.log("Selected Row IDs:", selectedRowIds);
      // this.isSelected = true;
      this.selectedRowIds=selectedRowIds
    }
  
  
    tableOnSearch(event: any) {}
    deleteIconClick(event: any) {}
    pageOnChange(event: any) {}
    deleteButtonClick(event: any) {}
    rejectOnClick(event: any) {}
    approveOnClick(event: any) {}
  }
  

