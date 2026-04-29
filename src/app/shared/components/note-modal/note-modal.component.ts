import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NoteServices } from '../../../core/services/note';

@Component({
  selector: 'app-note-modal',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './note-modal.component.html',
  styleUrl: './note-modal.component.css',
})
export class NoteModalComponent {
  @Input() visible = false;
  @Input() mode: 'create' | 'edit' = 'create';
  @Input() note: any = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private notesService: NoteServices,
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required],
    });
  }

  onClose() {
    this.close.emit();
    this.form.reset();
  }

  onSubmit() {
    if (this.form.valid) {
      this.save.emit(this.form.value); // { title, content }
      this.notesService.triggerRefresh(); // 🔥 notify list
      this.form.reset();
    } else {
      alert('Please fill in all fields');
    }
  }

  ngOnChanges() {
    if (this.mode === 'edit' && this.note) {
      this.form.patchValue({
        title: this.note.title,
        content: this.note.content,
      });
    } else {
      this.form.reset();
    }
  }
}
