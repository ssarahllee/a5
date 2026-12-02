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
  private apiUrl = 'https://openlibrary.org/search.json';

  constructor(private http: HttpClient) {}

  searchBooks(searchString: string, searchCategory: string) {
    return this.http.get<{ docs: Book[] }>(this.apiUrl, {
      params: {
        [searchCategory]: searchString,
        fields: 'key,title,author_name,cover_i,first_publish_year',
        limit: 20,
      },
    });
  }
}
