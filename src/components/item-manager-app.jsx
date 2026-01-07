import "./item-manager-app.css"

import { useState, useRef } from "react";

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager () {

  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  const itemName = useRef(null);

  // Additional states for the input form
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState(""); // empty means no selection
  const [newPrice, setNewPrice] = useState("");

  const handleAddItem = () => {
    setErrorMsg("");

    // Validation
    if (!newName.trim()) {
      setErrorMsg("Item name must not be empty");
      return;
    }

    const lowerName = newName.toLowerCase();
    if (items.some(item => item.name.toLowerCase() === lowerName)) {
      setErrorMsg("Item must not be duplicated");
      return;
    }

    if (!newCategory) {
      setErrorMsg("Please select a category");
      return;
    }

    const priceNum = parseFloat(newPrice);
    if (isNaN(priceNum) || priceNum < 0) {
      setErrorMsg("Price must not be less than 0");
      return;
    }

    // Add the item
    const newId = items.length === 0 ? 1 : Math.max(...items.map(i => i.id)) + 1;
    const newItem = {
      id: newId,
      name: newName.trim(),
      category: newCategory,
      price: priceNum
    };

    setItems([...items, newItem]);

    // Clear form
    setNewName("");
    setNewCategory("");
    setNewPrice("");
    itemName.current.focus();
  };

  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Stationary": return stationaryLogo;
      case "Kitchenware": return kitchenwareLogo;
      case "Appliance": return applianceLogo;
      default: return null;
    }
  };

  return (
    <>
      <div id="h1">
        Item Management
      </div>
      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {/* Existing items */}
            {items.map(item => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>
                  <img src={getCategoryIcon(item.category)} alt={item.category} style={{height: '24px'}} />
                </td>
                <td>{item.price.toFixed(2)}</td>
                <td>
                  <img 
                    src={deleteLogo} 
                    alt="Delete" 
                    onClick={() => handleDelete(item.id)}
                    style={{cursor: 'pointer', height: '20px'}}
                  />
                </td>
              </tr>
            ))}

            {/* Input form row - always last */}
            <tr>
              <td></td>
              <td>
                <input 
                  type="text" 
                  ref={itemName}
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder=""
                  style={{width: '100%'}}
                />
              </td>
              <td>
                <select 
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  style={{width: '100%'}}
                >
                  <option value="">Select...</option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>
              <td>
                <input 
                  type="number" 
                  min="0" 
                  step="0.01"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  style={{width: '100%'}}
                />
              </td>
              <td>
                <button onClick={handleAddItem}>
                  Add Item
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div id="error-message" style={{color: 'red', marginTop: '10px'}}>
        {errorMsg}
      </div>
    </>
  );
}

export default ItemManager