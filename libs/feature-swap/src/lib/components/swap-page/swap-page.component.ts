import { Component, signal } from '@angular/core';
import { MarketSwapComponent } from '../market-swap/market-swap.component';
import { LimitSwapComponent } from '../limit-swap/limit-swap.component';

@Component({
  selector: 'fs-swap-page',
  templateUrl: './swap-page.component.html',
  styleUrl: './swap-page.component.scss',
  imports: [
    MarketSwapComponent,
    LimitSwapComponent,
  ],
})
export class SwapPageComponent {
  activeTab = signal<'market' | 'limit'>('market');
}
