import { Component, input, output } from '@angular/core';
import { Token } from '@punks-app/core';

@Component({
  selector: 'fs-transaction-success-modal',
  templateUrl: './transaction-success-modal.component.html',
  styleUrls: ['./transaction-success-modal.component.scss'],
  standalone: true,
})
export class TransactionSuccessModalComponent {
  buyAmount = input.required<number>();
  sellAmount = input.required<number>();
  baseToken = input.required<Token>();
  quoteToken = input.required<Token>();
  rate = input.required<number>();
  usdValue = input.required<number>();

  close = output<void>();
}
