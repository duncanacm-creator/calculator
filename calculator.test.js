const Calculator = require('./calculator');

describe('Calculator', () => {
    beforeEach(() => {
        Calculator.reset();
    });

    describe('Basic number input', () => {
        test('should start with 0', () => {
            expect(Calculator.currentValue).toBe('0');
        });

        test('should append single digit', () => {
            Calculator.appendNumber('5');
            expect(Calculator.currentValue).toBe('5');
        });

        test('should append multiple digits', () => {
            Calculator.appendNumber('1');
            Calculator.appendNumber('2');
            Calculator.appendNumber('3');
            expect(Calculator.currentValue).toBe('123');
        });

        test('should handle decimal point', () => {
            Calculator.appendNumber('3');
            Calculator.appendNumber('.');
            Calculator.appendNumber('1');
            Calculator.appendNumber('4');
            expect(Calculator.currentValue).toBe('3.14');
        });

        test('should not allow multiple decimal points', () => {
            Calculator.appendNumber('3');
            Calculator.appendNumber('.');
            Calculator.appendNumber('1');
            Calculator.appendNumber('.');
            Calculator.appendNumber('4');
            expect(Calculator.currentValue).toBe('3.14');
        });

        test('should handle leading decimal', () => {
            Calculator.appendNumber('.');
            Calculator.appendNumber('5');
            expect(Calculator.currentValue).toBe('0.5');
        });

        test('should replace leading zero with digit', () => {
            Calculator.appendNumber('7');
            expect(Calculator.currentValue).toBe('7');
        });
    });

    describe('Basic arithmetic operations', () => {
        test('should add two numbers', () => {
            Calculator.appendNumber('5');
            Calculator.appendOperator('+');
            Calculator.appendNumber('3');
            Calculator.calculate();
            expect(Calculator.currentValue).toBe('8');
        });

        test('should subtract two numbers', () => {
            Calculator.appendNumber('9');
            Calculator.appendOperator('-');
            Calculator.appendNumber('4');
            Calculator.calculate();
            expect(Calculator.currentValue).toBe('5');
        });

        test('should multiply two numbers', () => {
            Calculator.appendNumber('6');
            Calculator.appendOperator('*');
            Calculator.appendNumber('7');
            Calculator.calculate();
            expect(Calculator.currentValue).toBe('42');
        });

        test('should divide two numbers', () => {
            Calculator.appendNumber('2');
            Calculator.appendNumber('0');
            Calculator.appendOperator('/');
            Calculator.appendNumber('4');
            Calculator.calculate();
            expect(Calculator.currentValue).toBe('5');
        });

        test('should handle division by zero', () => {
            Calculator.appendNumber('5');
            Calculator.appendOperator('/');
            Calculator.appendNumber('0');
            Calculator.calculate();
            expect(Calculator.currentValue).toBe('Error');
        });

        test('should handle modulo operation', () => {
            Calculator.appendNumber('1');
            Calculator.appendNumber('7');
            Calculator.appendOperator('%');
            Calculator.appendNumber('5');
            Calculator.calculate();
            expect(Calculator.currentValue).toBe('2');
        });

        test('should handle chained operations with operator precedence', () => {
            Calculator.appendNumber('2');
            Calculator.appendOperator('+');
            Calculator.appendNumber('3');
            Calculator.appendOperator('*');
            Calculator.appendNumber('4');
            Calculator.calculate();
            expect(Calculator.currentValue).toBe('14'); // 2 + (3 * 4) = 14 due to standard math precedence
        });
    });

    describe('Toggle sign', () => {
        test('should make positive number negative', () => {
            Calculator.appendNumber('5');
            Calculator.toggleSign();
            expect(Calculator.currentValue).toBe('-5');
        });

        test('should make negative number positive', () => {
            Calculator.appendNumber('5');
            Calculator.toggleSign();
            Calculator.toggleSign();
            expect(Calculator.currentValue).toBe('5');
        });

        test('should not toggle sign of zero', () => {
            Calculator.toggleSign();
            expect(Calculator.currentValue).toBe('0');
        });
    });

    describe('Clear functions', () => {
        test('clearAll should reset calculator', () => {
            Calculator.appendNumber('1');
            Calculator.appendNumber('2');
            Calculator.appendNumber('3');
            Calculator.appendOperator('+');
            Calculator.appendNumber('4');
            Calculator.clearAll();
            expect(Calculator.currentValue).toBe('0');
            expect(Calculator.expression).toBe('');
        });

        test('backspace should remove last digit', () => {
            Calculator.appendNumber('1');
            Calculator.appendNumber('2');
            Calculator.appendNumber('3');
            Calculator.backspace();
            expect(Calculator.currentValue).toBe('12');
        });

        test('backspace on single digit should result in 0', () => {
            Calculator.appendNumber('5');
            Calculator.backspace();
            expect(Calculator.currentValue).toBe('0');
        });
    });

    describe('Scientific functions - Powers and Roots', () => {
        test('should calculate square', () => {
            Calculator.appendNumber('5');
            Calculator.applyFunction('square');
            expect(Calculator.currentValue).toBe('25');
        });

        test('should calculate cube', () => {
            Calculator.appendNumber('3');
            Calculator.applyFunction('cube');
            expect(Calculator.currentValue).toBe('27');
        });

        test('should calculate square root', () => {
            Calculator.appendNumber('1');
            Calculator.appendNumber('6');
            Calculator.applyFunction('sqrt');
            expect(Calculator.currentValue).toBe('4');
        });

        test('should calculate cube root', () => {
            Calculator.appendNumber('2');
            Calculator.appendNumber('7');
            Calculator.applyFunction('cbrt');
            expect(Calculator.currentValue).toBe('3');
        });

        test('should calculate reciprocal', () => {
            Calculator.appendNumber('4');
            Calculator.applyFunction('reciprocal');
            expect(Calculator.currentValue).toBe('0.25');
        });

        test('should calculate e^x', () => {
            Calculator.appendNumber('1');
            Calculator.applyFunction('exp');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(Math.E, 10);
        });

        test('should calculate 10^x', () => {
            Calculator.appendNumber('3');
            Calculator.applyFunction('tenPow');
            expect(Calculator.currentValue).toBe('1000');
        });

        test('should calculate power (x^y)', () => {
            Calculator.appendNumber('2');
            Calculator.applyFunction('power');
            Calculator.appendNumber('8');
            Calculator.calculate();
            expect(Calculator.currentValue).toBe('256');
        });

        test('should calculate nth root', () => {
            Calculator.appendNumber('2');
            Calculator.appendNumber('7');
            Calculator.applyFunction('nthroot');
            Calculator.appendNumber('3');
            Calculator.calculate();
            expect(Calculator.currentValue).toBe('3');
        });
    });

    describe('Scientific functions - Logarithms', () => {
        test('should calculate natural log', () => {
            Calculator.currentValue = String(Math.E);
            Calculator.applyFunction('ln');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(1, 10);
        });

        test('should calculate log base 10', () => {
            Calculator.appendNumber('1');
            Calculator.appendNumber('0');
            Calculator.appendNumber('0');
            Calculator.applyFunction('log');
            expect(Calculator.currentValue).toBe('2');
        });

        test('should return Error for log of negative number', () => {
            Calculator.appendNumber('5');
            Calculator.toggleSign();
            Calculator.applyFunction('ln');
            expect(Calculator.currentValue).toBe('Error');
        });
    });

    describe('Scientific functions - Trigonometry (Degrees)', () => {
        beforeEach(() => {
            Calculator.setAngleMode('deg');
            Calculator.inverseMode = false;
        });

        test('should calculate sin(30) = 0.5', () => {
            Calculator.appendNumber('3');
            Calculator.appendNumber('0');
            Calculator.applyFunction('sin');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(0.5, 10);
        });

        test('should calculate cos(60) = 0.5', () => {
            Calculator.appendNumber('6');
            Calculator.appendNumber('0');
            Calculator.applyFunction('cos');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(0.5, 10);
        });

        test('should calculate tan(45) = 1', () => {
            Calculator.appendNumber('4');
            Calculator.appendNumber('5');
            Calculator.applyFunction('tan');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(1, 10);
        });

        test('should calculate sin(90) = 1', () => {
            Calculator.appendNumber('9');
            Calculator.appendNumber('0');
            Calculator.applyFunction('sin');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(1, 10);
        });

        test('should calculate cos(0) = 1', () => {
            Calculator.applyFunction('cos');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(1, 10);
        });
    });

    describe('Scientific functions - Trigonometry (Radians)', () => {
        beforeEach(() => {
            Calculator.setAngleMode('rad');
            Calculator.inverseMode = false;
        });

        test('should calculate sin(π/2) = 1', () => {
            Calculator.currentValue = String(Math.PI / 2);
            Calculator.applyFunction('sin');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(1, 10);
        });

        test('should calculate cos(π) = -1', () => {
            Calculator.currentValue = String(Math.PI);
            Calculator.applyFunction('cos');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(-1, 10);
        });
    });

    describe('Scientific functions - Inverse Trigonometry', () => {
        beforeEach(() => {
            Calculator.setAngleMode('deg');
            Calculator.inverseMode = true;
        });

        test('should calculate asin(0.5) = 30 degrees', () => {
            Calculator.appendNumber('0');
            Calculator.appendNumber('.');
            Calculator.appendNumber('5');
            Calculator.applyFunction('sin');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(30, 10);
        });

        test('should calculate acos(0.5) = 60 degrees', () => {
            Calculator.appendNumber('0');
            Calculator.appendNumber('.');
            Calculator.appendNumber('5');
            Calculator.applyFunction('cos');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(60, 10);
        });

        test('should calculate atan(1) = 45 degrees', () => {
            Calculator.appendNumber('1');
            Calculator.applyFunction('tan');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(45, 10);
        });
    });

    describe('Scientific functions - Other', () => {
        test('should calculate factorial of 5', () => {
            Calculator.appendNumber('5');
            Calculator.applyFunction('factorial');
            expect(Calculator.currentValue).toBe('120');
        });

        test('should calculate factorial of 0', () => {
            Calculator.applyFunction('factorial');
            expect(Calculator.currentValue).toBe('1');
        });

        test('should calculate factorial of 1', () => {
            Calculator.appendNumber('1');
            Calculator.applyFunction('factorial');
            expect(Calculator.currentValue).toBe('1');
        });

        test('should return NaN for factorial of negative number', () => {
            expect(Calculator.factorial(-5)).toBeNaN();
        });

        test('should calculate absolute value of negative number', () => {
            Calculator.appendNumber('5');
            Calculator.toggleSign();
            Calculator.applyFunction('abs');
            expect(Calculator.currentValue).toBe('5');
        });

        test('should calculate percent', () => {
            Calculator.appendNumber('5');
            Calculator.appendNumber('0');
            Calculator.applyFunction('percent');
            expect(Calculator.currentValue).toBe('0.5');
        });
    });

    describe('Constants', () => {
        test('should insert pi', () => {
            Calculator.insertConstant('pi');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(Math.PI, 10);
        });

        test('should insert e', () => {
            Calculator.insertConstant('e');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(Math.E, 10);
        });
    });

    describe('Memory functions', () => {
        test('should store and recall from memory', () => {
            Calculator.appendNumber('4');
            Calculator.appendNumber('2');
            Calculator.memoryAdd();
            Calculator.clearAll();
            Calculator.memoryRecall();
            expect(Calculator.currentValue).toBe('42');
        });

        test('should add to memory', () => {
            Calculator.appendNumber('1');
            Calculator.appendNumber('0');
            Calculator.memoryAdd();
            Calculator.clearAll();
            Calculator.appendNumber('5');
            Calculator.memoryAdd();
            Calculator.memoryRecall();
            expect(Calculator.currentValue).toBe('15');
        });

        test('should subtract from memory', () => {
            Calculator.appendNumber('2');
            Calculator.appendNumber('0');
            Calculator.memoryAdd();
            Calculator.clearAll();
            Calculator.appendNumber('5');
            Calculator.memorySubtract();
            Calculator.memoryRecall();
            expect(Calculator.currentValue).toBe('15');
        });

        test('should clear memory', () => {
            Calculator.appendNumber('4');
            Calculator.appendNumber('2');
            Calculator.memoryAdd();
            Calculator.memoryClear();
            Calculator.memoryRecall();
            expect(Calculator.currentValue).toBe('0');
        });
    });

    describe('Angle mode', () => {
        test('should set angle mode to deg', () => {
            Calculator.setAngleMode('deg');
            expect(Calculator.angleMode).toBe('deg');
        });

        test('should set angle mode to rad', () => {
            Calculator.setAngleMode('rad');
            expect(Calculator.angleMode).toBe('rad');
        });
    });

    describe('Inverse mode', () => {
        test('should toggle inverse mode on', () => {
            Calculator.toggleInverse();
            expect(Calculator.inverseMode).toBe(true);
        });

        test('should toggle inverse mode off', () => {
            Calculator.toggleInverse();
            Calculator.toggleInverse();
            expect(Calculator.inverseMode).toBe(false);
        });
    });

    describe('Utility functions', () => {
        test('toRadians should convert degrees to radians', () => {
            expect(Calculator.toRadians(180)).toBeCloseTo(Math.PI, 10);
            expect(Calculator.toRadians(90)).toBeCloseTo(Math.PI / 2, 10);
            expect(Calculator.toRadians(0)).toBe(0);
        });

        test('toDegrees should convert radians to degrees', () => {
            expect(Calculator.toDegrees(Math.PI)).toBeCloseTo(180, 10);
            expect(Calculator.toDegrees(Math.PI / 2)).toBeCloseTo(90, 10);
            expect(Calculator.toDegrees(0)).toBe(0);
        });

        test('factorial should handle edge cases', () => {
            expect(Calculator.factorial(0)).toBe(1);
            expect(Calculator.factorial(1)).toBe(1);
            expect(Calculator.factorial(10)).toBe(3628800);
            expect(Calculator.factorial(170)).toBe(7.257415615307994e+306);
            expect(Calculator.factorial(171)).toBe(Infinity);
            expect(Calculator.factorial(-1)).toBeNaN();
            expect(Calculator.factorial(5.5)).toBeNaN();
        });
    });

    describe('Parentheses', () => {
        test('should handle parentheses in expressions', () => {
            Calculator.appendText('(');
            Calculator.appendNumber('2');
            Calculator.appendOperator('+');
            Calculator.appendNumber('3');
            Calculator.appendText(')');
            Calculator.appendOperator('*');
            Calculator.appendNumber('4');
            Calculator.calculate();
            expect(Calculator.currentValue).toBe('20');
        });
    });

    describe('Edge cases', () => {
        test('should handle very large numbers', () => {
            Calculator.appendNumber('9');
            Calculator.currentValue = '999999999999';
            Calculator.applyFunction('square');
            expect(Calculator.currentValue).not.toBe('Error');
        });

        test('should handle very small numbers', () => {
            Calculator.currentValue = '0.0000001';
            Calculator.applyFunction('square');
            expect(parseFloat(Calculator.currentValue)).toBeCloseTo(1e-14, 20);
        });

        test('should handle sqrt of negative number', () => {
            Calculator.appendNumber('4');
            Calculator.toggleSign();
            Calculator.applyFunction('sqrt');
            expect(Calculator.currentValue).toBe('Error');
        });
    });
});
