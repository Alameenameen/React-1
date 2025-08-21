import React, { useState, useEffect } from 'react';

function Change() {
  const [name, setName] = useState('');

  useEffect(() => {
    console.log('Name changed:', name);
  }, [name]); // 👈 effect runs every time 'name' changes

  return (
    <div>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type your name"
      />
      <p>Hello, {name || 'stranger'}!</p>
    </div>
  );
}

export default Change;