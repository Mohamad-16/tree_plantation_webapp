import { Component } from '@angular/core';
import { policyData } from './policy-ro-data'; // Ensure this path is correct

@Component({
  selector: 'app-policy-ro',
  templateUrl: './policy-ro.component.html',
  styleUrls: ['./policy-ro.component.css']
})
export class PolicyROComponent {
  policy = policyData; // Assign the imported data to a class property

  loading: boolean = false;
  error: string | null = null;

  isPhoneNumber(text: string): boolean {
    return /^\+?[\d\s-()]+$/.test(text);
  }

  formatLink(text: string): { type: 'email' | 'phone' | 'text', value: string, href: string } {
    // Check if text contains both key and value (e.g., "Phone: +91 84384 83974")
    const parts = text.split(':').map(part => part.trim());

    if (parts.length !== 2) {
      return { type: 'text', value: text, href: '' };
    }

    const [key, value] = parts;

    if (value.includes('@')) {
      return {
        type: 'email',
        value: text,
        href: `mailto:${value}`
      };
    }

    if (this.isPhoneNumber(value)) {
      return {
        type: 'phone',
        value: text,
        href: `tel:${value.replace(/\s|-|\(|\)/g, '')}`
      };
    }

    return { type: 'text', value: text, href: '' };
  }

  get isPolicyLoaded(): boolean {
    return !this.loading && !this.error && this.policy.sections.length > 0;
  }
}