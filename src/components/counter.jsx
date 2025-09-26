import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div class='container'>
      <h1>Counter</h1>
      <div>
        <span>{count}</span>
      </div>
      <div>
        <button class='button increment' onClick={() => setCount(count + 1)}>Increment</button>
        <button class='button decrement' onClick={() => setCount(count - 1)}>Decrement</button>
        <button class='reset' onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;
