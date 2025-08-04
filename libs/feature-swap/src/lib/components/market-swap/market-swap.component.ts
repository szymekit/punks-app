import { Component, inject, signal, computed } from '@angular/core';
import { PriceService, TokenService } from '@punks-app/data-access';
import { SwapDetails, Token } from '@punks-app/core';
import { DecimalPipe } from '@angular/common';
import { TokenSelectModalComponent } from '../token-select-modal/token-select-modal.component';
import { TransactionSuccessModalComponent } from '../transaction-success-modal/transaction-success-modal.component';

type Priority = 'sell' | 'buy';

@Component({
  selector: 'fs-market-swap',
  templateUrl: './market-swap.component.html',
  styleUrl: './market-swap.component.scss',
  imports: [
    DecimalPipe,
    TokenSelectModalComponent,
    TransactionSuccessModalComponent,
  ],
})
export class MarketSwapComponent {
  private priceService = inject(PriceService);
  private tokenService = inject(TokenService);

  sellAmount = signal<number | null>(null);
  buyAmount = signal<number | null>(null);
  priority = signal<Priority>('sell');
  showModal = signal(false);

  showSuccessModal = signal(false);

  baseToken = signal<Token>(this.tokenService.availableTokens()[0]);
  quoteToken = signal<Token>(this.tokenService.availableTokens()[1]);
  price = this.priceService.price$;
  lastSwap = signal<SwapDetails>({
    buyAmount: 0,
    sellAmount: 0,
    baseToken: this.baseToken(),
    quoteToken: this.quoteToken(),
    rate: 0,
    usdValue: 0,
  });

  modalFor: 'sell' | 'buy' = 'sell';

  computedBuy = computed(() =>
    this.priority() === 'sell' && this.sellAmount() != null
      ? +(this.sellAmount()! * this.price()).toFixed(6)
      : null
  );

  usdValue = computed(() => {
    return (this.sellAmount() ?? 0) * this.price();
  });

  computedSell = computed(() =>
    this.priority() === 'buy' && this.buyAmount() != null
      ? +(this.buyAmount()! / this.price()).toFixed(6)
      : null
  );

  onSellInput(v: string) {
    const val = parseFloat(v) || 0;
    this.priority.set('sell');
    this.sellAmount.set(val);
    this.buyAmount.set(this.computedBuy());
  }

  onBuyInput(v: string) {
    const val = parseFloat(v) || 0;
    this.priority.set('buy');
    this.buyAmount.set(val);
    this.sellAmount.set(this.computedSell());
  }

  swapDirection() {
    const a = this.baseToken();
    this.baseToken.set(this.quoteToken());
    this.quoteToken.set(a);
    if (this.priority() === 'sell') this.buyAmount.set(this.computedBuy());
    else this.sellAmount.set(this.computedSell());
  }

  openSelector(which: 'sell' | 'buy') {
    this.modalFor = which;
    this.showModal.set(true);
  }

  selectToken(token: Token, forField: 'sell' | 'buy') {
    if (forField === 'sell') {
      this.baseToken.set(token);
    } else {
      this.quoteToken.set(token);
    }
    this.showModal.set(false);

    if (this.priority() === 'sell') {
      this.buyAmount.set(this.computedBuy());
    } else {
      this.sellAmount.set(this.computedSell());
    }
  }

  get canSwap() {
    return !!this.sellAmount() && !!this.buyAmount();
  }

  computedRate() {
    return this.price().toFixed(3);
  }

  executeSwap() {
    this.showSuccessModal.set(true);
    this.lastSwap.set({
      buyAmount: this.buyAmount() ?? 0,
      sellAmount: this.sellAmount() ?? 0,
      baseToken: this.baseToken(),
      quoteToken: this.quoteToken(),
      rate: this.price(),
      usdValue: this.usdValue(),
    });

    this.sellAmount.set(null);
    this.buyAmount.set(null);
  }
}
