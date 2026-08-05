import { Routes } from '@angular/router';
import { BookListComponent } from './book-list/book-list';
import { BookDetailComponent } from './book-detail/book-detail';
import { NotFoundComponent } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: BookListComponent },
  { path: 'item/:id', component: BookDetailComponent },
  { path: '**', component: NotFoundComponent }
];