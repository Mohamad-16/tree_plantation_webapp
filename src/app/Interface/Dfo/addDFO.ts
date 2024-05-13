export interface addDFO {
    roleId: number;
    firstName: string; 
    lastName?: string;
    mobileNumber: number;
    emailId: string;
    department: string;
    workLocationDistrict: string;
    workLocationAddress?: string;
    updated_on?: string;
    updated_by?: number;
}

export interface editDFO {
    firstName: string; 
    lastName?: string;
    mobileNumber: number;
    department: string;
    workLocationDistrict: string;
    workLocationAddress?: string;
    updated_on?: string;
    updated_by?: number;
}
 
