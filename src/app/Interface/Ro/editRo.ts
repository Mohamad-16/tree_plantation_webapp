import { area } from "./area";
 
export interface editRO{
    roleId: number;  
    firstName: string;   
    lastName?: string;  
    mobileNumber: number; 
    
    department: string; 
    workLocationDistrict: string; 
    workLocationAddress?: string;  
    areas: area[];
}

