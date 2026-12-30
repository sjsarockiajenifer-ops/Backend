
import React, { useState } from 'react'
import Number from './components/Number';
const App = () => {

  const [fruits, setFruits] = useState([
    "Apple", "Mango", "Banana"
  ]);

  const [fruit, setFruit] = useState("");

  const addfrute = () => {
    setFruits([...fruits, fruit]);
    setFruit("");
  };

  const handelclick = (index) => {
    const newFruit = prompt("Enter new fruit");

    setFruits(fruits.map((item, i) =>
      i === index ? newFruit : item
    ));
  };

  const handlechange = (index) => {
    setFruits(fruits.filter((item, i) => i !== index));
  };

  return (
    <div>
      <h2>Fruit Management</h2>

      <input
        value={fruit}
        onChange={(e) => setFruit(e.target.value)}
      />

      <button onClick={addfrute}>Add</button>

      {fruits.map((item, index) => (
        <p key={index}>
          {item}
          <button onClick={() => handelclick(index)}>Update</button>
          <button onClick={() => handlechange(index)}>Delete</button>
        </p>
      ))}

      <Number/>
      <Shoping/>
    </div>
  )
}

export default App
