import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CalculadoraService, Operador } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalculadoraComponent {
  protected readonly calculadora = inject(CalculadoraService);

  protected elegirOperador(operador: Operador): void {
    this.calculadora.chooseOperator(operador);
  }
}
