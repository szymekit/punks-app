import { Token } from '@punks-app/core';

export interface SwapDetails {
  buyAmount: number;
  sellAmount: number;
  baseToken: Token;
  quoteToken: Token;
  rate: number;
  usdValue: number;
}
