import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Dragonball } from '../../services/dragonball';
import { Character } from '../../models/character';
import { CharacterFilterPipe } from '../../pipes/character-filter-pipe';

@Component({
  selector: 'app-character-list',
  imports: [FormsModule, CharacterFilterPipe],
  templateUrl: './character-list.html',
  styleUrl: './character-list.css'
})
export class CharacterList implements OnInit {
  private dbService = inject(Dragonball);

  characters: Character[] = [];
  listFilter: string = '';
  loading: boolean = true;
  selectedCharacter: Character | null = null;
  loadingDetail: boolean = false;

  ngOnInit(): void {
    this.dbService.getCharacters().subscribe({
      next: (data) => {
        this.characters = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar personajes:', err);
        this.loading = false;
      }
    });
  }

  openDetail(id: number): void {
    this.loadingDetail = true;
    this.dbService.getCharacterById(id).subscribe({
      next: (detail) => {
        this.selectedCharacter = detail;
        this.loadingDetail = false;
      },
      error: () => {
        this.loadingDetail = false;
      }
    });
  }

  closeDetail(): void {
    this.selectedCharacter = null;
  }
}