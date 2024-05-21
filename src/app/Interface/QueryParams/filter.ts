export interface filter {
    tableName: string;
    fieldName: string;
    operator: '=' | '<' | '>' | '<=' | '>=' | 'like' |'Ilike'| '!=' | 'in' | 'not in';
    fieldValue: string | number | boolean
  }
 export interface Column {
    type?: string;
    columnName: string;
    dataField: string;
    isSorting: boolean;
    subText?: {
        type: string;
        subDataField: string;
        rowCellClass: string;
    };
    columnIcon?: string;
    isAction?: boolean;
    isActive?: boolean;
}
