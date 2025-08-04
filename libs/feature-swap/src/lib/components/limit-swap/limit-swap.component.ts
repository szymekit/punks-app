import { Component, signal, computed, inject } from '@angular/core';
import { TokenSelectModalComponent } from '../token-select-modal/token-select-modal.component';
import { TransactionSuccessModalComponent } from '../transaction-success-modal/transaction-success-modal.component';
import { TokenService } from '@punks-app/data-access';
import { SwapDetails, Token } from '@punks-app/core';

@Component({
  selector: 'fs-limit-swap',
  templateUrl: './limit-swap.component.html',
  styleUrl: './limit-swap.component.scss',
  imports: [TokenSelectModalComponent, TransactionSuccessModalComponent],
})
export class LimitSwapComponent {
  private tokenService = inject(TokenService);

  priceLimit = signal<number | null>(null);
  sellAmount = signal<number | null>(null);
  buyAmount = signal<number | null>(null);

  baseToken = signal<Token>(this.tokenService.availableTokens()[0]);
  quoteToken = signal<Token>(this.tokenService.availableTokens()[1]);

  modalFor = signal<'sell' | 'buy' | null>(null);

  showSuccessModal = signal(false);

  lastSwap = signal<SwapDetails>({
    buyAmount: 0,
    sellAmount: 0,
    baseToken: this.baseToken(),
    quoteToken: this.quoteToken(),
    rate: 0,
    usdValue: 0,
  });

  computedBuy = computed(() =>
    this.sellAmount() && this.priceLimit()
      ? +(this.sellAmount()! * this.priceLimit()!).toFixed(6)
      : null
  );

  openModal(which: 'sell' | 'buy') {
    this.modalFor.set(which);
  }

  selectToken(token: Token, forField: 'sell' | 'buy') {
    if (forField === 'sell') {
      this.baseToken.set(token);
    } else {
      this.quoteToken.set(token);
    }
    this.modalFor.set(null);
  }

  executeLimitOrder() {
    const buy = this.computedBuy() ?? 0;
    const sell = this.sellAmount() ?? 0;
    const price = this.priceLimit() ?? 0;

    this.lastSwap.set({
      buyAmount: buy,
      sellAmount: sell,
      baseToken: this.baseToken(),
      quoteToken: this.quoteToken(),
      rate: price,
      usdValue: buy * price,
    });

    this.showSuccessModal.set(true);
    this.sellAmount.set(null);
    this.buyAmount.set(null);
    this.priceLimit.set(null);
  }
}
