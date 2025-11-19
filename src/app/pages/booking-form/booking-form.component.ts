import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { BookingService } from '../../services/booking.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css']
})
export class BookingFormComponent implements OnInit {
  bookingForm!: FormGroup;
  minDate: string;
  maxDate: string;
  timeSlots: string[] = [
    '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM',
    '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'
  ];
  isSubmitting = false;
  bookingSuccess = false;

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private router: Router
  ) {
    // Set min date to today
    this.minDate = new Date().toISOString().split('T')[0];
    
    // Set max date to 30 days from today
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    this.maxDate = maxDate.toISOString().split('T')[0];
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.bookingForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      date: ['', [Validators.required]],
      time: ['', [Validators.required]],
      guests: [2, [Validators.required, Validators.min(1), Validators.max(12)]],
      specialRequests: ['']
    });
  }

  onSubmit(): void {
    if (this.bookingForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      
      const bookingData = {
        ...this.bookingForm.value,
        status: 'pending'
      };

      this.bookingService.createBooking(bookingData).subscribe({
        next: (response) => {
          this.bookingSuccess = true;
          this.bookingForm.reset({
            guests: 2,
            date: '',
            time: ''
          });
          this.isSubmitting = false;
          
          // Redirect to home after 3 seconds
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 3000);
        },
        error: (error) => {
          console.error('Error creating booking:', error);
          this.isSubmitting = false;
        }
      });
    }
  }

  // Helper method to check if a form field is invalid
  isFieldInvalid(field: string): boolean {
    const control = this.bookingForm.get(field);
    return control ? (control.invalid && (control.dirty || control.touched)) : false;
  }
}
