export interface PolicySection {
    title: string;
    content: string[];
}

export interface Policy {
    title: string;
    intro: string;
    sections: PolicySection[];
}

// export interface FormattedLink {
//     type: 'email' | 'phone' | 'text';
//     value: string;
//     href: string;
// }