// Scientific Calculator with LaTeX Rendering
class ScientificCalculator {
    constructor() {
        this.currentInput = '';
        this.lastResult = 0;
        this.isError = false;
        this.angleMode = 'degree'; // 'degree' or 'radian'

        // DOM Elements
        this.inputDisplay = document.getElementById('latexInput');
        this.outputDisplay = document.getElementById('latexOutput');
        this.errorDisplay = document.getElementById('errorDisplay');
        this.errorMessage = document.getElementById('errorMessage');
        this.themeToggle = document.getElementById('themeToggle');
        this.angleModeToggle = document.getElementById('angleModeToggle');

        // Initialize
        this.initializeEventListeners();
        this.initializeTheme();
        this.initializeAngleMode();

        // Wait for MathJax to load before initial display
        this.waitForMathJax().then(() => {
            this.updateDisplay();
        });

        // Initialize calculus and graphing features when elements are available
        setTimeout(() => {
            if (document.getElementById('derivativeBtn')) {
                this.calculusManager = new CalculusManager(this);
            }
        }, 100);
    }

    // Initialize all event listeners
    initializeEventListeners() {
        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Angle mode toggle
        this.angleModeToggle.addEventListener('click', () => this.toggleAngleMode());
        
        // Number buttons
        document.querySelectorAll('.number-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.animateButton(e.target);
                this.appendToInput(e.target.dataset.number);
            });
        });

        // Operator buttons
        document.querySelectorAll('.operator-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.animateButton(e.target);
                this.appendOperator(e.target.dataset.operator);
            });
        });

        // Function buttons
        document.querySelectorAll('.function-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.animateButton(e.target);
                this.appendFunction(e.target.dataset.function);
            });
        });

        // Constant buttons
        document.querySelectorAll('.constant-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.animateButton(e.target);
                this.appendConstant(e.target.dataset.constant);
            });
        });

        // Variable buttons
        document.querySelectorAll('.variable-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.animateButton(e.target);
                this.appendToInput(e.target.dataset.variable);
            });
        });

        // Bracket buttons
        document.querySelectorAll('.bracket-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.animateButton(e.target);
                this.appendToInput(e.target.dataset.bracket);
            });
        });

        // Decimal button
        document.querySelector('.decimal-btn').addEventListener('click', (e) => {
            this.animateButton(e.target);
            this.appendToInput(e.target.dataset.decimal);
        });
        
        // Control buttons
        document.getElementById('clearBtn').addEventListener('click', (e) => {
            this.animateButton(e.target);
            this.clear();
        });
        document.getElementById('backspaceBtn').addEventListener('click', (e) => {
            this.animateButton(e.target);
            this.backspace();
        });
        document.getElementById('equalsBtn').addEventListener('click', (e) => {
            this.animateButton(e.target);
            this.calculate();
        });

        // Advanced operations and graph buttons
        document.getElementById('advancedBtn').addEventListener('click', (e) => {
            this.animateButton(e.target);
            this.toggleAdvancedPanel();
        });
        document.getElementById('graphBtn').addEventListener('click', (e) => {
            this.animateButton(e.target);
            this.openGraphPage();
        });

        // Advanced panel controls
        document.getElementById('closePanelBtn').addEventListener('click', () => {
            this.hideAdvancedPanel();
        });
        document.getElementById('calculateCalculusBtn').addEventListener('click', () => {
            this.calculateCalculusOperation();
        });

        // Add Enter key support for calculus input
        document.getElementById('calculusInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.calculateCalculusOperation();
            }
        });

        // Calculus operation buttons
        document.querySelectorAll('.calculus-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectCalculusOperation(e.target.dataset.operation);
            });
        });
        
        // Keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    // Theme management
    initializeTheme() {
        const savedTheme = localStorage.getItem('calculator-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('calculator-theme', newTheme);
        this.updateThemeIcon(newTheme);
    }

    updateThemeIcon(theme) {
        const icon = this.themeToggle.querySelector('.theme-icon');
        icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    // Wait for MathJax to be ready
    waitForMathJax() {
        return new Promise((resolve) => {
            if (window.MathJax && window.MathJax.typesetPromise) {
                resolve();
            } else {
                // Check every 100ms for MathJax to load
                const checkMathJax = () => {
                    if (window.MathJax && window.MathJax.typesetPromise) {
                        resolve();
                    } else {
                        setTimeout(checkMathJax, 100);
                    }
                };
                checkMathJax();
            }
        });
    }

    // Angle mode management
    initializeAngleMode() {
        const savedAngleMode = localStorage.getItem('calculator-angle-mode') || 'degree';
        this.angleMode = savedAngleMode;
        this.updateAngleModeDisplay();
    }

    toggleAngleMode() {
        this.angleMode = this.angleMode === 'degree' ? 'radian' : 'degree';
        localStorage.setItem('calculator-angle-mode', this.angleMode);
        this.updateAngleModeDisplay();
    }

    updateAngleModeDisplay() {
        const text = this.angleModeToggle.querySelector('.angle-mode-text');
        text.textContent = this.angleMode === 'degree' ? 'DEG' : 'RAD';

        if (this.angleMode === 'radian') {
            this.angleModeToggle.classList.add('radian');
        } else {
            this.angleModeToggle.classList.remove('radian');
        }
    }

    // Input handling methods
    appendToInput(value) {
        if (this.isError) {
            this.clear();
        }
        this.currentInput += value;
        this.updateDisplay();
    }

    appendOperator(operator) {
        if (this.isError) {
            this.clear();
        }
        
        // Convert display operators to calculation operators
        const operatorMap = {
            '×': '*',
            '÷': '/',
            '−': '-'
        };
        
        const calcOperator = operatorMap[operator] || operator;
        this.currentInput += calcOperator;
        this.updateDisplay();
    }

    appendFunction(func) {
        if (this.isError) {
            this.clear();
        }
        
        const functionMap = {
            'sin': 'sin(',
            'cos': 'cos(',
            'tan': 'tan(',
            'asin': 'asin(',
            'acos': 'acos(',
            'atan': 'atan(',
            'sec': 'sec(',
            'csc': 'csc(',
            'cot': 'cot(',
            'log': 'log(',
            'ln': 'ln(',
            'log2': 'log2(',
            'sqrt': 'sqrt(',
            'cbrt': 'cbrt(',
            'nthroot': 'nthroot(',
            'abs': 'abs(',
            'factorial': '!',
            'percent': '/100',
            'mod': ' mod '
        };
        
        const funcString = functionMap[func] || func;
        this.currentInput += funcString;
        this.updateDisplay();
    }

    appendConstant(constant) {
        if (this.isError) {
            this.clear();
        }
        
        const constantMap = {
            'pi': 'π',
            'e': 'e',
            'theta': 'θ',
            'alpha': 'α',
            'beta': 'β'
        };
        
        const constString = constantMap[constant] || constant;
        this.currentInput += constString;
        this.updateDisplay();
    }

    // Control methods
    clear() {
        this.currentInput = '';
        this.lastResult = 0;
        this.isError = false;
        this.hideError();
        this.updateDisplay();
    }

    backspace() {
        if (this.isError) {
            this.clear();
            return;
        }
        
        this.currentInput = this.currentInput.slice(0, -1);
        this.updateDisplay();
    }

    // Display update methods
    updateDisplay() {
        const displayInput = this.currentInput || '0';
        const latexInput = this.convertToLatex(displayInput);

        this.inputDisplay.innerHTML = `$$${latexInput}$$`;

        this.renderMathJax(this.inputDisplay);
    }

    renderMathJax(element) {
        if (window.MathJax && window.MathJax.typesetPromise) {
            // Clear previous MathJax content
            if (window.MathJax.typesetClear) {
                window.MathJax.typesetClear([element]);
            }

            // Re-render MathJax
            window.MathJax.typesetPromise([element]).catch((err) => {
                console.error('MathJax rendering error:', err);
                // Fallback: try again after a short delay
                setTimeout(() => {
                    if (window.MathJax && window.MathJax.typesetPromise) {
                        window.MathJax.typesetPromise([element]).catch(console.error);
                    }
                }, 100);
            });
        } else {
            console.warn('MathJax not ready, will retry...');
            // Retry after MathJax loads
            setTimeout(() => this.renderMathJax(element), 200);
        }
    }

    updateOutput(result) {
        const latexResult = this.convertToLatex(result.toString());
        this.outputDisplay.innerHTML = `$$${latexResult}$$`;

        this.renderMathJax(this.outputDisplay);
    }

    // Convert mathematical expressions to LaTeX format
    convertToLatex(expression) {
        let latex = expression;
        
        // Replace mathematical symbols with LaTeX equivalents
        latex = latex.replace(/\*/g, ' \\times ');
        latex = latex.replace(/\//g, ' \\div ');
        latex = latex.replace(/sqrt\(/g, '\\sqrt{');
        latex = latex.replace(/cbrt\(/g, '\\sqrt[3]{');
        latex = latex.replace(/\^/g, '^');
        latex = latex.replace(/pi|π/g, '\\pi');
        latex = latex.replace(/theta|θ/g, '\\theta');
        latex = latex.replace(/alpha|α/g, '\\alpha');
        latex = latex.replace(/beta|β/g, '\\beta');
        latex = latex.replace(/infinity|∞/g, '\\infty');
        
        // Handle functions
        latex = latex.replace(/sin\(/g, '\\sin(');
        latex = latex.replace(/cos\(/g, '\\cos(');
        latex = latex.replace(/tan\(/g, '\\tan(');
        latex = latex.replace(/sec\(/g, '\\sec(');
        latex = latex.replace(/csc\(/g, '\\csc(');
        latex = latex.replace(/cot\(/g, '\\cot(');
        latex = latex.replace(/log\(/g, '\\log(');
        latex = latex.replace(/ln\(/g, '\\ln(');
        latex = latex.replace(/abs\(/g, '|');
        latex = latex.replace(/nthroot\(([^,]+),([^)]+)\)/g, '\\sqrt[$1]{$2}');
        
        // Balance parentheses for sqrt and cbrt
        latex = this.balanceLatexBraces(latex);
        
        return latex;
    }

    balanceLatexBraces(latex) {
        // Simple brace balancing for sqrt and cbrt functions
        let result = latex;
        let openBraces = 0;
        let inSqrt = false;
        
        for (let i = 0; i < result.length; i++) {
            if (result.substr(i, 6) === '\\sqrt{' || result.substr(i, 10) === '\\sqrt[3]{') {
                inSqrt = true;
                openBraces = 1;
                i += result.substr(i, 6) === '\\sqrt{' ? 5 : 9;
            } else if (inSqrt) {
                if (result[i] === '{') openBraces++;
                if (result[i] === '}') openBraces--;
                if (openBraces === 0) inSqrt = false;
            }
        }
        
        // Add missing closing braces
        while (openBraces > 0) {
            result += '}';
            openBraces--;
        }
        
        return result;
    }

    // Animation methods
    animateButton(button) {
        button.classList.add('pressed');
        setTimeout(() => {
            button.classList.remove('pressed');
        }, 100);
    }

    // Error handling
    showError(message) {
        this.isError = true;
        this.errorMessage.textContent = message;
        this.errorDisplay.style.display = 'block';

        // Add shake animation
        this.errorDisplay.classList.add('shake');
        setTimeout(() => {
            this.errorDisplay.classList.remove('shake');
        }, 300);
    }

    hideError() {
        this.errorDisplay.style.display = 'none';
        this.errorDisplay.classList.remove('shake');
    }

    // Keyboard support
    handleKeyboard(event) {
        // Check if user is typing in an input field
        const activeElement = document.activeElement;
        const isInputField = activeElement && (
            activeElement.tagName === 'INPUT' ||
            activeElement.tagName === 'TEXTAREA' ||
            activeElement.contentEditable === 'true'
        );

        // If user is typing in an input field, don't intercept the keyboard
        if (isInputField) {
            return;
        }

        const key = event.key;

        // Prevent default for calculator keys
        if ('0123456789+-*/().='.includes(key) || key === 'Enter' || key === 'Backspace' || key === 'Escape') {
            event.preventDefault();
        }

        if ('0123456789'.includes(key)) {
            this.appendToInput(key);
        } else if (key === '.') {
            this.appendToInput('.');
        } else if (key === '+') {
            this.appendOperator('+');
        } else if (key === '-') {
            this.appendOperator('−');
        } else if (key === '*') {
            this.appendOperator('×');
        } else if (key === '/') {
            this.appendOperator('÷');
        } else if (key === '(' || key === ')') {
            this.appendToInput(key);
        } else if (key === 'Enter' || key === '=') {
            this.calculate();
        } else if (key === 'Backspace') {
            this.backspace();
        } else if (key === 'Escape') {
            this.clear();
        }
    }

    // Mathematical calculation
    calculate() {
        if (!this.currentInput.trim()) {
            return;
        }

        try {
            this.hideError();
            const result = this.evaluateExpression(this.currentInput);

            if (isNaN(result) || !isFinite(result)) {
                throw new Error('Invalid calculation result');
            }

            this.lastResult = result;
            this.updateOutput(result);

            // Optionally replace current input with result for chaining calculations
            // this.currentInput = result.toString();

        } catch (error) {
            this.showError('Invalid expression or calculation error');
            console.error('Calculation error:', error);
        }
    }

    // Expression evaluation with mathematical functions
    evaluateExpression(expression) {
        // Replace constants with their numerical values
        let expr = expression;
        expr = expr.replace(/π|pi/g, Math.PI.toString());
        expr = expr.replace(/e(?![a-zA-Z])/g, Math.E.toString());
        expr = expr.replace(/θ|theta/g, '0'); // Default theta value
        expr = expr.replace(/α|alpha/g, '0'); // Default alpha value
        expr = expr.replace(/β|beta/g, '0'); // Default beta value

        // Replace mathematical functions
        expr = expr.replace(/log\(/g, 'Math.log10(');
        expr = expr.replace(/ln\(/g, 'Math.log(');
        expr = expr.replace(/log2\(/g, 'Math.log2(');
        expr = expr.replace(/sqrt\(/g, 'Math.sqrt(');
        expr = expr.replace(/cbrt\(/g, 'Math.cbrt(');
        expr = expr.replace(/abs\(/g, 'Math.abs(');

        // Handle trigonometric functions based on angle mode
        if (this.angleMode === 'degree') {
            // For degree mode, we'll handle conversion in the evaluation context
            expr = expr.replace(/sin\(/g, 'sinDeg(');
            expr = expr.replace(/cos\(/g, 'cosDeg(');
            expr = expr.replace(/tan\(/g, 'tanDeg(');
            expr = expr.replace(/asin\(/g, 'asinDeg(');
            expr = expr.replace(/acos\(/g, 'acosDeg(');
            expr = expr.replace(/atan\(/g, 'atanDeg(');
            expr = expr.replace(/sec\(/g, 'secDeg(');
            expr = expr.replace(/csc\(/g, 'cscDeg(');
            expr = expr.replace(/cot\(/g, 'cotDeg(');
        } else {
            // Radian mode - use Math functions directly
            expr = expr.replace(/sin\(/g, 'Math.sin(');
            expr = expr.replace(/cos\(/g, 'Math.cos(');
            expr = expr.replace(/tan\(/g, 'Math.tan(');
            expr = expr.replace(/asin\(/g, 'Math.asin(');
            expr = expr.replace(/acos\(/g, 'Math.acos(');
            expr = expr.replace(/atan\(/g, 'Math.atan(');
            expr = expr.replace(/sec\(/g, 'secRad(');
            expr = expr.replace(/csc\(/g, 'cscRad(');
            expr = expr.replace(/cot\(/g, 'cotRad(');
        }

        // Handle nth root: nthroot(n,x) = x^(1/n)
        expr = expr.replace(/nthroot\(([^,]+),([^)]+)\)/g, 'Math.pow($2, 1/$1)');

        // Handle factorial
        expr = expr.replace(/(\d+)!/g, (_, num) => {
            return this.factorial(parseInt(num)).toString();
        });

        // Handle percentage
        expr = expr.replace(/(\d+(?:\.\d+)?)%/g, (_, num) => {
            return (parseFloat(num) / 100).toString();
        });

        // Handle modulo
        expr = expr.replace(/(\d+(?:\.\d+)?)\s*mod\s*(\d+(?:\.\d+)?)/g, (_, a, b) => {
            return (parseFloat(a) % parseFloat(b)).toString();
        });

        // Handle power operator (improved to handle parentheses and functions)
        expr = expr.replace(/(\([^)]+\)|[a-zA-Z_]\w*\([^)]*\)|\d+(?:\.\d+)?)\^(\([^)]+\)|[a-zA-Z_]\w*\([^)]*\)|\d+(?:\.\d+)?)/g, 'Math.pow($1,$2)');

        // Validate expression for security
        if (!this.isValidExpression(expr)) {
            throw new Error('Invalid or unsafe expression');
        }

        // Helper function for fixing trigonometric results
        const fixTrigResult = (value, funcName) => {
            // Handle very small values that should be zero
            if (Math.abs(value) < 1e-15) {
                return 0;
            }

            // Handle values very close to 1 or -1 for inverse trig functions
            if (funcName.includes('asin') || funcName.includes('acos')) {
                if (Math.abs(value) > 1) {
                    throw new Error(`Invalid input for ${funcName}: value must be between -1 and 1`);
                }
            }

            return value;
        };

        // Create evaluation function with helper functions in scope
        const evalContext = {
            // Degree mode trigonometric functions
            sinDeg: (x) => fixTrigResult(Math.sin(this.degToRad(x)), 'sin'),
            cosDeg: (x) => fixTrigResult(Math.cos(this.degToRad(x)), 'cos'),
            tanDeg: (x) => {
                const cos_val = Math.cos(this.degToRad(x));
                if (Math.abs(cos_val) < 1e-15) {
                    throw new Error('tan is undefined at this angle');
                }
                return fixTrigResult(Math.tan(this.degToRad(x)), 'tan');
            },
            asinDeg: (x) => this.radToDeg(fixTrigResult(Math.asin(x), 'asin')),
            acosDeg: (x) => this.radToDeg(fixTrigResult(Math.acos(x), 'acos')),
            atanDeg: (x) => this.radToDeg(fixTrigResult(Math.atan(x), 'atan')),
            secDeg: (x) => {
                const cos_val = Math.cos(this.degToRad(x));
                if (Math.abs(cos_val) < 1e-15) {
                    throw new Error('sec is undefined at this angle');
                }
                return fixTrigResult(1 / cos_val, 'sec');
            },
            cscDeg: (x) => {
                const sin_val = Math.sin(this.degToRad(x));
                if (Math.abs(sin_val) < 1e-15) {
                    throw new Error('csc is undefined at this angle');
                }
                return fixTrigResult(1 / sin_val, 'csc');
            },
            cotDeg: (x) => {
                const tan_val = Math.tan(this.degToRad(x));
                if (Math.abs(tan_val) < 1e-15) {
                    throw new Error('cot is undefined at this angle');
                }
                return fixTrigResult(1 / tan_val, 'cot');
            },

            // Radian mode trigonometric functions
            secRad: (x) => {
                const cos_val = Math.cos(x);
                if (Math.abs(cos_val) < 1e-15) {
                    throw new Error('sec is undefined at this angle');
                }
                return fixTrigResult(1 / cos_val, 'sec');
            },
            cscRad: (x) => {
                const sin_val = Math.sin(x);
                if (Math.abs(sin_val) < 1e-15) {
                    throw new Error('csc is undefined at this angle');
                }
                return fixTrigResult(1 / sin_val, 'csc');
            },
            cotRad: (x) => {
                const tan_val = Math.tan(x);
                if (Math.abs(tan_val) < 1e-15) {
                    throw new Error('cot is undefined at this angle');
                }
                return fixTrigResult(1 / tan_val, 'cot');
            }
        };

        // Create function parameters from context
        const paramNames = Object.keys(evalContext);
        const paramValues = Object.values(evalContext);

        // Evaluate the expression
        return Function(...paramNames, '"use strict"; return (' + expr + ')')(...paramValues);
    }

    // Factorial calculation
    factorial(n) {
        if (n < 0) throw new Error('Factorial of negative number');
        if (n === 0 || n === 1) return 1;
        if (n > 170) throw new Error('Factorial too large'); // Prevent overflow

        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    // Angle conversion helper methods
    degToRad(degrees) {
        return degrees * (Math.PI / 180);
    }

    radToDeg(radians) {
        return radians * (180 / Math.PI);
    }

    // Validate expression for security (prevent code injection)
    isValidExpression(expr) {
        // Check for dangerous keywords first (most important security check)
        const dangerousKeywords = [
            'eval', 'function', 'Function', 'constructor', 'prototype',
            'window', 'document', 'global', 'process', 'require',
            'import', 'export', 'class', 'new', 'delete', 'typeof',
            'instanceof', 'in', 'void', 'with', 'debugger', 'var',
            'let', 'const', 'if', 'else', 'for', 'while', 'do',
            'switch', 'case', 'break', 'continue', 'return', 'try',
            'catch', 'finally', 'throw', 'this', 'super'
        ];

        const lowerExpr = expr.toLowerCase();
        for (const keyword of dangerousKeywords) {
            // Use word boundaries to avoid false positives
            const regex = new RegExp('\\b' + keyword + '\\b');
            if (regex.test(lowerExpr)) {
                return false;
            }
        }

        // More permissive character check - allow mathematical expressions
        // Remove all safe mathematical patterns and see what's left
        let cleanExpr = expr;

        // Remove numbers (including decimals and scientific notation)
        cleanExpr = cleanExpr.replace(/\d+\.?\d*([eE][+-]?\d+)?/g, '');

        // Remove operators and punctuation
        cleanExpr = cleanExpr.replace(/[+\-*/().,\s]/g, '');

        // Remove known safe function names
        cleanExpr = cleanExpr.replace(/Math|sin|cos|tan|asin|acos|atan|sec|csc|cot|log|ln|sqrt|abs|pow|Deg|Rad/g, '');

        // Remove any remaining alphabetic characters (variables, etc.)
        cleanExpr = cleanExpr.replace(/[a-zA-Z]/g, '');

        // If anything remains, it's suspicious
        return cleanExpr.length === 0;
    }

    // Advanced panel management
    toggleAdvancedPanel() {
        const panel = document.getElementById('advancedPanel');
        if (panel.style.display === 'none' || !panel.style.display) {
            panel.style.display = 'block';
        } else {
            panel.style.display = 'none';
        }
    }

    hideAdvancedPanel() {
        document.getElementById('advancedPanel').style.display = 'none';
    }

    openGraphPage() {
        window.open('graph.html', '_blank');
    }

    // Calculus operations
    selectCalculusOperation(operation) {
        // Remove active class from all buttons
        document.querySelectorAll('.calculus-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Add active class to selected button
        document.querySelector(`[data-operation="${operation}"]`).classList.add('active');

        // Show appropriate input parameters
        const inputParams = document.getElementById('inputParams');
        inputParams.style.display = 'block';

        switch (operation) {
            case 'derivative':
                inputParams.innerHTML = `
                    <input type="text" placeholder="Variable (default: x)" id="calcVariable" value="x" autocomplete="off" spellcheck="false">
                `;
                break;
            case 'integral':
                inputParams.innerHTML = `
                    <input type="text" placeholder="Variable (default: x)" id="calcVariable" value="x" autocomplete="off" spellcheck="false">
                `;
                break;
            case 'definite-integral':
                inputParams.innerHTML = `
                    <input type="text" placeholder="Variable (default: x)" id="calcVariable" value="x" autocomplete="off" spellcheck="false">
                    <input type="text" placeholder="Lower limit" id="lowerLimit" autocomplete="off" spellcheck="false">
                    <input type="text" placeholder="Upper limit" id="upperLimit" autocomplete="off" spellcheck="false">
                `;
                break;
            case 'limit':
                inputParams.innerHTML = `
                    <input type="text" placeholder="Variable (default: x)" id="calcVariable" value="x" autocomplete="off" spellcheck="false">
                    <input type="text" placeholder="Approaches (e.g., 0, infinity)" id="approaches" autocomplete="off" spellcheck="false">
                `;
                break;
            case 'summation':
                inputParams.innerHTML = `
                    <input type="text" placeholder="Variable (default: n)" id="calcVariable" value="n" autocomplete="off" spellcheck="false">
                    <input type="text" placeholder="From" id="fromValue" value="1" autocomplete="off" spellcheck="false">
                    <input type="text" placeholder="To" id="toValue" value="10" autocomplete="off" spellcheck="false">
                `;
                break;
            case 'product':
                inputParams.innerHTML = `
                    <input type="text" placeholder="Variable (default: n)" id="calcVariable" value="n" autocomplete="off" spellcheck="false">
                    <input type="text" placeholder="From" id="fromValue" value="1" autocomplete="off" spellcheck="false">
                    <input type="text" placeholder="To" id="toValue" value="5" autocomplete="off" spellcheck="false">
                `;
                break;
        }

        this.currentCalculusOperation = operation;

        // Focus the main expression input for better UX
        setTimeout(() => {
            const expressionInput = document.getElementById('calculusInput');
            if (expressionInput) {
                expressionInput.focus();
            }
        }, 100);
    }

    calculateCalculusOperation() {
        const expression = document.getElementById('calculusInput').value.trim();
        if (!expression) {
            this.showCalculusError('Please enter an expression');
            return;
        }

        try {
            let result = '';
            let latexResult = '';
            const operation = this.currentCalculusOperation;

            switch (operation) {
                case 'derivative':
                    const variable = document.getElementById('calcVariable')?.value || 'x';
                    try {
                        if (typeof math !== 'undefined' && math.derivative) {
                            const expr = math.parse(expression);
                            const derivative = math.derivative(expr, variable);
                            result = derivative.toString();
                            latexResult = `\\frac{d}{d${variable}}\\left(${this.toLatex(expression)}\\right) = ${this.toLatex(result)}`;
                        } else {
                            // Fallback: basic derivative rules
                            const derivativeResult = this.computeBasicDerivative(expression, variable);
                            latexResult = `\\frac{d}{d${variable}}\\left(${this.toLatex(expression)}\\right) = ${this.toLatex(derivativeResult)}`;
                        }
                    } catch (e) {
                        const derivativeResult = this.computeBasicDerivative(expression, variable);
                        latexResult = `\\frac{d}{d${variable}}\\left(${this.toLatex(expression)}\\right) = ${this.toLatex(derivativeResult)}`;
                    }
                    break;

                case 'integral':
                    const intVariable = document.getElementById('calcVariable')?.value || 'x';
                    const integralResult = this.computeBasicIntegral(expression, intVariable);
                    if (integralResult) {
                        latexResult = `\\int ${this.toLatex(expression)} \\, d${intVariable} = ${this.toLatex(integralResult)} + C`;
                    } else {
                        latexResult = `\\int ${this.toLatex(expression)} \\, d${intVariable}`;
                    }
                    break;

                case 'definite-integral':
                    const defIntVariable = document.getElementById('calcVariable')?.value || 'x';
                    const lower = document.getElementById('lowerLimit')?.value || 'a';
                    const upper = document.getElementById('upperLimit')?.value || 'b';

                    // Try to compute definite integral numerically
                    const defIntResult = this.computeDefiniteIntegral(expression, defIntVariable, lower, upper);
                    if (defIntResult !== null) {
                        latexResult = `\\int_{${lower}}^{${upper}} ${this.toLatex(expression)} \\, d${defIntVariable} = ${defIntResult}`;
                    } else {
                        latexResult = `\\int_{${lower}}^{${upper}} ${this.toLatex(expression)} \\, d${defIntVariable}`;
                    }
                    break;

                case 'limit':
                    const limVariable = document.getElementById('calcVariable')?.value || 'x';
                    const approaches = document.getElementById('approaches')?.value || 'a';

                    // Try to compute limit numerically
                    const limitResult = this.computeLimit(expression, limVariable, approaches);
                    if (limitResult !== null) {
                        latexResult = `\\lim_{${limVariable} \\to ${approaches}} ${this.toLatex(expression)} = ${limitResult}`;
                    } else {
                        latexResult = `\\lim_{${limVariable} \\to ${approaches}} ${this.toLatex(expression)}`;
                    }
                    break;

                case 'summation':
                    const sumVariable = document.getElementById('calcVariable')?.value || 'n';
                    const fromSum = document.getElementById('fromValue')?.value || '1';
                    const toSum = document.getElementById('toValue')?.value || '10';

                    // Compute summation
                    const sumResult = this.computeSummation(expression, sumVariable, fromSum, toSum);
                    if (sumResult !== null) {
                        latexResult = `\\sum_{${sumVariable}=${fromSum}}^{${toSum}} ${this.toLatex(expression)} = ${sumResult}`;
                    } else {
                        latexResult = `\\sum_{${sumVariable}=${fromSum}}^{${toSum}} ${this.toLatex(expression)}`;
                    }
                    break;

                case 'product':
                    const prodVariable = document.getElementById('calcVariable')?.value || 'n';
                    const fromProd = document.getElementById('fromValue')?.value || '1';
                    const toProd = document.getElementById('toValue')?.value || '5';

                    // Compute product
                    const prodResult = this.computeProduct(expression, prodVariable, fromProd, toProd);
                    if (prodResult !== null) {
                        latexResult = `\\prod_{${prodVariable}=${fromProd}}^{${toProd}} ${this.toLatex(expression)} = ${prodResult}`;
                    } else {
                        latexResult = `\\prod_{${prodVariable}=${fromProd}}^{${toProd}} ${this.toLatex(expression)}`;
                    }
                    break;

                default:
                    throw new Error('Unknown operation');
            }

            // Show result
            this.showCalculusResult(latexResult);

        } catch (error) {
            this.showCalculusError('Error: ' + error.message);
        }
    }

    toLatex(expression) {
        let latex = expression;

        // Replace mathematical symbols with LaTeX equivalents
        latex = latex.replace(/\*/g, ' \\cdot ');
        latex = latex.replace(/\^/g, '^');
        latex = latex.replace(/sqrt\(/g, '\\sqrt{');
        latex = latex.replace(/sin\(/g, '\\sin(');
        latex = latex.replace(/cos\(/g, '\\cos(');
        latex = latex.replace(/tan\(/g, '\\tan(');
        latex = latex.replace(/log\(/g, '\\log(');
        latex = latex.replace(/ln\(/g, '\\ln(');
        latex = latex.replace(/pi|π/g, '\\pi');
        latex = latex.replace(/infinity|∞/g, '\\infty');

        // Balance braces for sqrt
        const sqrtCount = (latex.match(/\\sqrt\{/g) || []).length;
        for (let i = 0; i < sqrtCount; i++) {
            latex += '}';
        }

        return latex;
    }

    showCalculusResult(latexResult) {
        const resultDiv = document.getElementById('calculusResult');
        const resultDisplay = document.getElementById('calculusResultDisplay');

        resultDisplay.innerHTML = `$$${latexResult}$$`;
        resultDiv.style.display = 'block';

        this.renderMathJax(resultDisplay);
    }

    showCalculusError(message) {
        const resultDiv = document.getElementById('calculusResult');
        const resultDisplay = document.getElementById('calculusResultDisplay');

        resultDisplay.innerHTML = `<span style="color: var(--error-color);">${message}</span>`;
        resultDiv.style.display = 'block';
    }

    // Basic derivative computation for common functions
    computeBasicDerivative(expression, variable) {
        try {
            // Handle simple polynomial terms
            if (expression.match(new RegExp(`^${variable}\\^(\\d+)$`))) {
                const match = expression.match(new RegExp(`^${variable}\\^(\\d+)$`));
                const power = parseInt(match[1]);
                if (power === 1) return '1';
                if (power === 2) return `2*${variable}`;
                return `${power}*${variable}^${power - 1}`;
            }

            // Handle x^n where n is a number
            if (expression.match(new RegExp(`^${variable}\\^(.+)$`))) {
                const match = expression.match(new RegExp(`^${variable}\\^(.+)$`));
                const power = match[1];
                return `${power}*${variable}^(${power}-1)`;
            }

            // Handle simple cases
            if (expression === variable) return '1';
            if (expression.match(/^\d+$/)) return '0'; // constant
            if (expression === `sin(${variable})`) return `cos(${variable})`;
            if (expression === `cos(${variable})`) return `-sin(${variable})`;
            if (expression === `tan(${variable})`) return `sec(${variable})^2`;
            if (expression === `ln(${variable})`) return `1/${variable}`;
            if (expression === `log(${variable})`) return `1/(${variable}*ln(10))`;
            if (expression === `exp(${variable})`) return `exp(${variable})`;
            if (expression === `sqrt(${variable})`) return `1/(2*sqrt(${variable}))`;

            // For complex expressions, try Math.js
            if (typeof math !== 'undefined' && math.derivative) {
                const expr = math.parse(expression);
                const derivative = math.derivative(expr, variable);
                return derivative.toString();
            }

            return `d/d${variable}(${expression})`;
        } catch (e) {
            return `d/d${variable}(${expression})`;
        }
    }

    // Basic integral computation for common functions
    computeBasicIntegral(expression, variable) {
        try {
            // Handle simple polynomial terms
            if (expression.match(new RegExp(`^${variable}\\^(\\d+)$`))) {
                const match = expression.match(new RegExp(`^${variable}\\^(\\d+)$`));
                const power = parseInt(match[1]);
                const newPower = power + 1;
                return `${variable}^${newPower}/${newPower}`;
            }

            // Handle simple cases
            if (expression === variable) return `${variable}^2/2`;
            if (expression === '1') return variable;
            if (expression.match(/^\d+$/)) return `${expression}*${variable}`;
            if (expression === `sin(${variable})`) return `-cos(${variable})`;
            if (expression === `cos(${variable})`) return `sin(${variable})`;
            if (expression === `1/${variable}`) return `ln(|${variable}|)`;
            if (expression === `exp(${variable})`) return `exp(${variable})`;
            if (expression === `1/sqrt(${variable})`) return `2*sqrt(${variable})`;

            return null; // Can't compute
        } catch (e) {
            return null;
        }
    }

    // Numerical definite integral using Simpson's rule
    computeDefiniteIntegral(expression, variable, lower, upper) {
        try {
            const a = parseFloat(lower);
            const b = parseFloat(upper);

            if (isNaN(a) || isNaN(b)) return null;

            const n = 1000; // Number of intervals
            const h = (b - a) / n;

            // Prepare expression for evaluation
            let sum = 0;

            for (let i = 0; i <= n; i++) {
                const x = a + i * h;
                const y = this.evaluateExpressionAt(expression, variable, x);

                if (isNaN(y) || !isFinite(y)) return null;

                if (i === 0 || i === n) {
                    sum += y;
                } else if (i % 2 === 1) {
                    sum += 4 * y;
                } else {
                    sum += 2 * y;
                }
            }

            const result = (h / 3) * sum;
            return Math.round(result * 1000000) / 1000000; // Round to 6 decimal places
        } catch (e) {
            return null;
        }
    }

    // Compute limit numerically
    computeLimit(expression, variable, approaches) {
        try {
            let target;
            if (approaches === 'infinity' || approaches === '∞') {
                target = 1000000; // Large number approximation
            } else if (approaches === '-infinity' || approaches === '-∞') {
                target = -1000000;
            } else {
                target = parseFloat(approaches);
                if (isNaN(target)) return null;
            }

            // Approach from both sides
            const epsilon = 0.0001;
            const leftValue = this.evaluateExpressionAt(expression, variable, target - epsilon);
            const rightValue = this.evaluateExpressionAt(expression, variable, target + epsilon);

            if (Math.abs(leftValue - rightValue) < 0.001) {
                return Math.round(leftValue * 1000000) / 1000000;
            }

            return null;
        } catch (e) {
            return null;
        }
    }

    // Compute summation
    computeSummation(expression, variable, from, to) {
        try {
            const start = parseInt(from);
            const end = parseInt(to);

            if (isNaN(start) || isNaN(end) || end - start > 1000) return null;

            let sum = 0;
            for (let i = start; i <= end; i++) {
                const value = this.evaluateExpressionAt(expression, variable, i);
                if (isNaN(value) || !isFinite(value)) return null;
                sum += value;
            }

            return Math.round(sum * 1000000) / 1000000;
        } catch (e) {
            return null;
        }
    }

    // Compute product
    computeProduct(expression, variable, from, to) {
        try {
            const start = parseInt(from);
            const end = parseInt(to);

            if (isNaN(start) || isNaN(end) || end - start > 100) return null;

            let product = 1;
            for (let i = start; i <= end; i++) {
                const value = this.evaluateExpressionAt(expression, variable, i);
                if (isNaN(value) || !isFinite(value)) return null;
                product *= value;
            }

            return Math.round(product * 1000000) / 1000000;
        } catch (e) {
            return null;
        }
    }

    // Helper function to evaluate expression at a specific value
    evaluateExpressionAt(expression, variable, value) {
        try {
            // Replace variable with value
            let expr = expression.replace(new RegExp(variable, 'g'), value.toString());

            // Handle mathematical functions
            expr = expr.replace(/sin\(/g, 'Math.sin(');
            expr = expr.replace(/cos\(/g, 'Math.cos(');
            expr = expr.replace(/tan\(/g, 'Math.tan(');
            expr = expr.replace(/log\(/g, 'Math.log10(');
            expr = expr.replace(/ln\(/g, 'Math.log(');
            expr = expr.replace(/exp\(/g, 'Math.exp(');
            expr = expr.replace(/sqrt\(/g, 'Math.sqrt(');
            expr = expr.replace(/abs\(/g, 'Math.abs(');
            expr = expr.replace(/\^/g, '**');
            expr = expr.replace(/pi|π/g, 'Math.PI');
            expr = expr.replace(/e(?![a-zA-Z])/g, 'Math.E');

            return Function('"use strict"; return (' + expr + ')')();
        } catch (e) {
            return NaN;
        }
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize calculator immediately
    new ScientificCalculator();

    // Also ensure MathJax processes any existing content
    if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise().catch(console.error);
    }
});
