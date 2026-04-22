import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
  standalone: true
})
export class ReversePipe implements PipeTransform {

  transform(value: string): string {
    //entra: 'hola mundo' sale: 'odnum aloh' (al reves)
    return value.split('').reverse().join('');
  }

}
