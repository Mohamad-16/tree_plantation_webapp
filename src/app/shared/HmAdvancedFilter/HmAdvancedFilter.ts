import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'HmAdvancedFilter',
  templateUrl: './HmAdvancedFilter.html',
  styleUrls: ['./HmAdvancedFilter.css'],
  standalone:true,
  imports:[CommonModule,FormsModule]
})
export class HmAdvancedFilter implements OnInit {
  @Input() columnList!: any; // It defines the column heading names in table
  @Input() dataList!: any; // refers table data lists
  @Output() onSelectedItem: EventEmitter<any> = new EventEmitter();
  constantColData=[]
  colData:any=[]
  selectedColumn:any=[]
  showParentFilter:boolean=false;
  filterSelectData:string=''
  filterOptionsText=[
    {
      id:1,
      name:"Is"
    },
    {
      id:2,
      name:"Is not"
    },
    {
      id:3,
      name:"Contains"
    },
    {
      id:4,
      name:"Does not contain"
    },
    {
      id:5,
      name:"Stats with"
    },
    {
      id:6,
      name:"Ends with"
    },
    {
      id:7,
      name:"Is empty"
    },
    {
      id:8,
      name:"Is not empty"
    }

  ]
  filterTextDefaultValue={
    id:1,
    name:"Is"
  }

  statusFilterList = [
    {
      id: 1,
      name: "Active",
    },
    {
      id: 2,
      name: "Inactive",
    },
  ];
  
  checkboxFilterOptions = [
    {
      id: 1,
      name: "Is",
    },
    {
      id: 2,
      name: "Is not",
    },
  ];
  
  dateFilterOptions = [
    {
      id: 1,
      name: "Is",
    },
    {
      id: 2,
      name: "Is before",
    },
    {
      id: 3,
      name: "Is after",
    },
    {
      id: 4,
      name: "Is on or before",
    },
    {
      id: 5,
      name: "Is on or after",
    },
    {
      id: 6,
      name: "Is within",
    },
    {
      id: 7,
      name: "Is empty",
    },
    {
      id: 8,
      name: "Is not empty",
    },
  ];
  
  numberFilterOptions = [
    {
      id: 1,
      name: "=",
    },
    {
      id: 1,
      name: "!=",
    },
    {
      id: 1,
      name: ">",
    },
    {
      id: 1,
      name: "<",
    },
    {
      id: 1,
      name: ">=",
    },
    {
      id: 1,
      name: "<=",
    },
    {
      id: 1,
      name: "Is empty",
    },
    {
      id: 1,
      name: "Is not empty",
    },
  ];
  
  statusFilterOptions = [
    {
      id: 1,
      name: "Is",
    },
    {
      id: 1,
      name: "Is not",
    },
    {
      id: 1,
      name: "Is empty",
    },
    {
      id: 1,
      name: "Is not empty",
    },
  ];

  filterOptionsTextShow=false

  constructor() { }

  ngOnInit(): void {
    this.constantColData=this.columnList;
<<<<<<< HEAD
    // console.log(this.constantColData);
=======
>>>>>>> working
    
    this.colData=this.columnList;
  }

