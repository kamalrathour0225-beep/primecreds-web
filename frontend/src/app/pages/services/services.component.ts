import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface ServiceDetail {
  id: string;
  title: string;
  icon: string;
  description: string;
  items: string[];
  benefits: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  activeTab = 'credentialing';

  services: ServiceDetail[] = [
    {
      id: 'credentialing',
      title: 'Provider Credentialing & Enrollment',
      icon: 'fa-id-card-clip',
      description: 'Ensure providers are properly credentialed and enrolled with insurance payers without delays.',
      items: [
        'Initial Provider Credentialing',
        'Re-Credentialing Services',
        'CAQH Profile Setup & Management',
        'Medicare Enrollment Applications',
        'Medicaid Enrollment Applications',
        'Commercial Insurance Enrollment',
        'Group Practice Enrollment',
        'NPI Registration & Updates',
        'Provider Data Management',
        'Ongoing Credentialing Maintenance'
      ],
      benefits: [
        'Faster payer approvals',
        'Reduced administrative workload',
        'Improved provider compliance',
        'Timely reimbursements'
      ]
    },
    {
      id: 'billing',
      title: 'Medical Billing Services',
      icon: 'fa-file-invoice-dollar',
      description: 'Maximize collections and improve cash flow with accurate billing and claim management.',
      items: [
        'Patient Demographics Verification',
        'Charge Entry & Coding Reviews',
        'Claim Submission & Clearinghouse Setup',
        'Payment Posting & Reconciliation',
        'Accounts Receivable Follow-Up',
        'Insurance Verification Services',
        'Denial Management & Appeals Resolution',
        'Underpayment & Revenue Recovery Audits',
        'Revenue Cycle Optimization',
        'Patient Billing & Statement Support',
        'Detailed Monthly Financial Reporting'
      ],
      benefits: [
        'Increased claim acceptance rates',
        'Reduced billing errors & denial rates',
        'Faster reimbursements',
        'Improved revenue performance'
      ]
    },
    {
      id: 'auth',
      title: 'Prior Authorization Services',
      icon: 'fa-clipboard-user',
      description: 'Reduce treatment delays and administrative burden through efficient authorization management.',
      items: [
        'Authorization Requests Submissions',
        'Insurance Benefit Verification',
        'Clinical Documentation Coordination',
        'Assertive Follow-Up with Payers',
        'Authorization Tracking & Filing',
        'Expedited Priority Requests',
        'Authorization Renewal Management',
        'Real-time Status Monitoring'
      ],
      benefits: [
        'Faster approval turnarounds',
        'Reduced provider workload',
        'Improved patient satisfaction',
        'Better treatment continuity'
      ]
    },
    {
      id: 'collections',
      title: 'Patient Collection Services',
      icon: 'fa-hand-holding-dollar',
      description: 'Improve cash flow and reduce bad debt write-offs with compassionate, compliant patient billing and collection services.',
      items: [
        'Patient Statement Mailing',
        'Online Payment Portal Setup',
        'Patient Payment Plan Management',
        'Inbound Patient Billing Support',
        'Compassionate Outbound Reminders',
        'Soft Collections Administration',
        'Delinquency Account Identification',
        'Customized Patient Billing Policies',
        'Financial Hardship Program Setup'
      ],
      benefits: [
        'Increased patient collection rates',
        'Compassionate patient communication',
        'Reduced clinic bad debt',
        'Simplified patient payment options'
      ]
    }
  ];

  selectTab(id: string): void {
    this.activeTab = id;
  }

  getActiveService(): ServiceDetail {
    return this.services.find(s => s.id === this.activeTab) || this.services[0];
  }
}
