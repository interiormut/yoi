import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState(0);

  return <div>
    <p>숫자: {count}</p>
    <button onClick={() => setCount(v => v+1)}>+1</button>
    <button onClick={() => setCount(v => v-1)}>-1</button>
    <button onClick={() => setCount(v => v*2)}>x2</button>
    <button onClick={() => setCount(0)}>x2</button>
    <input type="number" onInput={e => setInput(parseInt(e.currentTarget.value))}></input>
    <button onClick={() => setCount(v => v + input)}>+{input}</button>
  </div>;
}