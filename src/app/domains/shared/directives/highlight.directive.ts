import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {

  element = inject(ElementRef);

  constructor() { }

  ngOnInit() {
// esto es como un css directo desde el código, 
// lo ideal es que esto se active con alguna interacción del usuario, 
// como un hover o un click
    this.element.nativeElement.style.backgroundColor = 'yellow';
  }

}