  searchColumn(event:any){
<<<<<<< HEAD
    // console.log(event);
    this.colData=this.constantColData.filter((data:any)=>{
      // console.log(data);
      // console.log(event.target.value);
=======
    this.colData=this.constantColData.filter((data:any)=>{
>>>>>>> working
      
      if (data.columnName.toLowerCase().includes(event.target.value.toLowerCase())) {
        return data
      }
    })
<<<<<<< HEAD
    // console.log(this.colData);
=======
>>>>>>> working
    
  }

  clickCol(col:any){
<<<<<<< HEAD
    // console.log(col);
=======
>>>>>>> working
    let obj
    switch (col.type) {
      case "text" || "email":
        obj={
          columnNameFilter:col.columnName,
          filterList:this.filterOptionsText,
          default:this.filterOptionsText[0],
          filterListShow:false,
          ...col
        }
        this.selectedColumn.push(obj);
        break;

        case "number" || "phone":
          obj={
            columnNameFilter:col.columnName,
            filterList:this.numberFilterOptions,
            default:this.numberFilterOptions[0],
            filterListShow:false,
            ...col
          }
          this.selectedColumn.push(obj);
          break;
          case "status":
          obj={
            columnNameFilter:col.columnName,
            filterList:this.statusFilterList,
            default:this.statusFilterList[0],
            filterListShow:false,
            ...col
          }
          this.selectedColumn.push(obj);
          break;
          case "date":
            obj={
              columnNameFilter:col.columnName,
              filterList:this.dateFilterOptions,
              default:this.dateFilterOptions[0],
              filterListShow:false,
              ...col
            }
            this.selectedColumn.push(obj);
            break;
            case "checkbox":
            obj={
              columnNameFilter:col.columnName,
              filterList:this.checkboxFilterOptions,
              default:this.checkboxFilterOptions[0],
              filterListShow:false,
              ...col
            }
            this.selectedColumn.push(obj);
            break;
    
      default:
        obj={
          columnNameFilter:col.columnName,
          filterList:this.filterOptionsText,
          default:this.filterOptionsText[0],
          filterListShow:false,
          value:"",
          ...col
        }
        this.selectedColumn.push(obj);
        break;
    }
    this.colData=this.colData.filter((data:any)=>{
      if (data.columnName != col.columnName) {
        return data
      }
<<<<<<< HEAD
    })
    // console.log(this.selectedColumn);
    
=======
    })    
>>>>>>> working
    this.showParentFilter=!this.showParentFilter
  }

  openCloseParentFilter(){
    this.showParentFilter=!this.showParentFilter
  }

  filterSelect(col:any){
    if (col == this.filterSelectData) {
      this.filterSelectData=''
      this.onSelectedItem.emit(this.selectedColumn);
    }
    else{
      this.filterSelectData=col
    }
    
  }


  filterClick(selectCol:any){
    this.selectedColumn=this.selectedColumn.map((data:any)=>{
      data.filterListShow=!data.filterListShow
      return data
    })
   
    
    
  }

  removeCol(removeCol:any){
<<<<<<< HEAD
    // console.log(1);
=======
>>>>>>> working
    this.filterSelectData='';
    this.selectedColumn=this.selectedColumn.filter((data:any)=>{
      if (removeCol.columnName != data.columnName) {
        return data
      }
    })
    const currentObj=this.constantColData.filter((data:any)=>{
<<<<<<< HEAD
      // console.log(data);
      // console.log(removeCol);
=======

>>>>>>> working
      
      
      if (data.columnName == removeCol.columnName) {
        return data
      }
    })
<<<<<<< HEAD
    // console.log(currentObj);
    
    this.colData.push(currentObj[0])
    // console.log(this.selectedColumn);
  }

  clickFilter(selectCol:any,selectColData:any){
    // console.log(selectCol);
    // console.log(selectColData);
=======
    
    this.colData.push(currentObj[0])
  }

  clickFilter(selectCol:any,selectColData:any){
>>>>>>> working
    
    this.selectedColumn=this.selectedColumn.map((data:any)=>{
      if (data.columnName == selectCol.columnName) {
        
        
        return {...data,"default":{
          ...data.default,
          id:selectColData.id,
          name:selectColData.name,

        },filterListShow:false}
      }
      else{
        return data
      }
      
    })
   
    
  }

  removeFieldValue(selectCol:any){
<<<<<<< HEAD
    // console.log(selectCol);
    // console.log(this.selectedColumn);
=======

>>>>>>> working
    
    this.selectedColumn=this.selectedColumn.map((data:any)=>{
      if (data.columnName == selectCol.columnName) {
        return {...data,value:""}
      }
      else return data
    })
<<<<<<< HEAD
    // console.log(this.selectedColumn);
=======
>>>>>>> working
    
  }
  clear(){
    
    this.selectedColumn=[]
    this.colData=this.constantColData
  }

}
