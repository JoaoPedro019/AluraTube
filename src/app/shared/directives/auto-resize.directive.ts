import { Directive, ElementRef, HostListener, OnInit } from '@angular/core';

@Directive({
  selector: '[appAutoResize]',
  standalone: true
})
export class AutoResizeDirective implements OnInit {
  constructor(private el: ElementRef) {}

  ngOnInit() {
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
