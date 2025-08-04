import { Injectable, signal, effect, Signal, WritableSignal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PriceService {
  private _price: WritableSignal<number> = signal(this.randomPrice());
  readonly price$: Signal<number> = this._price;

  constructor() {
    effect(() => {
      const id = setInterval(() => {
        this._price.set(this.randomPrice());
      }, 500);
      return () => clearInterval(id);
    });
  }

  private randomPrice(): number {
    return Number((3770 + Math.random() * 20).toFixed(2));
  }
}
