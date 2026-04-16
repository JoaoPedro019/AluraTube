import { Directive, ElementRef, HostListener, AfterViewInit } from '@angular/core';

@Directive({
  selector: '[appAutoResize]',
  standalone: true
})
export class AutoResizeDirective implements AfterViewInit {
  constructor(private el: ElementRef) {}

  @HostListener('input')
  onInput() {
    this.resize();
  }

  ngAfterViewInit() {
    this.resize();
  }

  private resize() {
    const element = this.el.nativeElement;
    element.style.height = 'auto';
    element.style.height = element.scrollHeight + 'px';
  }
}
