import { SetStateAction, useState } from "react";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Select from "../form/Select";
import TextArea from "../form/input/TextArea"; // Optional for description
import Button from "../ui/button/Button";

export default function ItemRegistrationForm() {
  const [itemName, setItemName] = useState("");
  const [itemCode, setItemCode] = useState("");
  const [uom, setUom] = useState("pcs");
  const [itemGroup, setItemGroup] = useState("");
  const [defaultWarehouse, setDefaultWarehouse] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const itemData = {
      itemName,
      itemCode,
      uom,
      itemGroup,
      defaultWarehouse,
      description,
      price,
    };

    console.log("Submitting Item:", itemData);

    try {
      const response = await fetch("https://localhost:7101/api/item/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemData),
      });

      if (!response.ok) {
        throw new Error("Failed to register item");
      }

      alert("Item registered successfully");
      // reset form
      setItemName("");
      setItemCode("");
      setUom("pcs");
      setItemGroup("");
      setDefaultWarehouse("");
      setDescription("");
      setPrice("");
    } catch (err) {
      console.error(err);
      alert("Error registering item");
    }
  };

  return (
    <div className="flex flex-col flex-1 w-full  p-8 mx-auto bg-white rounded-lg shadow-md dark:bg-gray-900">
      <h2 className="mb-6 text-xl font-semibold text-gray-800 dark:text-white">Item Registration</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <Label>Item Name<span className="text-error-500">*</span></Label>
            <Input value={itemName} onChange={(e) => setItemName(e.target.value)}  />
          </div>
          <div>
            <Label>Item Code</Label>
            <Input value={itemCode} onChange={(e) => setItemCode(e.target.value)} />
          </div>
          <div>
            <Label>Unit of Measure (UOM)</Label>
           
          </div>
          <div>
            <Label>Item Group</Label>
            <Input value={itemGroup} onChange={(e) => setItemGroup(e.target.value)} />
          </div>
          <div>
            <Label>Default Warehouse</Label>
            <Input value={defaultWarehouse} onChange={(e) => setDefaultWarehouse(e.target.value)} />
          </div>
          <div>
            <Label>Price</Label>
            <Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
        </div>
        <div>
          <Label>Description</Label>
          <TextArea value={description}  rows={4} />
        </div>
        <div>
          <Button  className="w-full sm:w-auto">Register Item</Button>
        </div>
      </form>
    </div>
  );
}
