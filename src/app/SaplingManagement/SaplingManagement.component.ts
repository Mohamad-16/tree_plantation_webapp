import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ApiService } from "@app/api.service";
import { ActivatedRoute, Router } from "@angular/router";
import { QueryParam } from "@app/Interface/query-param";
import {  SaplingsTableResponse } from "@app/Interface/schemes-table-response";
 
@Component({
  selector: "sapling-management-component, SaplingManagementComponent",
  templateUrl:'./SaplingManagement.component.html',styleUrls: ['./SaplingManagement.component.css']})
export class SaplingManagementComponent implements OnInit {
    total : number = 0;
  router: any;
tranferToROClick($event: any) {
throw new Error('Method not implemented.');
}

  public saplingDetails =[];
  formDisabled: boolean = false;
  formEditable: boolean = false;
  tableName: string = '';
  id: string = '';
  selectedItem: any;
  selectedRowIds : any = []
  dataList:any[] = [];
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
        },        {
            tableName: "saplingRequests",
            fieldName: "currentBooking",
            operator: "=",
            fieldValue: true
        },
        {
            tableName: "saplingRequests",
            fieldName: "autoApproved",
            operator: "=",
            fieldValue: false
        },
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
queryOptions1: QueryParam ={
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
          fieldValue: "Approved"
      },        {
          tableName: "saplingRequests",
          fieldName: "currentBooking",
          operator: "=",
          fieldValue: true
      },
      {
          tableName: "saplingRequests",
          fieldName: "autoApproved",
          operator: "=",
          fieldValue: false
      },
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
queryOptions2: QueryParam ={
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
          fieldValue: "Approved"
      },        {
          tableName: "saplingRequests",
          fieldName: "currentBooking",
          operator: "=",
          fieldValue: true
      },
      {
          tableName: "saplingRequests",
          fieldName: "autoApproved",
          operator: "=",
          fieldValue: false
      },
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


 
    constructor(public apiService: ApiService) {

    }
  
    ngOnInit(): void {
      this.getTableData(this.queryOptions)
   
    }

  
    // loat the table data for schemes
    async getTableData(payload: QueryParam) {
      try {
        const response = await this.apiService.getSaplingsTableList(payload);
        // Check if response is defined and contains schemesList
        if (response && 'saplingRequestsList' in response) {
          this.dataList = (response as SaplingsTableResponse).saplingRequestsList;
          this.total = (response as SaplingsTableResponse).total;
          console.log("data",this.dataList);
          console.log("total",this.total);
          
          
        } else {
          // Handle the case when response is undefined or schemesList is not present
          console.error('Invalid response format');
        }
      } catch (error) {
        // Handle error here
        console.error('Error fetching schemes table list:', error);
      }
    }
  
  //   this.route.params.subscribe((params: { [x: string]: string; }) => {

  //     this.tableName = params['TableName'];
  //     this.id = params['id'] ? params['id'].toString() : '';

  //     if (params['action'] == 'view') {
  //       this.formDisabled = true
  //       this.formEditable = false
  //     }
  //     else if (params['action'] == 'edit') {
  //       this.formDisabled = false;
  //       this.formEditable = true;
  //     }
  //     else if (params['action'] == 'create') {
  //       this.formDisabled = false;
  //       this.formEditable = false;
  //     }
  //   })
  // }

  // Details page redirect function
  
  openDetailedView(event:any) {
  
    
     this.router.navigate(['Advancesaplingsdetailview']);
  }

  // Edit and Delete button click event function
  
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
  // ngOnInit(): void {
  //   this.dataList = this.RequestDataList
    
  //     // this.route.params.subscribe(params => {
      //   this.tableName = params['TableName'];
      //   this.id = params['id'] ? params['id'].toString() : '';
      //   if (this.tableName && this.id) {
      //     this.apiService.GetDataById(this.tableName, parseInt(this.id)).subscribe(
      //       (data:any) => {
      //         this.fillFormWithData(data);
      //       },
      //       (error: any) => {
      //         console.error('Error fetching data by ID:', error);
      //       }
      //     );
      //   }
      // });
      // this.form = this.formBuilder.group({});
  
  
    
  
  tabList = [
    {
      name: "Request",
      routerLink: "",
      current: true,
    },
    {
      name: "Transfer to Ro",
      routerLink: "",
      current: false,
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
    {
      columnName: "Nursery Name",
      dataField: "nurseryName",
      type: "text",
      isSorting: false,
    },
    {
      type: "badge",
      columnName: "Approval Status",
      dataField: "isActive",
      columnIcon: "",
      isSorting: true,
      isAction: true,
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
  // RequestDataList = [
  //   {
  //     eventName: "200 Tree Planting Event",
  //     subText: "Gopalapuram, Chennai ",
  //     eventDate: "24 June 2032",
  //     organizerName: "Phoenix Baker",
  //     nurseryName: "Tamil Nadu Government...",
  //     executedBy: "Pending",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active : true
  //   },
  //   {
  //     eventName: "200 Tree Planting Event",
  //     subText: "Arumbakkam, Chennai",
  //     eventDate: "25 June 2032",
  //     organizerName: "Lana Steiner",
  //     nurseryName: "Kaivalya Garden Center",
  //     executedBy: "Pending",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active : true
  //   },
  //   {
  //     eventName: "200 Tree Planting Event",
  //     subText: "Anna Nagar, Chennai",
  //     eventDate: "25 June 2032",
  //     organizerName: "Demi Wilkinson",
  //     nurseryName: "Gaja Nursery & Garden",
  //     executedBy: "Pending",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active : true
  //   },
  //   {
  //     eventName: "200 Tree Planting Event",
  //     subText: "Choolaimedu, Chennai",
  //     eventDate: "25 June 2032",
  //     organizerName: "Candice Wu",
  //     nurseryName: "Chennai Nursery Garden",
  //     executedBy: "Pending",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active : true
  //   },
  //   {
  //     eventName: "200 Tree Planting Event",
  //     subText: "Tharamani, Chennai",
  //     eventDate: "25 June 2032",
  //     organizerName: "Natali Craig",
  //     nurseryName: "Anand Nursery & Garden",
  //     executedBy: "Pending",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //      is_active : true

  //   },
  //   {
  //     eventName: "200 Tree Planting Event",
  //     subText: "Tharamani, Chennai",
  //     eventDate: "25 June 2032",
  //     organizerName: "Natali Craig",
  //     nurseryName: "Anand Nursery & Garden",
  //     executedBy: "Pending",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active : true
  //   },
  //   {
  //     eventName: "200 Tree Planting Event",
  //     subText: "Gopalapuram, Chennai ",
  //     eventDate: "24 June 2032",
  //     organizerName: "Phoenix Baker",
  //     nurseryName: "Tamil Nadu Government...",
  //     executedBy: "Pending",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active : true
  //   },
  //   {
  //     eventName: "200 Tree Planting Event",
  //     subText: "Arumbakkam, Chennai",
  //     eventDate: "25 June 2032",
  //     organizerName: "Lana Steiner",
  //     nurseryName: "Kaivalya Garden Center",
  //     executedBy: "Pending",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active : true
  //   },
  //   {
  //     eventName: "200 Tree Planting Event",
  //     subText: "Anna Nagar, Chennai",
  //     eventDate: "25 June 2032",
  //     organizerName: "Demi Wilkinson",
  //     nurseryName: "Gaja Nursery & Garden",
  //     executedBy: "Pending",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active : true
  //   },
  // ];
  approvedDataList = [ {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Approved",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    is_active : true
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Approved",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    is_active : true
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Approved",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Approved",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Approved",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Approved",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Approved",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Approved",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Approved",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Approved",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  }
];
  rejectedDataList = [ {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Rejected",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Rejected",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Rejected",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Rejected",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Rejected",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Rejected",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Rejected",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Rejected",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Rejected",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Rejected",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  }
];
  TRODataList = [ {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },,
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },,
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },,
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },,
  {
    eventName: "200 Tree Planting Event",
    subText: "Anna Nagar, Chennai",
    eventDate: "25 June 2032",
    organizerName: "Demi Wilkinson",
    nurseryName: "Gaja Nursery & Garden",
    executedBy: "Transfer to RO",
    multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  },
];
  pageList = [25, 50, 75, 100];
  
  excutedName = ''
  tabChange(event: any) {
    console.log(event ,'event tabbb');
    switch (event.name) {
      case "Request":
        this.getTableData(this.queryOptions); 
        break;
        case "Transfer to Ro":
          this.getTableData(this.queryOptions); 
          break;
          case "Approved":
            this.getTableData(this.queryOptions1); 
            break;
        case "Rejected":
          this.getTableData(this.queryOptions2); 
          break;
      default:
        break;
    }
    
  }
  showDetailView(item: any) {
    this.selectedItem = item;
  }
  
  handleRowCheckboxChange(selectedRowIds: any[],checked : boolean) {
    console.log("Selected Row IDs:", selectedRowIds);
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
