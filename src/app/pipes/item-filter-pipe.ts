import { Pipe, PipeTransform } from '@angular/core';
import { Book } from '../book.model';

@Pipe({
  name: 'itemFilter',
  standalone: true
})
export class ItemFilterPipe implements PipeTransform {
  transform(books: Book[], searchTerm: string): Book[] {
    if (!searchTerm) return books;
    return books.filter(b => b.title.toLowerCase().includes(searchTerm.toLowerCase()));
  }
}