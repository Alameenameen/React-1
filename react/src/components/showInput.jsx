import React, { useRef, useState } from 'react';

function ShowInputWithRef() {
  const inputRef = useRef(null); // 👈 useRef to access input directly
  const [text, setText] = useState(''); // for displaying

  const showValue = () => {
    setText(inputRef.current.value); // 👈 access value using ref
  };

  return (
    <div>
      <input type="text" ref={inputRef} placeholder="Type something..." />
      <button onClick={showValue}>Show Text</button>
      <p>You typed: {text}</p>
    </div>
  );
}

export default ShowInputWithRef;
