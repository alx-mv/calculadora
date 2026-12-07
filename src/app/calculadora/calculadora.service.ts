import { Injectable, signal } from '@angular/core';

export type Operador = '+' | '-' | '*' | '/';

@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  readonly display = signal('0');
  readonly expression = signal('');
  readonly error = signal('');

  private storedValue: number | null = null;
  private pendingOperator: Operador | null = null;
  private startsNewEntry = true;

  inputDigit(digit: string): void {
    if (this.error()) {
      this.clear();
    }

    if (this.startsNewEntry || this.display() === '0') {
      this.display.set(digit);
      this.startsNewEntry = false;
      return;
    }

    this.display.update((value) => value + digit);
  }

  inputDecimal(): void {
    if (this.error()) {
      this.clear();
    }

    if (this.startsNewEntry) {
      this.display.set('0.');
      this.startsNewEntry = false;
      return;
    }

    if (!this.display().includes('.')) {
      this.display.update((value) => value + '.');
    }
  }

  chooseOperator(operator: Operador): void {
    if (this.error()) {
      return;
    }

    const currentValue = Number(this.display());
    if (
      this.pendingOperator &&
      this.storedValue !== null &&
      !this.startsNewEntry
    ) {
      const result = this.calculate(
        this.storedValue,
        currentValue,
        this.pendingOperator,
      );
      if (result === null) {
        this.showDivisionError();
        return;
      }
      this.storedValue = result;
      this.display.set(this.format(result));
    } else {
      this.storedValue = currentValue;
    }

    this.pendingOperator = operator;
    this.expression.set(`${this.format(this.storedValue)} ${operator}`);
    this.startsNewEntry = true;
  }

  calculateResult(): void {
    if (this.pendingOperator === null || this.storedValue === null || this.error()) {
      return;
    }

    const rightValue = Number(this.display());
    const leftValue = this.storedValue;
    const operator = this.pendingOperator;
    const result = this.calculate(leftValue, rightValue, operator);

    if (result === null) {
      this.showDivisionError();
      return;
    }

    this.expression.set(
      `${this.format(leftValue)} ${operator} ${this.format(rightValue)} =`,
    );
    this.display.set(this.format(result));
    this.storedValue = null;
    this.pendingOperator = null;
    this.startsNewEntry = true;
  }

  clear(): void {
    this.display.set('0');
    this.expression.set('');
    this.error.set('');
    this.storedValue = null;
    this.pendingOperator = null;
    this.startsNewEntry = true;
  }

  private calculate(left: number, right: number, operator: Operador): number | null {
    switch (operator) {
      case '+':
        return left + right;
      case '-':
        return left - right;
      case '*':
        return left * right;
      case '/':
        return right === 0 ? null : left / right;
    }
  }

  private showDivisionError(): void {
    this.display.set('Error');
    this.error.set('No se puede dividir entre cero.');
    this.expression.set('');
    this.storedValue = null;
    this.pendingOperator = null;
    this.startsNewEntry = true;
  }

  private format(value: number): string {
    return String(Number(value.toPrecision(12)));
  }
}
