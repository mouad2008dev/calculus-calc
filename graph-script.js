// Function Grapher Application
class FunctionGrapher {
    constructor() {
        this.currentFunction = 'sin(x)';
        
        // DOM Elements
        this.functionInput = document.getElementById('functionInput');
        this.plotBtn = document.getElementById('plotBtn');
        this.backBtn = document.getElementById('backBtn');
        this.themeToggle = document.getElementById('themeToggle');
        this.plotContainer = document.getElementById('plotContainer');
        this.errorDisplay = document.getElementById('errorDisplay');
        this.errorMessage = document.getElementById('errorMessage');
        this.functionLatex = document.getElementById('functionLatex');
        this.xMin = document.getElementById('xMin');
        this.xMax = document.getElementById('xMax');
        this.yMin = document.getElementById('yMin');
        this.yMax = document.getElementById('yMax');
        
        // Initialize
        this.initializeEventListeners();
        this.initializeTheme();
        this.plotFunction();
    }

    initializeEventListeners() {
        // Plot button
        this.plotBtn.addEventListener('click', () => this.plotFunction());
        
        // Function input - plot on Enter
        this.functionInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.plotFunction();
            }
        });
        
        // Range inputs - auto-update plot
        [this.xMin, this.xMax, this.yMin, this.yMax].forEach(input => {
            input.addEventListener('change', () => this.plotFunction());
        });
        
        // Back button
        this.backBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
        
        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // Example buttons
        document.querySelectorAll('.example-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const func = e.target.dataset.function;
                this.functionInput.value = func;
                this.plotFunction();
            });
        });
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
        
        // Re-plot to update graph colors
        this.plotFunction();
    }

    updateThemeIcon(theme) {
        const icon = this.themeToggle.querySelector('.theme-icon');
        icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    // Function plotting
    plotFunction() {
        try {
            this.hideError();
            
            const functionStr = this.functionInput.value.trim();
            if (!functionStr) {
                throw new Error('Please enter a function');
            }
            
            this.currentFunction = functionStr;
            this.processedFunction = this.preprocessFunction(functionStr); // Store processed function
            this.updateFunctionDisplay();
            
            // Get range values
            const xMin = parseFloat(this.xMin.value);
            const xMax = parseFloat(this.xMax.value);
            const yMin = parseFloat(this.yMin.value);
            const yMax = parseFloat(this.yMax.value);
            
            // Validate ranges
            if (xMin >= xMax) {
                throw new Error('X minimum must be less than X maximum');
            }
            if (yMin >= yMax) {
                throw new Error('Y minimum must be less than Y maximum');
            }
            
            // Generate data points
            const { xData, yData } = this.generateDataPoints(functionStr, xMin, xMax);
            
            // Create plot
            this.createPlot(xData, yData, xMin, xMax, yMin, yMax);
            
        } catch (error) {
            this.showError(error.message);
            console.error('Plotting error:', error);
        }
    }

    generateDataPoints(functionStr, xMin, xMax) {
        const numPoints = 1000;
        const step = (xMax - xMin) / numPoints;
        const xData = [];
        const yData = [];
        
        // Use stored processed function if available
        let processedFunction = this.processedFunction || this.preprocessFunction(functionStr);
        
        for (let i = 0; i <= numPoints; i++) {
            const x = xMin + i * step;
            
            try {
                // Evaluate function at x
                const y = this.evaluateFunction(processedFunction, x);
                
                // Check for valid result
                if (isFinite(y)) {
                    xData.push(x);
                    yData.push(y);
                } else {
                    // Add null for discontinuities
                    xData.push(x);
                    yData.push(null);
                }
            } catch (error) {
                // Skip invalid points
                xData.push(x);
                yData.push(null);
            }
        }
        
        return { xData, yData };
    }

    preprocessFunction(functionStr) {
        let processed = functionStr;
        
        // Replace common mathematical notation
        // Handle power operators by expanding them to multiplication (e.g., x^2 -> x*x)
        processed = processed.replace(/([a-zA-Z0-9_]+)\^(\d+)/g, (match, base, exponent) => {
            return Array(parseInt(exponent)).fill(base).join('*');
        });
        processed = processed.replace(/π|pi/g, 'pi'); // Pi constant
        processed = processed.replace(/e(?![a-zA-Z])/g, 'e'); // Euler's number
        
        // Handle implicit multiplication (e.g., 2x -> 2*x)
        processed = processed.replace(/(\d)([a-zA-Z])/g, '$1*$2');
        processed = processed.replace(/([a-zA-Z])(\d)/g, '$1*$2');
        processed = processed.replace(/\)(\d|[a-zA-Z])/g, ')*$1');
        processed = processed.replace(/(\d|\))\(/g, '$1*(');
        
        return processed;
    }

    evaluateFunction(functionStr, x) {
        // Use math.js to evaluate the function
        const scope = { x: x };
        return math.evaluate(functionStr, scope);
    }

    createPlot(xData, yData, xMin, xMax, yMin, yMax) {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        
        const trace = {
            x: xData,
            y: yData,
            type: 'scatter',
            mode: 'lines',
            line: {
                color: isDark ? '#4dabf7' : '#007bff',
                width: 2
            },
            name: `f(x) = ${this.currentFunction}`,
            connectgaps: false
        };

        const layout = {
            title: {
                text: `Graph of f(x) = ${this.currentFunction}`,
                font: {
                    color: isDark ? '#ffffff' : '#212529',
                    size: 16
                }
            },
            xaxis: {
                title: 'x',
                range: [xMin, xMax],
                gridcolor: isDark ? '#404040' : '#dee2e6',
                zerolinecolor: isDark ? '#666666' : '#adb5bd',
                color: isDark ? '#ffffff' : '#212529'
            },
            yaxis: {
                title: 'f(x)',
                range: [yMin, yMax],
                gridcolor: isDark ? '#404040' : '#dee2e6',
                zerolinecolor: isDark ? '#666666' : '#adb5bd',
                color: isDark ? '#ffffff' : '#212529'
            },
            plot_bgcolor: isDark ? '#2d2d2d' : '#ffffff',
            paper_bgcolor: isDark ? '#2d2d2d' : '#ffffff',
            font: {
                color: isDark ? '#ffffff' : '#212529'
            },
            margin: {
                l: 60,
                r: 30,
                t: 60,
                b: 60
            },
            showlegend: false
        };

        const config = {
            responsive: true,
            displayModeBar: true,
            modeBarButtonsToRemove: ['pan2d', 'select2d', 'lasso2d', 'autoScale2d'],
            displaylogo: false
        };

        Plotly.newPlot(this.plotContainer, [trace], layout, config);
    }

    updateFunctionDisplay() {
        // Convert function to LaTeX format for display
        const latexFunction = this.convertToLatex(this.currentFunction);
        this.functionLatex.innerHTML = `$$f(x) = ${latexFunction}$$`;
        
        // Re-render MathJax
        if (window.MathJax && window.MathJax.typesetPromise) {
            window.MathJax.typesetPromise([this.functionLatex]).catch((err) => {
                console.error('MathJax rendering error:', err);
            });
        }
    }

    convertToLatex(functionStr) {
        let latex = functionStr;
        
        // Replace mathematical functions and symbols
        latex = latex.replace(/\*\*/g, '^'); // Power operator
        latex = latex.replace(/\*/g, ' \\cdot '); // Multiplication
        latex = latex.replace(/sqrt\(/g, '\\sqrt{');
        latex = latex.replace(/sin\(/g, '\\sin(');
        latex = latex.replace(/cos\(/g, '\\cos(');
        latex = latex.replace(/tan\(/g, '\\tan(');
        latex = latex.replace(/log\(/g, '\\log(');
        latex = latex.replace(/ln\(/g, '\\ln(');
        latex = latex.replace(/exp\(/g, '\\exp(');
        latex = latex.replace(/abs\(/g, '|');
        latex = latex.replace(/pi/g, '\\pi');
        latex = latex.replace(/(?<!\\)e(?![a-zA-Z])/g, 'e');
        
        // Balance braces for sqrt
        const sqrtCount = (latex.match(/\\sqrt\{/g) || []).length;
        for (let i = 0; i < sqrtCount; i++) {
            latex += '}';
        }
        
        return latex;
    }

    // Error handling
    showError(message) {
        this.errorMessage.textContent = message;
        this.errorDisplay.style.display = 'block';
        
        // Auto-hide error after 5 seconds
        setTimeout(() => {
            this.hideError();
        }, 5000);
    }

    hideError() {
        this.errorDisplay.style.display = 'none';
    }
}

// Initialize the grapher when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FunctionGrapher();
});
