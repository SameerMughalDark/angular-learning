import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NoteServices {
  private api = 'http://localhost:7000/api/notes';
  constructor(private http: HttpClient) {}

  getAllNotes(): Observable<any> {
    return this.http.get(this.api);
  }
  createNote(data: { title: string; content: string }): Observable<any> {
    return this.http.post(this.api, data);
  }
  updateNote(
    id: string,
    data: { title: string; content: string },
  ): Observable<any> {
    return this.http.put(`${this.api}/${id}`, data);
  }
  deleteNote(id: string): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

  //for rerndering or refetch the api on any modal close that are in different component
  private refreshNotesSubject = new Subject<void>();
  refreshNotes$ = this.refreshNotesSubject.asObservable();

  triggerRefresh() {
    this.refreshNotesSubject.next();
  }
}
