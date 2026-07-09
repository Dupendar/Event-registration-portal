import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Participant } from '../models/participant.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private readonly storageKey = 'erp_participants';
  private participantsSubject = new BehaviorSubject<Participant[]>(this.loadFromStorage());
  participants$: Observable<Participant[]> = this.participantsSubject.asObservable();

  private loadFromStorage(): Participant[] {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? (JSON.parse(data) as Participant[]) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(participants: Participant[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(participants));
  }

  getParticipants(): Participant[] {
    return this.participantsSubject.value;
  }

  addParticipant(participant: Omit<Participant, 'id'>): void {
    const current = this.participantsSubject.value;
    const newId = current.length > 0 ? Math.max(...current.map(p => p.id)) + 1 : 1;
    const updated: Participant[] = [...current, { id: newId, ...participant }];
    this.participantsSubject.next(updated);
    this.saveToStorage(updated);
  }

  deleteParticipant(id: number): void {
    const updated = this.participantsSubject.value.filter(p => p.id !== id);
    this.participantsSubject.next(updated);
    this.saveToStorage(updated);
  }
}
