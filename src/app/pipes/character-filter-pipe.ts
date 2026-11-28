import { Pipe, PipeTransform } from '@angular/core';
import { Character } from '../models/character';

@Pipe({
  name: 'characterFilter'
})
export class CharacterFilterPipe implements PipeTransform {
  transform(characters: Character[], searchText: string): Character[] {
    if (!characters || !searchText.trim()) {
      return characters;
    }

    const filter = searchText.toLowerCase().trim();
    return characters.filter(
      (c) =>
        c.name.toLowerCase().includes(filter) ||
        c.race.toLowerCase().includes(filter) ||
        c.affiliation.toLowerCase().includes(filter)
    );
  }
}