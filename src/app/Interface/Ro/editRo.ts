import { area } from "./area";
 
export interface editRO{
    roleId: number;  
    firstName: string;   
    lastName?: string;  
    mobileNumber: number; 
    department: string; 
    workLocationDistrict: string; 
    workLocationCircle: string;
    division: string;
    areas: string;
    workLocationAddress?: string;  
}

