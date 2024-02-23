export interface Filter {
    tableName: string;
    fieldName: string;
    operator: '=' | '<' | '>' | '<=' | '>=' | 'like' | '!=' | 'in' | 'not in';
    fieldValue: string | number | boolean 
  }
  export interface LoginResponse {
    success: boolean;
    // Other properties if there are any
  }
  