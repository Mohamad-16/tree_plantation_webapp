export interface filter {
    tableName: string;
    fieldName: string;
    operator: '=' | '<' | '>' | '<=' | '>=' | 'like' |'Ilike'| '!=' | 'in' | 'not in';
    fieldValue: string | number | boolean 
  }
 