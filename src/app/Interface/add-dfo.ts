export interface addDFO {
    roleId: number; // Role ID - mandatory, can be only 1
    firstName: string; // Mandatory
    lastName?: string; // Optional
    mobileNumber: number; // Mandatory
    emailId: string; // Mandatory
    department: string; // Organization name, may be default and fixed value
    workLocationDistrict: string; // Mandatory
    workLocationAddress?: string; // Optional
    updated_on?: string; // Current date and time format: 2024-01-18 07:18:49.938
    updated_by?: number;
}
import { area } from "./area";

export interface addRO{
    roleId: number; // Role ID - mandatory, can be only 1
    firstName: string; // Mandatory
    lastName?: string; // Optional
    mobileNumber: number; // Mandatory
    emailId: string; // Mandatory
    department: string; // Organization name, may be default and fixed value
    workLocationDistrict: string; // Mandatory
    workLocationAddress?: string; // Optional
    areas: area[];
}


export interface editRO{
    roleId: number; // Role ID - mandatory, can be only 1
    firstName: string; // Mandatory
    lastName?: string; // Optional
    mobileNumber: number; // Mandatory
    
    department: string; // Organization name, may be default and fixed value
    workLocationDistrict: string; // Mandatory
    workLocationAddress?: string; // Optional
    areas: area[];
}

