import { area } from "./area";
 
export interface addRO{
    roleId: number;  
    firstName: string; 
    lastName?: string;  
    mobileNumber: number; 
    emailId: string; 
    department: string; 
    workLocationDistrict: string;  
    workLocationAddress?: string;  
    areas: area[];
}

 

