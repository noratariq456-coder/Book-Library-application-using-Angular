import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [FormsModule],
  template: `
    <form (submit)="onSubmit()" class="add-form">
      <input #titleInput [(ngModel)]="title" name="title" placeholder="Title" required />
      <input [(ngModel)]="author" name="author" placeholder="Author" />
      <input [(ngModel)]="genre" name="genre" placeholder="Genre" />
      <input type="number" [(ngModel)]="publishedYear" name="publishedYear" placeholder="Year" />
      <label><input type="checkbox" [(ngModel)]="available" name="available" /> Available</label>
      <button type="submit">Add Book</button>
      @if (submitted && titleInput.value === '') {
        <p style="color:#c0392b">Title is required</p>
      }
    </form>
  `,
  styles: `.add-form { background: white; border-radius: 10px; padding: 16px 20px; margin-bottom: 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }`
})
export class AddBookComponent {
  title = '';
  author = '';
  genre = '';
  available = true;
  publishedYear = 2024;
  coverUrl = '';
  submitted = false;

  @Output() addBook = new EventEmitter<{title: string, author: string, genre: string, available: boolean, publishedYear: number, coverUrl: string}>();

  onSubmit() {
    this.submitted = true;
    if (!this.title) return;
    this.addBook.emit({ title: this.title, author: this.author, genre: this.genre, available: this.available, publishedYear: this.publishedYear, coverUrl: this.coverUrl });
    this.title = ''; this.author = ''; this.genre = ''; this.available = true; this.publishedYear = 2024; this.coverUrl = ''; this.submitted = false;
  }
}