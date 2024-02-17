export interface PincodeResponse {
    "pincodesDetail": {
        "pincode": number,
        "postOfficeName": string,
        "area": string,
        "district": string,
        "state": string,
        "isActive": boolean,
        "districtList":string[],
        "areaList": string[]
    }
}