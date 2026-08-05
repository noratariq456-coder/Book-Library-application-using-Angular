import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BooksService } from '../services/books.service';
import { BookItemComponent } from '../book-item/book-item';
import { AddBookComponent } from '../add-book/add-book';
import { ItemFilterPipe } from '../pipes/item-filter-pipe';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [FormsModule, BookItemComponent, AddBookComponent, ItemFilterPipe],
  template: `
    <app-add-book (addBook)="booksService.addBook($event.title, $event.author, $event.genre, $event.available, $event.publishedYear, $event.coverUrl)" />
    <input [(ngModel)]="searchTerm" placeholder="Search by title..." />
    <div class="book-list">
      @for (book of booksService.books() | itemFilter:searchTerm; track book.id) {
        <app-book-item [book]="book" (delete)="booksService.deleteBook($event)" (toggleFavorite)="booksService.toggleFavorite($event)" />
      }
    </div>
  `
})
export class BookListComponent implements OnInit {
  booksService = inject(BooksService);
  searchTerm = '';

  ngOnInit() {
    console.log('Books loaded:', this.booksService.books().length);
  }
}
