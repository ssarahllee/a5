import { Component, Input } from '@angular/core';
import { Book } from '../../models/book';

@Component({
  imports: [],
  selector: 'app-book-card',
  styleUrl: './book-card.css',
  templateUrl: './book-card.html',
})
export class BookCard {
  @Input() book: Book = {
    key: '',
    title: '',
  };
}
