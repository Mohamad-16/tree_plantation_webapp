export interface QueryDeleteParam{
    is_deleted: boolean,  // true only
    updated_by: number,   // admin id 
    updated_on: string  // time stamp format
  }