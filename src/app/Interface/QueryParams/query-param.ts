import { filter } from "./filter";

export interface QueryParam {
    searchBy?: string;
    district?: string;
    circle?: string;
    division?: string;
    roleId? : number;
    ranges?: string;
    index?: number;
    limit?: number;
    orderByTable?: string;
    orderByField?: string;
    sort?: 'asc' | 'desc' | 'DESC';
    aggregator: 'and' | 'or';
    filters: filter[];
    financialYear?: string;
}

export interface QueryParam1
    {
        emailId: string,
        password: string
    }


    export interface multiApproval
    {
        saplingRequestIds: [];
    }


export interface multiReject{
    saplingRequestIds: [];
    rejectedResaon: string;
}

export interface QueryParam2 {
    searchBy?:string;
    index?: number;
    limit?: number;
    orderByTable?: string;
    orderByField?: string;
    sort?: 'asc' | 'desc' | 'DESC';

    aggregator: 'and' | 'or';
    filters: filter[];
}
export interface QueryParam3{
    searchBy?: string;
    circle?: string;
    division?: string;
    ranges?: string;
    index?: number;
    limit?: number;
    orderByTable?: string;
    orderByField?: string;
    sort?: 'asc' | 'desc' | 'DESC';
    aggregator: 'and' | 'or';
    filters: filter[];
    financialYear?: string;
}
