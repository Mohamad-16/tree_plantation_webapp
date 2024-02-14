import { Filter } from "./filter";

export interface QueryParam {
    index: number;
    limit: number;
    orderByTable: string;
    orderByField: string;
    sort: 'asc' | 'desc';
    aggregator: 'and' | 'or';
    filters: Filter[];
}
