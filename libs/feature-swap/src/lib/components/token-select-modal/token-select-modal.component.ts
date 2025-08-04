import { Component, signal, computed, input, output, inject } from '@angular/core';
import { TokenService } from '@punks-app/data-access';
import { Token } from '@punks-app/core';

@Component({
  selector: 'fs-token-select-modal',
  templateUrl: './token-select-modal.component.html',
  styleUrls: ['./token-select-modal.component.scss'],
  standalone: true,
  imports: []
})
export class TokenSelectModalComponent {
  private tokenService: TokenService = inject(TokenService);

  forField = input<'sell' | 'buy'>();
  select = output<Token>();
  close = output<void>();

  public searchTerm = signal('');

  tokens = signal<Token[]>(this.tokenService.availableTokens());
  filteredTokens = computed(() =>
    this.tokens().filter(t =>
      t.symbol.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
      t.name.toLowerCase().includes(this.searchTerm().toLowerCase())
    )
  );

  onSearch(v: string) {
    this.searchTerm.set(v);
  }

  pick(t: Token) {
    this.select.emit(t);
  }
}
