import { Injectable, signal } from '@angular/core';
import { Book } from '../book.model';

@Injectable({
  providedIn: 'root'
})
export class BooksService {
  private booksSignal = signal<Book[]>([
    { id: 1, title: 'Rich Dad Poor Dad', author: 'Robert Kiyosaki', genre: 'Finance', available: true, favorite: false, publishedYear: 1997, coverUrl: 'https://covers.openlibrary.org/b/isbn/9781612680170-M.jpg', description: 'How two father figures shaped one man\'s views on money, work, and financial independence.' },
    { id: 2, title: 'فن اللامبالاة', author: 'مارك مانسون', genre: 'Self-help', available: true, favorite: true, publishedYear: 2016, coverUrl: 'https://covers.openlibrary.org/b/isbn/9786144720196-M.jpg', description: 'كتاب تطوير ذاتي يدعو للتركيز على ما يستحق اهتمامك فعلاً بدل مطاردة الإيجابية المستمرة.' },
    { id: 3, title: 'لأنك الله', author: 'علي جابر الفيفي', genre: 'Islamic', available: true, favorite: false, publishedYear: 2017, coverUrl: '', description: 'تأملات في عدد من أسماء الله الحسنى ومعانيها في حياتنا اليومية.' },
    { id: 4, title: 'It Ends with Us', author: 'Colleen Hoover', genre: 'Romance', available: false, favorite: false, publishedYear: 2016, coverUrl: 'https://covers.openlibrary.org/b/isbn/9781501110368-M.jpg', description: 'A story about love, difficult choices, and finding the courage to break a painful cycle.' },
    { id: 5, title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', available: true, favorite: false, publishedYear: 1937, coverUrl: 'https://covers.openlibrary.org/b/isbn/9780547928227-M.jpg', description: 'Bilbo Baggins is swept into an unexpected journey with dwarves to reclaim treasure guarded by a dragon.' },
    { id: 6, title: 'ثلاثية غرناطة', author: 'رضوى عاشور', genre: 'Historical Fiction', available: true, favorite: false, publishedYear: 1994, coverUrl: 'https://covers.openlibrary.org/b/isbn/9789770907375-M.jpg', description: 'قصة عائلة أندلسية عبر أجيال بعد سقوط غرناطة، وصراعها للحفاظ على هويتها.' }
  ]);

  books = this.booksSignal.asReadonly();
  private nextId = 7;

  addBook(title: string, author: string, genre: string, available: boolean, publishedYear: number, coverUrl: string) {
    const newBook: Book = { id: this.nextId++, title, author, genre, available, publishedYear, coverUrl, favorite: false, description: '' };
    this.booksSignal.update(books => [newBook, ...books]);
  }

  deleteBook(id: number) {
    this.booksSignal.update(books => books.filter(b => b.id !== id));
  }

  toggleFavorite(id: number) {
    this.booksSignal.update(books => books.map(b => b.id === id ? { ...b, favorite: !b.favorite } : b));
  }
}