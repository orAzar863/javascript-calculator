import './App.css';
import { useState } from 'react';

const numberIds = [
  { id: 'zero', value: '0' },
  { id: 'one', value: '1' },
  { id: 'two', value: '2' },
  { id: 'three', value: '3' },
  { id: 'four', value: '4' },
  { id: 'five', value: '5' },
  { id: 'six', value: '6' },
  { id: 'seven', value: '7' },
  { id: 'eight', value: '8' },
  { id: 'nine', value: '9' },
];

function App() {
  const [formula, setFormula] = useState('');
  const [display, setDisplay] = useState('0');
  const [evaluated, setEvaluated] = useState(false);
  const endsWithOp = /[+\-*/]$/;

  const handleNumber = num => {
    if (evaluated) return setFormula(num), setDisplay(num), setEvaluated(false);
    const lastNum = formula.split(/[+\-*/]/).pop();
    if ((lastNum === '0' && num === '0') || (lastNum === '' && num === '0' && formula === '')) return;//prevents multiple leading zeros
    if (lastNum === '0' && num !== '0') return setFormula(formula.slice(0, -1) + num), setDisplay(num);
    if (endsWithOp.test(formula) || formula === '') return setDisplay(num), setFormula(formula + num);
    setDisplay(display === '0' ? num : display + num), setFormula(formula + num);
  };

  const handleOperator = op => {
    if (evaluated) return setFormula(display + op), setEvaluated(false), setDisplay(op);
    if (/[+\-*/]{1,}$/.test(formula)) {
      if (op === '-' && !formula.match(/[+\-*/]-$/)) return setFormula(formula + op), setDisplay(op);//allows for negative numbers
      if (op !== '-') return setFormula(formula.replace(/[+\-*/]+$/, op)), setDisplay(op);//handles multiple operators like 5++ or 5+- to just be the last one
      return;
    }
    setFormula(formula + op), setDisplay(op);
  };

  const handleDecimal = () => {
    if (evaluated) return setFormula('0.'), setDisplay('0.'), setEvaluated(false);
    const lastNum = formula.split(/[+\-*/]/).pop();
    if (lastNum.includes('.')) return;//prevents multiple decimals in one number
    if (endsWithOp.test(formula) || formula === '') return setFormula(formula + '0.'), setDisplay('0.');
    setFormula(formula + '.'), setDisplay(display.includes('.') ? display : display + '.');//handles decimal in the middle of a number
  };

  const handleClear = () => {
    setFormula('');
    setDisplay('0');
    setEvaluated(false);
  };

  const handleEquals = () => {
    let exp = formula.replace(/([+*/]-?)$/, '');
    try {
      let result = Function('return ' + exp)();
      result = Math.round((result + Number.EPSILON) * 10000) / 10000;
      setDisplay(result.toString()), setFormula(exp + '=' + result), setEvaluated(true);
    } catch {
      setDisplay('Error'), setFormula(''), setEvaluated(true);
    }
  };

  return (
    <div className="calculator">
      <div id="display" className="display">{display}</div>
      <div className="buttons">
        <button id="clear" onClick={handleClear}>AC</button>
        <button id="divide" onClick={() => handleOperator('/')}>/</button>
        <button id="multiply" onClick={() => handleOperator('*')}>*</button>
        <button id="subtract" onClick={() => handleOperator('-')}>-</button>
        <button id="add" onClick={() => handleOperator('+')}>+</button>
        <button id="equals" onClick={handleEquals}>=</button>
        <button id="decimal" onClick={handleDecimal}>.</button>
        {numberIds.map(n => (
          <button key={n.id} id={n.id} onClick={() => handleNumber(n.value)}>{n.value}</button>
        ))}
      </div>
    </div>
  );
}

export default App;
