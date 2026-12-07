import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  let calculadora: CalculadoraService;

  beforeEach(() => {
    calculadora = new CalculadoraService();
  });

  it('realiza las cuatro operaciones básicas', () => {
    calculadora.inputDigit('8');
    calculadora.chooseOperator('+');
    calculadora.inputDigit('4');
    calculadora.calculateResult();
    expect(calculadora.display()).toBe('12');

    calculadora.inputDigit('9');
    calculadora.chooseOperator('-');
    calculadora.inputDigit('2');
    calculadora.calculateResult();
    expect(calculadora.display()).toBe('7');

    calculadora.inputDigit('6');
    calculadora.chooseOperator('*');
    calculadora.inputDigit('7');
    calculadora.calculateResult();
    expect(calculadora.display()).toBe('42');

    calculadora.inputDigit('8');
    calculadora.chooseOperator('/');
    calculadora.inputDigit('2');
    calculadora.calculateResult();
    expect(calculadora.display()).toBe('4');
  });

  it('encadena operaciones usando el resultado intermedio', () => {
    calculadora.inputDigit('2');
    calculadora.chooseOperator('+');
    calculadora.inputDigit('3');
    calculadora.chooseOperator('*');
    calculadora.inputDigit('4');
    calculadora.calculateResult();

    expect(calculadora.display()).toBe('20');
  });

  it('admite decimales y evita errores de precisión comunes', () => {
    calculadora.inputDigit('0');
    calculadora.inputDecimal();
    calculadora.inputDigit('1');
    calculadora.inputDigit('0');
    calculadora.chooseOperator('+');
    calculadora.inputDigit('0');
    calculadora.inputDecimal();
    calculadora.inputDigit('2');
    calculadora.inputDigit('0');
    calculadora.calculateResult();

    expect(calculadora.display()).toBe('0.3');
  });

  it('informa la división entre cero y permite empezar de nuevo', () => {
    calculadora.inputDigit('5');
    calculadora.chooseOperator('/');
    calculadora.inputDigit('0');
    calculadora.calculateResult();

    expect(calculadora.display()).toBe('Error');
    expect(calculadora.error()).toBe('No se puede dividir entre cero.');

    calculadora.inputDigit('7');
    expect(calculadora.display()).toBe('7');
    expect(calculadora.error()).toBe('');
  });

  it('borra los valores y la operación pendiente', () => {
    calculadora.inputDigit('9');
    calculadora.chooseOperator('+');
    calculadora.clear();
    calculadora.inputDigit('3');
    calculadora.calculateResult();

    expect(calculadora.display()).toBe('3');
    expect(calculadora.expression()).toBe('');
  });
});
