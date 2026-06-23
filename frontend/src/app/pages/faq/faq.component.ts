import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent {
  faqs: FaqItem[] = [
    {
      question: 'How long does provider credentialing take?',
      answer: 'Credentialing timelines vary by payer but typically range from 30 to 120 days depending on the insurance company, provider type, and accuracy of documentation submitted. Medicare usually takes 30-45 days, while commercial plans like BCBS can take 90-120 days. We track applications constantly to accelerate this process.',
      isOpen: false
    },
    {
      question: 'Do you handle Medicare and Medicaid enrollment?',
      answer: 'Yes, we assist with Medicare (CMS-855I/855B/855A), state-specific Medicaid programs, commercial payers, and regional managed care organizations (MCOs). We also manage re-credentialing, CAQH profile re-validations, and NPI updates.',
      isOpen: false
    },
    {
      question: 'Can you work with existing billing teams?',
      answer: 'Absolutely. We can act as a complete outsourced billing department or work alongside your internal staff to handle specialized tasks like overflow accounts receivable, prior authorizations, credentialing, or denial appeals.',
      isOpen: false
    },
    {
      question: 'Do you provide denial appeals support?',
      answer: 'Yes, our denial management services include analyzing claims root-causes, correcting billing codes or demographic errors, compiling clinical document packets, and submitting timely, professional appeals to recover lost revenue.',
      isOpen: false
    },
    {
      question: 'How is patient health information (PHI) protected?',
      answer: 'We are 100% HIPAA compliant. We sign standard Business Associate Agreements (BAAs) with all healthcare clients. All patient demographics, clinical notes, and financial files are securely sent and stored using AES-256 encrypted systems.',
      isOpen: false
    },
    {
      question: 'What are your rates or pricing models?',
      answer: 'We offer flexible pricing models: flat-rate fees per provider for credentialing and enrollment packages, flat-rate pricing for individual prior authorizations, or a small percentage-of-collections fee for end-to-end medical billing and RCM services. Contact us for a free practice audit and customized quote.',
      isOpen: false
    }
  ];

  toggleFaq(index: number): void {
    this.faqs[index].isOpen = !this.faqs[index].isOpen;
  }
}
