import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  searchString: string = '';
  searchCategory: string = 'title';
  books: Book[] = [];
  savedBooks: Book[] = [];
  private apiUrl = 'https://openlibrary.org/search.json';

  constructor(private http: HttpClient) {
    this.loadLibrary();
  }

  searchBooks(searchString: string, searchCategory: string) {
    return this.http.get<{ docs: Book[] }>(this.apiUrl, {
      params: {
        [searchCategory]: searchString,
        fields: 'key,title,author_name,cover_i,first_publish_year',
        limit: 20,
      },
    });
  }

  addBook(book: Book) {
    if (this.isBookSaved(book) == false) {
      // check whether book already exists before adding
      this.savedBooks.push(book);
    }
  }

  isBookSaved(book: Book) {
    for (let savedBook of this.savedBooks) {
      if (savedBook.key == book.key) {
        return true;
      }
    }
    return false;
  }

  removeBook(book: Book) {
    for (let i = 0; i < this.savedBooks.length; i++) {
      // match the book being removed
      if (this.savedBooks[i].key == book.key) {
        this.savedBooks.splice(i, 1);
        return;
      }
    }
  }

  saveLibrary() {
    localStorage.setItem('savedBooks', JSON.stringify(this.savedBooks));
  }
  loadLibrary() {
    const savedData = localStorage.getItem('savedBooks');
    if (savedData != null) {
      this.savedBooks = JSON.parse(savedData);
    }
  }
}
