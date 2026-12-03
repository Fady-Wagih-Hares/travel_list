import { useState } from "react";

const Form = ({ item, onAddItems }) => {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);
  // console.log(description);

  // receives item object

  // console.log(item);
  const handleSubmission = (e) => {
    e.preventDefault();
    if (!description) return;
    console.log(e.target);
    // Create Obj for information
    const newItem = { description, quantity, packed: false, id: Date.now() };
    // console.log(newItem);
    // reset the input
    setDescription(() => "");
    setQuantity(() => "1");
    onAddItems(newItem);
  };

  return (
    <form className="add-form" onSubmit={handleSubmission}>
      <h3>What Do You Need For Your 😍 Trip?</h3>
      <select
        value={quantity}
        onChange={(e) => setQuantity(() => +e.target.value)}>
        {/* create array with 20 element from 1 t 20 */}
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item..."
        value={description}
        onChange={(e) => setDescription(() => e.target.value)}
      />
      <button>Add</button>
    </form>
  );
};
export default Form;
