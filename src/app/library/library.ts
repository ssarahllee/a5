import { BookService } from './../services/book.service';
import { Component } from '@angular/core';
import { BookCard } from '../components/book-card/book-card';

@Component({
  imports: [BookCard],
  selector: 'app-library',
  styleUrl: './library.css',
  templateUrl: './library.html',
})
export class Library {
  constructor(public bookService: BookService) {}
}
