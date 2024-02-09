import { Component, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
import { ApiService } from "@app/api.service";
import { ActivatedRoute, Router } from "@angular/router";

@Component({
  selector: 'app-advance-request',
  templateUrl: './advance-request.component.html',
  styleUrls: ['./advance-request.component.css']
})

export class AdvanceRequestComponent implements OnInit{
 
  // @Component({
  //   selector: "sapling-management-component, SaplingManagementComponent",
  //   templateUrl:'./SaplingManagement.component.html',styleUrls: ['./SaplingManagement.component.css']})
  // export class SaplingManagementComponent implements OnInit {
  
    public AdvanceRequestDetails =[];
    formDisabled: boolean = false;
    formEditable: boolean = false;
    tableName: string = '';
     id: string = '';
    selectedItem: any;
    data:any;
  
    constructor(public apiService: ApiService, private route: ActivatedRoute, private router: Router){
      this.apiService.getAdvanceRequestDetails().subscribe((data: never[])=>{
        this.AdvanceRequestDetails = data;
        console.log('saplingDataVerification',data)
      })
      this.route.params.subscribe((params: { [x: string]: string; }) => {
  
        this.tableName = params['TableName'];
        this.id = params['id'] ? params['id'].toString() : '';
  
        if (params['action'] == 'view') {
          this.formDisabled = true
          this.formEditable = false
        }
        else if (params['action'] == 'edit') {
          this.formDisabled = false;
          this.formEditable = true;
        }
        else if (params['action'] == 'create') {
          this.formDisabled = false;
          this.formEditable = false;
        }
      })
    }
    
    openDetailedView() {
      this.router.navigate(['saplingsdetailview']);
    }
  
  cancelButtonClick($event: any) {
   this.isModalVisible = false;
  }
    isModalVisible = false;
  AddSaplingsClick($event: any) {
      this.isModalVisible=!this.isModalVisible
  }
    ngOnInit(): void {
      this.dataList = this.RequestDataList
      
        // this.route.params.subscribe(params => {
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
    
    
      }
    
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
          subDataField: "subText",
          rowCellClass: "text-grey-900 font-bold",
        },
      },
      {
        columnName: "Event Date",
        dataField: "eventDate",
        type: "date",
        isSorting: false,
      },
      {
        columnName: "Organizer Name",
        dataField: "organizerName",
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
        columnName: "Executed By",
        dataField: "executedBy",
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
    dataList:any[] = [];
    RequestDataList = [
      {
        eventName: "200 Tree Planting Event",
        subText: "Gopalapuram, Chennai ",
        eventDate: "24 June 2032",
        organizerName: "Phoenix Baker",
        nurseryName: "Tamil Nadu Government...",
        executedBy: "Pending",
        Action: "i-[hm--trash01]",
      },
      {
        eventName: "200 Tree Planting Event",
        subText: "Arumbakkam, Chennai",
        eventDate: "25 June 2032",
        organizerName: "Lana Steiner",
        nurseryName: "Kaivalya Garden Center",
        executedBy: "Pending",
        Action: "i-[hm--trash01]",
      },
      {
        eventName: "200 Tree Planting Event",
        subText: "Anna Nagar, Chennai",
        eventDate: "25 June 2032",
        organizerName: "Demi Wilkinson",
        nurseryName: "Gaja Nursery & Garden",
        executedBy: "Pending",
        Action: "i-[hm--trash01]",
      },
      {
        eventName: "200 Tree Planting Event",
        subText: "Choolaimedu, Chennai",
        eventDate: "25 June 2032",
        organizerName: "Candice Wu",
        nurseryName: "Chennai Nursery Garden",
        executedBy: "Pending",
        Action: "i-[hm--trash01]",
      },
      {
        eventName: "200 Tree Planting Event",
        subText: "Tharamani, Chennai",
        eventDate: "25 June 2032",
        organizerName: "Natali Craig",
        nurseryName: "Anand Nursery & Garden",
        executedBy: "Pending",
        Action: "i-[hm--trash01]",
      },
      {
        eventName: "200 Tree Planting Event",
        subText: "Tharamani, Chennai",
        eventDate: "25 June 2032",
        organizerName: "Natali Craig",
        nurseryName: "Anand Nursery & Garden",
        executedBy: "Pending",
        Action: "i-[hm--trash01]",
      },
      {
        eventName: "200 Tree Planting Event",
        subText: "Gopalapuram, Chennai ",
        eventDate: "24 June 2032",
        organizerName: "Phoenix Baker",
        nurseryName: "Tamil Nadu Government...",
        executedBy: "Pending",
        Action: "i-[hm--trash01]",
      },
      {
        eventName: "200 Tree Planting Event",
        subText: "Arumbakkam, Chennai",
        eventDate: "25 June 2032",
        organizerName: "Lana Steiner",
        nurseryName: "Kaivalya Garden Center",
        executedBy: "Pending",
        Action: "i-[hm--trash01]",
      },
      {
        eventName: "200 Tree Planting Event",
        subText: "Anna Nagar, Chennai",
        eventDate: "25 June 2032",
        organizerName: "Demi Wilkinson",
        nurseryName: "Gaja Nursery & Garden",
        executedBy: "Pending",
        Action: "i-[hm--trash01]",
      },
    ];
    approvedDataList = [ {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Approved",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Approved",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Approved",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Approved",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Approved",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Approved",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Approved",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Approved",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Approved",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Approved",
      Action: "i-[hm--trash01]",
    }
  ];
    rejectedDataList = [ {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Rejected",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Rejected",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Rejected",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Rejected",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Rejected",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Rejected",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Rejected",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Rejected",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Rejected",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Rejected",
      Action: "i-[hm--trash01]",
    }
  ];
    TRODataList = [ {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },,
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },,
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },,
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },,
    {
      eventName: "200 Tree Planting Event",
      subText: "Anna Nagar, Chennai",
      eventDate: "25 June 2032",
      organizerName: "Demi Wilkinson",
      nurseryName: "Gaja Nursery & Garden",
      executedBy: "Transfer to RO",
      Action: "i-[hm--trash01]",
    },
  ];
    pageList = [25, 50, 75, 100];
    total=10;
    excutedName = ''
    tabChange(event: any) {
      console.log(event ,'event tabbb');
      switch (event.name) {
        case "Request":
          this.dataList = this.RequestDataList
          break;
          case "Transfer to Ro":
            this.dataList = this.TRODataList
            break;
            case "Approved":
              this.dataList = this.approvedDataList
              break;
          case "Rejected":
            this.dataList = this.rejectedDataList
            break;
        default:
          break;
      }
      
    }
    showDetailView(item: any) {
      this.selectedItem = item;
    }
  
  
    tableOnSearch(event: any) {}
    deleteIconClick(event: any) {}
    pageOnChange(event: any) {}
    deleteButtonClick(event: any) {}
    rejectOnClick(event: any) {}
    approveOnClick(event: any) {}
  }
  

