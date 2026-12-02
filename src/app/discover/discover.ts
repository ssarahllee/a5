import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookService } from '../services/book.service';
import { Book } from '../models/book';

@Component({
  imports: [FormsModule],
  selector: 'app-discover',
  styleUrl: './discover.css',
  templateUrl: './discover.html',
})
export class Discover {
  searchString: string = '';
  books: Book[] = [];

  constructor(private bookService: BookService) {}

  search() {
    if (this.searchString.trim() === '') {
      return;
    }

    this.bookService.searchBooks(this.searchString).subscribe((response) => {
      this.books = response.docs;
    });
  }
}
