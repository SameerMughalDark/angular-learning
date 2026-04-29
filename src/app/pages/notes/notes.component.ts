import { Component } from '@angular/core';
import { NoteServices } from '../../core/services/note';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { NoteModalComponent } from '../../shared/components/note-modal/note-modal.component';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    ConfirmDialogComponent,
    NoteModalComponent,
  ],
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.css',
})
export class NotesComponent {
  constructor(private noteServices: NoteServices) {}
  posts: any[] = [];
  showDialog = false;
  selectedId: string | null = null;
  showModal = false; //for update modal
  selectedNote: any = null;
  mode: 'create' | 'edit' = 'create';

  loadNotes() {
    this.noteServices.getAllNotes().subscribe((res) => {
      this.posts = res;
    });
  }

  openEditModal(note: any) {
    this.selectedNote = note;
    this.mode = 'edit';
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.selectedNote = null;
  }

  openDeleteDialog(id: string) {
    this.selectedId = id;
    this.showDialog = true;
  }

  closeDialog() {
    this.showDialog = false;
    this.selectedId = null;
  }

  deleteNote() {
    if (!this.selectedId) return;

    this.noteServices.deleteNote(this.selectedId).subscribe((res) => {
      this.loadNotes();
    });
    this.showDialog = false;
    this.selectedId = null;
  }
  handleSave(data: any) {
    debugger;
    if (this.mode === 'edit') {
      this.noteServices
        .updateNote(this.selectedNote._id, data)
        .subscribe(() => {
          this.loadNotes();
          this.closeModal();
        });
    }
  }

  ngOnInit() {
    this.loadNotes();
    this.noteServices.refreshNotes$.subscribe(() => {
      this.loadNotes(); // re-fetch when stream emits
    });
  }
}
