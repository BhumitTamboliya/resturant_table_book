import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

export interface Booking {
  id?: number;
  customerName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt?: Date;
}

@Injectable({
  providedIn: 'root'
})

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private bookings: Booking[] = [];
  private bookingsSubject = new BehaviorSubject<Booking[]>([]);
  public bookings$ = this.bookingsSubject.asObservable();

  constructor() {}

  // Create a new booking
  createBooking(booking: Booking): Observable<Booking> {
    const newBooking: Booking = {
      ...booking,
      id: this.bookings.length + 1,
      status: 'pending',
      createdAt: new Date()
    };
    
    this.bookings.push(newBooking);
    this.bookingsSubject.next([...this.bookings]);
    return of(newBooking);
  }

  // Get all bookings
  getBookings(): Observable<Booking[]> {
    return this.bookings$;
  }

  // Get booking by ID
  getBookingById(id: number): Observable<Booking | undefined> {
    const booking = this.bookings.find(b => b.id === id);
    return of(booking);
  }

  // Update booking status
  updateBookingStatus(id: number, status: 'pending' | 'confirmed' | 'cancelled'): Observable<boolean> {
    const index = this.bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      this.bookings[index].status = status;
      this.bookingsSubject.next([...this.bookings]);
      return of(true);
    }
    return of(false);
  }
}
