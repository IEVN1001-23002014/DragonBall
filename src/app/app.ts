import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CharacterList } from './components/character-list/character-list';

@Component({
  imports: [RouterOutlet, CharacterList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  template: `<app-character-list />`
})
export class App {
  protected readonly title = signal('dragonball-pwa');
}
