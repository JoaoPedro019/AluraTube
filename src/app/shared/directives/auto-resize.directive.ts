import { Directive, ElementRef, HostListener, AfterViewInit } from '@angular/core';

@Directive({
  selector: 'textarea[appAutoResize]',
  standalone: true
})
export class AutoResizeDirective implements AfterViewInit {
  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    this.adjust();
  }

  @HostListener('input')
  onInput() {
    this.adjust();
  }

  private adjust() {
    const element = this.el.nativeElement;
    element.style.height = 'auto';
    element.style.height = element.scrollHeight + 'px';
  }
}
