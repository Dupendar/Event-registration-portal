import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  username: string | null = '';
  totalParticipants = 0;

  constructor(
    private authService: AuthService,
    private eventService: EventService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername();
    this.eventService.participants$.subscribe(list => {
      this.totalParticipants = list.length;
    });
  }

  goToEventRegistration(): void {
    this.router.navigate(['/event-registration']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
