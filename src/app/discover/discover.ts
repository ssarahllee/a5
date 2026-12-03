import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookService } from '../services/book.service';
import { Book } from '../models/book';
import { BookCard } from '../components/book-card/book-card';

@Component({
  imports: [FormsModule, BookCard],
  selector: 'app-discover',
  styleUrl: './discover.css',
  templateUrl: './discover.html',
})
export class Discover {
  hasSearched: boolean = false;
  constructor(public bookService: BookService) {}

  search() {
    if (this.bookService.searchString !== '') {
      this.bookService
        .searchBooks(this.bookService.searchString, this.bookService.searchCategory)
        .subscribe((response) => {
          this.bookService.books = response.docs;
          this.bookService.saveSearch();
          this.hasSearched = true;
        });
    }
  }
}
