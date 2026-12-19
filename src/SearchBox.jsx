
import { useState } from "react";

function SearchBox({ names }) {
  // Step 1: the text state
  const [text, setText] = useState("");

  const filteredNames = names.filter(name =>
    name.toLowerCase().includes(text.toLowerCase())
  );

  return (
    <div>
      {/* Step 1: the input */}
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Step 5: the Clear button */}
      <button onClick={() => setText("")}>Clear</button>

      {/* Step 2, 3 and 4: the list (or No results) */}
      {filteredNames.length === 0 ? (
        <p>No results</p>
      ) : (
        <ul>
          {filteredNames.map((name, index) => (
            <li key={index}>{name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export { SearchBox };


