export interface Filter {
    tableName: string;
    fieldName: string;
    operator: '=' | '<' | '>' | '<=' | '>=' | 'like' | '!=' | 'in' | 'not in';
    fieldValue: string | number | boolean | string[] | number[];
  }