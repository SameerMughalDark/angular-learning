import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NoteServices } from '../../../core/services/note';
import { NoteModalComponent } from '../note-modal/note-modal.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NoteModalComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  constructor(
    private router: Router,
    private noteService: NoteServices,
  ) {}
  onLogout() {
    localStorage.removeItem('authToken');
    this.router.navigate(['/login']);
  }
  showModal = false;

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  createNote(data: { title: string; content: string }) {
    this.noteService.createNote(data).subscribe({
      next: (res: any) => {
        console.log('Note created', res);
        this.showModal = false;
        this.noteService.getAllNotes(); // refresh list
      },
      error: (err: any) => console.log(err),
    });
  }
}
