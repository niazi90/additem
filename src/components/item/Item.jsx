import React, { useState } from 'react'

function Item({ title }) {
  const [val, setVal] = useState(title);
  const handleChange = () => {
    setVal("chahged value");
  }

  return (
    <div>
      {val}
      <button onClick={handleChange}>Click me</button>
    </div>
  )
}

export default Item;
