import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SwapPageComponent } from '@punks-app/feature-swap';

@Component({
  imports: [RouterModule, SwapPageComponent],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'punks';
}
