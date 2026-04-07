import { Directive, ElementRef, HostListener, OnInit } from '@angular/core';

@Directive({
  selector: '[appAutoResize]',
  standalone: true
})
export class AutoResizeDirective implements OnInit {
  constructor(private el: ElementRef) {}

  @HostListener('input')
  onInput() {
    this.resize();
  }

  ngOnInit() {
    setTimeout(() => this.resize(), 0);
  }

  private resize() {
    const element = this.el.nativeElement;
    element.style.height = 'auto';
    element.style.height = (element.scrollHeight + 2) + 'px';
  }
}
