import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Industry {
  name: string;
  icon: string;
  desc: string;
  details: string[];
}

@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './industries.component.html',
  styleUrls: ['./industries.component.css']
})
export class IndustriesComponent {
  industries: Industry[] = [
    {
      name: 'Physicians & Specialists',
      icon: 'fa-user-doctor',
      desc: 'Credentialing and billing solutions tailored for MDs, DOs, and specialty private practices.',
      details: ['Solo & Group Practices', 'Surgical Specialists', 'Internal Medicine', 'Pediatrics & OBGYN']
    },
    {
      name: 'NPs & Physician Assistants',
      icon: 'fa-user-nurse',
      desc: 'Helper support for mid-level clinicians securing independent or collaborative payer enrollment.',
      details: ['Nurse Practitioners (NPs)', 'Physician Assistants (PAs)', 'Collaborative Agreements', 'Independent Billers']
    },
    {
      name: 'Behavioral & Mental Health',
      icon: 'fa-brain',
      desc: 'Expert billing and enrollment for therapists, psychologists, and psychiatry clinics.',
      details: ['LCSWs, LMFTs, LPCs', 'Psychologists & Psychiatrists', 'Mental Health Clinics', 'Substance Abuse Centers']
    },
    {
      name: 'Therapy & Rehab Clinics',
      icon: 'fa-wheelchair',
      desc: 'Maximum reimbursement support for outpatient and home-based physical, occupational, and speech therapy.',
      details: ['Physical Therapy (PT)', 'Occupational Therapy (OT)', 'Speech Therapy (SLP)', 'Multidisciplinary Rehab']
    },
    {
      name: 'Hospitals & Medical Groups',
      icon: 'fa-hospital',
      desc: 'High-volume enrollment, provider data maintenance, and patient collection cycles.',
      details: ['Multi-Specialty Groups', 'Community Hospitals', 'Critical Access Care', 'Ambulatory Surgery Centers']
    },
    {
      name: 'Home Health & Hospice',
      icon: 'fa-house-chimney-medical',
      desc: 'Specialized Medicare and Medicaid enrollment support for home-based nursing and care organizations.',
      details: ['Home Health Agencies', 'Hospice Care Providers', 'Medicare Part A Enrollment', 'State Medicaid Programs']
    },
    {
      name: 'Urgent Care Centers',
      icon: 'fa-kit-medical',
      desc: 'Fast-track credentialing for clinic providers to ensure they are active immediately upon hire.',
      details: ['Walk-in Medical Clinics', 'Retail Clinics', 'Roster Delegations', 'Rapid Provider Adds']
    },
    {
      name: 'Telehealth Providers',
      icon: 'fa-laptop-medical',
      desc: 'Cross-state licensing and multi-state insurance enrollment to support digital health coverage.',
      details: ['Virtual Care Platforms', 'Multi-State Credentialing', 'Out-of-State Enrollments', 'Digital Practice Codes']
    }
  ];
}
