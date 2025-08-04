import { Injectable, Signal, signal } from '@angular/core';
import { Token } from '@punks-app/core';

@Injectable({
  providedIn: 'root',
})
export class TokenService {
  availableTokens: Signal<Token[]> = signal<Token[]>([
    { symbol: 'ADA', name: 'Cardano', iconUrl: '/assets/svg/cardano.svg' },
    { symbol: 'BTC', name: 'Bitcoin', iconUrl: '/assets/svg/bitcoin.svg' },
    { symbol: 'DASH', name: 'Dash', iconUrl: '/assets/svg/dash.svg' },
    { symbol: 'ETH', name: 'Ethereum', iconUrl: '/assets/svg/ethereum.svg' },
    { symbol: 'USDT', name: 'Tether', iconUrl: '/assets/svg/tether.svg' },
    { symbol: 'LTC', name: 'Litecoin', iconUrl: '/assets/svg/litecoin.svg' },
    { symbol: 'XRP', name: 'Ripple', iconUrl: '/assets/svg/ripple.svg' },
    {
      symbol: 'BNB',
      name: 'Binance Coin',
      iconUrl: '/assets/svg/binance-coin.svg',
    },
    { symbol: 'SOL', name: 'Solana', iconUrl: '/assets/svg/solana.svg' },
  ]);
}
