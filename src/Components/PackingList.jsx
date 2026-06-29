import { useState } from "react";
import Item from "./Item";
import Swal from "./../../node_modules/sweetalert2/src/sweetalert2";

const PackingList = ({ item, onDeleteItem, onToggleItem, setItem }) => {
  const [sortBy, setSortBy] = useState("input");

  // const initialItems = [
  //   { id: 1, description: "Passports", quantity: 2, packed: false },
  //   { id: 2, description: "Socks", quantity: 12, packed: false },
  //   { id: 3, description: "Charger", quantity: 8, packed: false },
  // ];

  // create new item to attach with the criteria we are not gonna manipulate the original array ==> using derived state we will not crate state here
  // notice that we will render the sorted array not the original one
  let sortedItems;

  if (sortBy === "input") sortedItems = item;

  //  remember slice method can take a copy why we do this ?
  //  because sort method is a mutated method so the original array can be changed
  // if u want to sort alphapitacilly we need to use localeComapre method
  if (sortBy === "description")
    sortedItems = item
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  // notice that a nad b is an  2 object in the parameter of an array
  // there are boolean so we need to convert them to a number
  if (sortBy === "packed")
    sortedItems = item
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));

  // delete list
  const handleClearList = () => {
    // using sweet alert to avoid the window.confirm best for performance
    if (item.length !== 0) {
      Swal.fire({
        title: "Are you sure?",
        theme: "dark",
        text: "You won't be able to revert this List Again!",
        icon: "warning",
        width: "50%",
        customClass: {
          title: "swal-custom-title",
          htmlContainer: "swal-custom-text",
          confirmButton: "swal-custom-button",
          cancelButton: "swal-custom-button",
          popup: "swal-custom-popup",
        },
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            title: "Deleted!",
            theme: "dark",
            width: "50%",
            text: "Your List Has Been Deleted.",
            icon: "success",
            customClass: {
              title: "swal-custom-title",
              htmlContainer: "swal-custom-text",
              confirmButton: "swal-custom-button",
              popup: "swal-custom-popup",
            },
          });
          setItem([]);
        }
      });
    }
  };
  return (
    <div className="list">
      <ul>
        {sortedItems.map((item) => (
          <Item
            item={item}
            onDeleteItem={onDeleteItem}
            onToggleItem={onToggleItem}
            key={item.id}
          />
        ))}
      </ul>
      <div className="actions">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort By Input Order</option>
          <option value="description">Sort By Description</option>
          <option value="packed">Sort By Packed Status</option>
        </select>
        <button onClick={handleClearList}>Clear List</button>
      </div>
    </div>
  );
};
export default PackingList;
