export interface ExecutedStatus {
    officerName: string;
    approvedCount: number;
    rejectedCount: number;
    pendingCount: number;
    directCount?: number;
}

export interface RequestExecutedResponse {
    error: boolean;
    executedStatusList: ExecutedStatus[];
    financialYear: string;
    financialYearList: string[];
}