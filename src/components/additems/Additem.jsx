import React from 'react'

const Additem = ({ onAdd }) => {
  let itemName = "";
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(itemName);
    onAdd(itemName);

  }
  const handleinput = (e) => {
    console.log(e.target.value);
    itemName = e.target.value;

  }
  return (
    <div>
      <form onSubmit={submitHandler}>
        <div>
          <label htmlFor="additem">itemName</label>
          <input id="additem" onChange={handleinput} type="text" />
          <button type='submit'>Submit</button>
        </div>

      </form>
    </div>
  )
}

export default Additem;
