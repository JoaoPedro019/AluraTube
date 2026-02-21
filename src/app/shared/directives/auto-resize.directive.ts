import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appAutoResize]',
  standalone: true
})
export class AutoResizeDirective {
  constructor(private el: ElementRef) {}

  @HostListener('input')
  onInput() {
    this.adjust();
  }

  private adjust() {
    const element = this.el.nativeElement;
    element.style.overflow = 'hidden';
    element.style.height = 'auto';
    element.style.height = element.scrollHeight + 'px';
  }
}
