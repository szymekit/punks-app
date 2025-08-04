import { Component, Output, EventEmitter, output } from '@angular/core';

@Component({
  selector: 'ui-modal',
  templateUrl: './modal.component.html',
  styleUrls:   ['./modal.component.scss'],
})
export class ModalComponent {
 close = output<void>()
}
