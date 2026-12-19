import { useState } from "react";

function Counter() {
  // Step 1: Create state
  const [count, setCount] = useState(0);

  return (
    <div>
      {/* Step 1: Display count */}
      <p>Count: {count}</p>

      {/* Step 2: Increase */}
      <button onClick={() => setCount(count + 1)}>
        +
      </button>

      {/* Step 3 and 4: Decrease but never below 0 */}
      <button onClick={() => setCount(Math.max(0, count - 1))}>
        -
      </button>

      {/* Step 5: Reset */}
      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export { Counter };

