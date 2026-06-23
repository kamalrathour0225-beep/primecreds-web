import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { ContactService, ContactSubmission } from '../../services/contact.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  // Form Model
  formData: ContactSubmission = {
    fullName: '',
    practiceName: '',
    email: '',
    phone: '',
    serviceNeeded: '',
    message: ''
  };

  // State Variables
  isLoading = false;
  submitSuccess = false;
  submitError = false;
  feedbackMessage = '';

  constructor(
    private route: ActivatedRoute,
    private contactService: ContactService
  ) {}

  ngOnInit(): void {
    // Read query parameter if redirected from services page
    this.route.queryParams.subscribe(params => {
      const selectedService = params['service'];
      if (selectedService) {
        this.formData.serviceNeeded = selectedService;
      }
    });
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.isLoading = true;
    this.submitSuccess = false;
    this.submitError = false;
    this.feedbackMessage = '';

    this.contactService.submitContact(this.formData).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.submitSuccess = true;
        this.feedbackMessage = response.message;
        
        // Reset form data and validation state
        form.resetForm({
          serviceNeeded: ''
        });
      },
      error: (error) => {
        this.isLoading = false;
        this.submitError = true;
        this.feedbackMessage = error.message || 'An error occurred while submitting your request. Please try again.';
      }
    });
  }
}
