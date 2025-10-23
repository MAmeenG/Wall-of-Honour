import React, { useState } from 'react';

function App() {
  const [items, setItems] = useState([]); // State to hold the array of objects
  const [newItemName, setNewItemName] = useState(''); // State for new item input

  // Function to add a new object to the array
  const addItem = () => {
    if (newItemName.trim() !== '') {
      const newObject = { id: Date.now(), name: newItemName }; // Create a new object
      setItems(prevItems => [...prevItems, newObject]); // Add to the array immutably
      setNewItemName(''); // Clear the input field
    }
  };

  return (
    <div>
      <h1>Wall of Honour</h1>
      <div>
        <input 
          type="text"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          placeholder="Add Your github username"
        />
        <button onClick={addItem}>Add Item</button>
      </div>
        <div>
        {/* Render each object in the array */}
        {items.map((item) => (
          <h2 key={item.id}>{item.name}</h2>
        ))}
        </div>
    </div>
  );
}

export default App;