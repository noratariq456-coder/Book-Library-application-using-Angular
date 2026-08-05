import { Directive, Input, HostBinding } from '@angular/core';

@Directive({
  selector: '[appHighlightActive]',
  standalone: true
})
export class HighlightActiveDirective {
  @Input('appHighlightActive') isActive = false;

  @HostBinding('style.border') get border() {
    return this.isActive ? '2px solid #e0a800' : 'none';
  }
}