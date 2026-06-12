// Calculator logic module

const Calculator = {
    currentValue: '0',
    expression: '',
    lastResult: null,
    shouldResetCurrent: false,
    pendingFunction: null,
    angleMode: 'deg',
    inverseMode: false,
    memory: 0,

    reset() {
        this.currentValue = '0';
        this.expression = '';
        this.lastResult = null;
        this.shouldResetCurrent = false;
        this.pendingFunction = null;
        this.angleMode = 'deg';
        this.inverseMode = false;
        this.memory = 0;
    },

    toRadians(deg) {
        return deg * Math.PI / 180;
    },

    toDegrees(rad) {
        return rad * 180 / Math.PI;
    },

    factorial(n) {
        if (n < 0) return NaN;
        if (!Number.isInteger(n)) return NaN;
        if (n === 0 || n === 1) return 1;
        if (n > 170) return Infinity;
        let result = 1;
        for (let i = 2; i <= n; i++) result *= i;
        return result;
    },

    appendNumber(num) {
        if (this.shouldResetCurrent) {
            this.currentValue = num === '.' ? '0.' : num;
            this.shouldResetCurrent = false;
        } else if (this.currentValue === '0' && num !== '.') {
            this.currentValue = num;
        } else if (num === '.' && this.currentValue.includes('.')) {
            return;
        } else {
            this.currentValue += num;
        }
    },

    appendText(text) {
        if (this.shouldResetCurrent) {
            this.expression += this.currentValue + ' ';
            this.currentValue = text;
            this.shouldResetCurrent = false;
        } else if (this.currentValue === '0') {
            this.currentValue = text;
        } else {
            this.currentValue += text;
        }
    },

    appendOperator(op) {
        this.expression += this.currentValue + ' ' + op + ' ';
        this.shouldResetCurrent = true;
    },

    toggleSign() {
        if (this.currentValue !== '0') {
            if (this.currentValue.startsWith('-')) {
                this.currentValue = this.currentValue.substring(1);
            } else {
                this.currentValue = '-' + this.currentValue;
            }
        }
    },

    insertConstant(constant) {
        const value = constant === 'pi' ? Math.PI.toString() : Math.E.toString();
        if (this.shouldResetCurrent || this.currentValue === '0') {
            this.currentValue = value;
            this.shouldResetCurrent = false;
        } else {
            this.currentValue += ' * ' + value;
        }
    },

    applyFunction(func) {
        const num = parseFloat(this.currentValue);
        let result;

        switch (func) {
            case 'square':
                result = num * num;
                break;
            case 'cube':
                result = num * num * num;
                break;
            case 'sqrt':
                result = Math.sqrt(num);
                break;
            case 'cbrt':
                result = Math.cbrt(num);
                break;
            case 'reciprocal':
                result = 1 / num;
                break;
            case 'factorial':
                result = this.factorial(Math.floor(num));
                break;
            case 'ln':
                result = Math.log(num);
                break;
            case 'log':
                result = Math.log10(num);
                break;
            case 'exp':
                result = Math.exp(num);
                break;
            case 'tenPow':
                result = Math.pow(10, num);
                break;
            case 'abs':
                result = Math.abs(num);
                break;
            case 'percent':
                result = num / 100;
                break;
            case 'sin':
                if (this.inverseMode) {
                    result = this.angleMode === 'deg' ? this.toDegrees(Math.asin(num)) : Math.asin(num);
                } else {
                    result = Math.sin(this.angleMode === 'deg' ? this.toRadians(num) : num);
                }
                break;
            case 'cos':
                if (this.inverseMode) {
                    result = this.angleMode === 'deg' ? this.toDegrees(Math.acos(num)) : Math.acos(num);
                } else {
                    result = Math.cos(this.angleMode === 'deg' ? this.toRadians(num) : num);
                }
                break;
            case 'tan':
                if (this.inverseMode) {
                    result = this.angleMode === 'deg' ? this.toDegrees(Math.atan(num)) : Math.atan(num);
                } else {
                    result = Math.tan(this.angleMode === 'deg' ? this.toRadians(num) : num);
                }
                break;
            case 'power':
                this.pendingFunction = 'power';
                this.expression = this.currentValue + ' ^ ';
                this.shouldResetCurrent = true;
                return;
            case 'nthroot':
                this.pendingFunction = 'nthroot';
                this.expression = this.currentValue + ' ^(1/';
                this.shouldResetCurrent = true;
                return;
            default:
                return;
        }

        if (isNaN(result) || !isFinite(result)) {
            this.currentValue = 'Error';
        } else {
            this.currentValue = String(parseFloat(result.toPrecision(12)));
        }
        this.shouldResetCurrent = true;
    },

    calculate() {
        let evalExpression = this.expression + this.currentValue;

        if (this.pendingFunction === 'nthroot') {
            evalExpression += ')';
            this.pendingFunction = null;
        }

        // Replace display operators with JS operators
        evalExpression = evalExpression
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/−/g, '-')
            .replace(/\^/g, '**')
            .replace(/mod/g, '%');

        try {
            const result = Function('"use strict"; return (' + evalExpression + ')')();

            if (isNaN(result) || !isFinite(result)) {
                this.currentValue = 'Error';
            } else {
                this.currentValue = String(parseFloat(result.toPrecision(12)));
                this.lastResult = result;
            }
        } catch (e) {
            this.currentValue = 'Error';
        }

        this.expression = '';
        this.shouldResetCurrent = true;
        this.pendingFunction = null;
    },

    clearAll() {
        this.currentValue = '0';
        this.expression = '';
        this.lastResult = null;
        this.shouldResetCurrent = false;
        this.pendingFunction = null;
    },

    backspace() {
        if (this.currentValue.length > 1) {
            this.currentValue = this.currentValue.slice(0, -1);
        } else {
            this.currentValue = '0';
        }
    },

    memoryClear() {
        this.memory = 0;
    },

    memoryRecall() {
        this.currentValue = String(this.memory);
        this.shouldResetCurrent = true;
    },

    memoryAdd() {
        this.memory += parseFloat(this.currentValue) || 0;
    },

    memorySubtract() {
        this.memory -= parseFloat(this.currentValue) || 0;
    },

    setAngleMode(mode) {
        this.angleMode = mode;
    },

    toggleInverse() {
        this.inverseMode = !this.inverseMode;
    }
};

// Export for Node.js/Jest
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Calculator;
}
