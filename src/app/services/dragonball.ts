import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Character, CharacterResponse } from '../models/character';

@Injectable({
  providedIn: 'root'
})
export class Dragonball {
  private http = inject(HttpClient);
  private readonly apiUrl = 'https://dragonball-api.com/api/characters';

  getCharacters(limit: number = 58): Observable<Character[]> {
    return this.http
      .get<CharacterResponse>(`${this.apiUrl}?limit=${limit}`)
      .pipe(map((res) => res.items));
  }

  getCharacterById(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.apiUrl}/${id}`);
  }
}