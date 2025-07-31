# Scientific Calculator with LaTeX Rendering

A responsive, feature-rich scientific calculator web application with real-time LaTeX rendering for mathematical expressions. Built with vanilla HTML, CSS, and JavaScript with no external dependencies except MathJax for LaTeX rendering.

## Features

### 🧮 Core Calculator Functions
- **Basic Operations**: Addition (+), Subtraction (−), Multiplication (×), Division (÷), Exponentiation (^)
- **Advanced Functions**: Square root (√), Cube root (∛), Nth root, Absolute value (|x|)
- **Trigonometric Functions**: sin, cos, tan, asin, acos, atan, sec, csc, cot
- **Logarithmic Functions**: log (base 10), ln (natural log), log₂, logₓ
- **Mathematical Constants**: π (pi), e (Euler's number), ∞ (infinity)
- **Greek Letters**: θ (theta), α (alpha), β (beta), γ (gamma), λ (lambda), μ (mu), σ (sigma)
- **Special Operations**: Factorial (!), Percentage (%), Modulo (mod)
- **Variables**: x, y, z, a, b, c
- **Brackets**: ( ), [ ], { }

### 🎓 Advanced Calculus Operations
- **Derivatives**: Symbolic differentiation with respect to any variable
- **Integrals**: Indefinite and definite integration with LaTeX rendering
- **Limits**: Limit calculations with customizable approach values
- **Summation**: Σ notation with configurable bounds and variables
- **Product**: Π notation for mathematical products
- **LaTeX Display**: All calculus results rendered in beautiful mathematical notation

### 📊 Interactive Function Graphing
- **Function Plotting**: Graph any mathematical function f(x)
- **Interactive Controls**: Zoom, pan, and customize graph appearance
- **Range Customization**: Set custom X and Y axis ranges
- **Function Examples**: Quick-select common functions (sin, cos, polynomials, etc.)
- **Real-time Updates**: Instant graph updates as you modify functions
- **Responsive Design**: Works seamlessly on mobile and desktop devices

### 🎨 User Interface
- **Real-time LaTeX Rendering**: All mathematical expressions are rendered beautifully using MathJax 3.x
- **Dual Display**: Separate input and output areas with LaTeX formatting
- **Dark/Light Mode**: Toggle between themes with smooth 0.3s transitions
- **Degree/Radian Mode**: Toggle between DEG and RAD modes for trigonometric functions
- **Responsive Design**: Optimized for mobile (320px+), tablet (768px+), and desktop (1024px+)
- **Touch-Friendly**: Minimum 44px tap targets for mobile devices
- **Smooth Animations**: Button press effects and theme transitions

### ⌨️ Input Methods
- **On-Screen Keyboard**: Complete mathematical keyboard with organized layout
- **Physical Keyboard Support**: Full keyboard navigation and input
- **Advanced Panel**: Dedicated calculus operations panel with intuitive controls
- **Graph Interface**: Separate graphing page with function input and range controls
- **Accessibility**: Tab navigation, focus indicators, and screen reader support

### 🛡️ Safety & Error Handling
- **Expression Validation**: Prevents code injection and unsafe operations
- **Error Messages**: User-friendly error display for invalid expressions
- **Input Sanitization**: Secure mathematical expression evaluation

## File Structure

```
math-tex/
├── index.html          # Main calculator HTML structure
├── styles.css          # Main calculator CSS with responsive design
├── script.js           # Main calculator JavaScript logic
├── graph.html          # Function graphing page
├── graph-styles.css    # Graphing page CSS
├── graph-script.js     # Graphing functionality
└── README.md           # This documentation file
```

## Technical Specifications

### Dependencies
- **MathJax 3.x**: For LaTeX rendering (loaded from CDN)
- **Math.js**: For symbolic mathematics and calculus operations
- **Plotly.js**: For interactive function graphing
- **All libraries loaded from CDN - no local installation required**

### Browser Support
- Modern browsers with ES6+ support
- Chrome 60+, Firefox 55+, Safari 12+, Edge 79+

### Responsive Breakpoints
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px  
- **Desktop**: 1024px+

### Performance Features
- Efficient DOM manipulation
- Optimized MathJax rendering
- Smooth CSS transitions (0.3s duration)
- localStorage theme persistence

## Usage

### Basic Operations
1. Click number buttons or use keyboard to input numbers
2. Use operator buttons (+, −, ×, ÷) for basic arithmetic
3. Press = or Enter to calculate results

### Advanced Functions
1. **Trigonometric**: Click sin, cos, tan buttons, then input value in parentheses
   - **DEG Mode**: Input angles in degrees (e.g., sin(30) = 0.5)
   - **RAD Mode**: Input angles in radians (e.g., sin(π/6) = 0.5)
2. **Logarithmic**: Use log, ln, or log₂ buttons followed by parentheses
3. **Roots**: Use √ for square root, ∛ for cube root
4. **Constants**: Click π or e to insert mathematical constants

### Calculus Operations
1. **Access Panel**: Click the "Calculus" button to open the advanced operations panel
2. **Select Operation**: Choose from derivatives, integrals, limits, summation, or products
3. **Enter Expression**: Input your mathematical expression (e.g., x^2, sin(x))
4. **Set Parameters**: Configure variables, bounds, or approach values as needed
5. **Calculate**: Click "Calculate" to see the result in beautiful LaTeX format

### Function Graphing
1. **Open Grapher**: Click the "Graph" button to open the function graphing page
2. **Enter Function**: Type any mathematical function f(x) (e.g., sin(x), x^2, log(x))
3. **Set Range**: Customize X and Y axis ranges for optimal viewing
4. **Plot Function**: Click "Plot Function" to generate an interactive graph
5. **Explore**: Use built-in zoom, pan, and hover features to explore the function

### Keyboard Shortcuts
- **Numbers**: 0-9
- **Operators**: +, -, *, /
- **Parentheses**: (, )
- **Calculate**: Enter or =
- **Clear**: Escape
- **Backspace**: Backspace/Delete

### Mode Toggles
- **Theme Toggle**: Click the moon/sun icon to switch between dark and light modes
- **Angle Mode Toggle**: Click DEG/RAD button to switch between degree and radian modes
- Both preferences are automatically saved to localStorage

## Mathematical Expression Examples

### Basic Calculations
```
2 + 3 × 4 = 14
(5 + 3) ÷ 2 = 4
2^3 = 8
```

### Advanced Functions
```
sin(30) = 0.5 (in DEG mode)
cos(60) = 0.5 (in DEG mode)
tan(45) = 1 (in DEG mode)
sin(π/2) = 1 (in RAD mode)
cos(π) = -1 (in RAD mode)
log(100) = 2
√16 = 4
5! = 120
```

### Complex Expressions
```
sin(π/4) + cos(π/4) = √2
ln(e^2) = 2
|−5| = 5
```

### Calculus Examples
```
Derivative: d/dx(x^2) = 2x
Integral: ∫ sin(x) dx = -cos(x) + C
Definite Integral: ∫[0,π] sin(x) dx = 2
Limit: lim(x→0) sin(x)/x = 1
Summation: Σ(n=1 to 10) n = 55
```

### Graphing Examples
```
Linear: f(x) = 2x + 1
Quadratic: f(x) = x^2 - 4x + 3
Trigonometric: f(x) = sin(x) + cos(2x)
Exponential: f(x) = e^x
Logarithmic: f(x) = ln(x)
```

## Development

### Local Development
1. Clone or download the project files
2. Start a local server:
   ```bash
   python -m http.server 8000
   ```
3. Open http://localhost:8000 in your browser

### Customization
- **Colors**: Modify CSS custom properties in `:root` and `[data-theme="dark"]`
- **Functions**: Add new mathematical functions in the `evaluateExpression` method
- **Layout**: Adjust button layout in the HTML keyboard structure

### Adding New Functions
1. Add button to HTML keyboard
2. Update event listeners in JavaScript
3. Implement function logic in `evaluateExpression`
4. Add LaTeX conversion in `convertToLatex`

## Browser Compatibility

### Tested Browsers
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Required Features
- ES6 Classes and Arrow Functions
- CSS Grid and Flexbox
- CSS Custom Properties
- localStorage API
- MathJax 3.x support

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

---

**Note**: This calculator uses MathJax for LaTeX rendering, which requires an internet connection for the CDN. For offline use, download MathJax locally and update the script src in index.html.
