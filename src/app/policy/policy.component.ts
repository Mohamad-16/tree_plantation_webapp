import { Component } from '@angular/core';
import { Policy } from '@app/Interface/Policy/policy';
import { PolicyService } from '@app/Services/Policy/policy.service';

@Component({
  selector: 'app-policy',
  templateUrl: './policy.component.html',
  styleUrls: ['./policy.component.css']
})
export class PolicyComponent {
  policy: Policy = {
    title: '',
    intro: '',
    sections: []
  };

  loading: boolean = false;
  error: string | null = null;

  constructor(private policyService: PolicyService) { }

  ngOnInit(): void {
    this.loadPolicyData();
  }

  private loadPolicyData(): void {
    this.loading = true;
    this.error = null;

    this.policyService.getPolicyData().subscribe({
      next: (response: Policy) => {
        this.policy = response;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading policy data:', error);
        this.error = 'Failed to load policy data. Please try again later.';
        this.loading = false;
      }
    });
  }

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
