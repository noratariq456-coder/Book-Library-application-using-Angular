import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UpperCasePipe, SlicePipe } from '@angular/common';
import { HighlightActiveDirective } from '../directives/highlight-active';
import { Book } from '../book.model';

@Component({
  selector: 'app-book-item',
  standalone: true,
  imports: [RouterLink, UpperCasePipe, SlicePipe, HighlightActiveDirective],
  template: `
    <div class="book-card" [class.favorite]="book.favorite" [appHighlightActive]="book.favorite" [attr.title]="book.title">
      @if (book.coverUrl) {
        <img [src]="book.coverUrl" [attr.alt]="book.title" class="cover" />
      }
      <h3>{{ book.title }}</h3>
      <p class="genre">{{ book.genre | uppercase }}</p>
      <p class="author">{{ book.author }}</p>
      <p class="status" [class.unavailable]="!book.available">{{ book.available ? 'Available' : 'Not available' }}</p>
      @if (book.description) {
        <p class="desc">{{ book.description | slice:0:60 }}...</p>
      }
      <div class="actions">
        <a [routerLink]="['/item', book.id]">Details</a>
        <button (click)="delete.emit(book.id)">Delete</button>
        <button (click)="toggleFavorite.emit(book.id)">⭐ Favorite</button>
      </div>
    </div>
  `,
  styles: `
    .book-card { background: white; border-radius: 10px; padding: 16px 20px; margin-bottom: 14px; box-shadow: 0 1px 4px rgba(0,0,0,0.08); overflow: auto; }
    .favorite { background: #fff8e1; }
    .genre { font-size: 12px; color: #999; letter-spacing: 0.5px; }
    .author { color: #555; }
    .status { font-size: 13px; color: #2e7d32; font-weight: 600; }
    .status.unavailable { color: #c0392b; }
    .desc { font-size: 13px; color: #777; }
    .cover { width: 70px; float: right; border-radius: 6px; }
    .actions { display: flex; gap: 10px; align-items: center; margin-top: 10px; }
  `
})
export class BookItemComponent {
  @Input() book!: Book;
  @Output() delete = new EventEmitter<number>();
  @Output() toggleFavorite = new EventEmitter<number>();
}