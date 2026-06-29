import { useState } from "react";
import Form from "./Components/Form";
import Logo from "./Components/Logo";
import PackingList from "./Components/PackingList";
import Stats from "./Components/Stats";

const App = () => {
  const [item, setItem] = useState([]);
  // drive state

  const handleAddItems = (item) => {
    //  add new arr + old array ===> [...items, item]
    // it is not allowed to  mutating the state in react
    // react is all about immutability
    setItem((items) => [...items, item]);
  };
  //  id for know which item should delete it
  const handleDeleteItem = (id) => {
    // console.log(id);
    // delete the item from UI by updating state
    setItem((items) => items.filter((item) => item.id !== id));
  };
  // toggling the packed property we do not need update all object just packed property
  const handleToggleItem = (id) => {
    setItem((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item,
      ),
    );
  };
  return (
    <div className="app">
      <Logo />
      <Form item={item} onAddItems={handleAddItems} />
      <PackingList
        item={item}
        onToggleItem={handleToggleItem}
        onDeleteItem={handleDeleteItem}
        setItem={setItem}
      />
      <Stats item={item} />
    </div>
  );
};
export default App;
