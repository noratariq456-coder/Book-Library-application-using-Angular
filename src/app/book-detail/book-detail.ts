import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BooksService } from '../services/books.service';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (book) {
      <h2>{{ book.title }}</h2>
      <p>{{ book.author }}</p>
      <p>{{ book.publishedYear }}</p>
      <p>{{ book.available ? 'Available' : 'Not available' }}</p>
      <p>{{ book.description }}</p>
    } @else {
      <h2>Book not found</h2>
    }
    <a routerLink="/">Back to list</a>
  `
})
export class BookDetailComponent {
  private route = inject(ActivatedRoute);
  private booksService = inject(BooksService);

  id = Number(this.route.snapshot.paramMap.get('id'));
  book = this.booksService.books().find(b => b.id === this.id);
}