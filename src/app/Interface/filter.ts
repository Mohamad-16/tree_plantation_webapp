export interface Filter {
    tableName: string;
    fieldName: string;
    operator: '=' | '<' | '>' | '<=' | '>=' | 'like' | '!=' | 'in' | 'not in'| string;
    fieldValue: string | number | boolean 
  }
  export interface LoginResponse {
    success: boolean;
    // Other properties if there are any
  }
  