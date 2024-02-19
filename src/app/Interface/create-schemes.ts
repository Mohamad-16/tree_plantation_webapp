import { SchemesSaplingsList } from "./schemes-saplings-list";

export interface CreateSchemes {
    schemeName: string,
    attachment?: string,
    description?: string,
    venue: string,
    addressLine1?: string,
    pincode?: number,
    area: string,
    district: string,
    schemeStartDate: string,
    schemeEndDate?: string,
    schemeStartTime: string,
    schemeEndTime: string,
    profileImage?: string,
    organizerName?: string,
    organizerMobileNumber?: number,
    isActive?: boolean,
    createdBy: number,
    saplingDetails: SchemesSaplingsList[]
}

export interface schemeAttachment {
    attachment: string,
    profileImage: string,
}

export interface schemeTime {
    schemeStartTime:string,
    schemeEndTime:string,
     
}