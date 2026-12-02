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
    this.loadSearch();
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
    // check whether book already exists before adding
    if (this.isBookSaved(book) == false) {
      book.status = 'Want to Read';
      this.savedBooks.push(book);
      this.saveLibrary();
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
        this.saveLibrary();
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

  updateStatus(book: Book, status: string) {
    book.status = status;
    this.saveLibrary();
  }

  saveSearch() {
    localStorage.setItem('searchString', this.searchString);
    localStorage.setItem('searchCategory', this.searchCategory);
    localStorage.setItem('searchResults', JSON.stringify(this.books));
  }

  loadSearch() {
    const savedString = localStorage.getItem('searchString');
    const savedCategory = localStorage.getItem('searchCategory');
    const savedResults = localStorage.getItem('searchResults');

    if (savedString != null) {
      this.searchString = savedString;
    }
    if (savedCategory != null) {
      this.searchCategory = savedCategory;
    }
    if (savedResults != null) {
      this.books = JSON.parse(savedResults);
    }
  }
}
