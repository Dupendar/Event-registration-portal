import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Participant } from '../../models/participant.model';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-event-registration',
  templateUrl: './event-registration.component.html',
  styleUrls: ['./event-registration.component.css']
})
export class EventRegistrationComponent implements OnInit {
  registrationForm: FormGroup;
  participants: Participant[] = [];
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private router: Router
  ) {
    this.registrationForm = this.fb.group({
      participantName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      eventName: ['', [Validators.required]],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]]
    });
  }

  ngOnInit(): void {
    this.eventService.participants$.subscribe(list => {
      this.participants = list;
    });
  }

  get participantName() {
    return this.registrationForm.get('participantName');
  }

  get email() {
    return this.registrationForm.get('email');
  }

  get eventName() {
    return this.registrationForm.get('eventName');
  }

  get mobileNumber() {
    return this.registrationForm.get('mobileNumber');
  }

  onSubmit(): void {
    this.successMessage = '';

    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }

    this.eventService.addParticipant(this.registrationForm.value);
    this.successMessage = 'Participant registered successfully!';
    this.registrationForm.reset();

    setTimeout(() => (this.successMessage = ''), 2500);
  }

  onDelete(id: number): void {
    this.eventService.deleteParticipant(id);
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
