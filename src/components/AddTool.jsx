
import { useState } from "react";

function AddTool({ onAddTool }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !description.trim() || !image) {
      alert("Please fill all fields and select an image.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      onAddTool({
        name: name.trim(),
        description: description.trim(),
        img: reader.result,
      });

      setName("");
      setDescription("");
      setImage(null);
      e.target.reset();
    };

    reader.readAsDataURL(image);
  };

  return (
    <section className="add-tool-section">
      <h2>Add New Tool</h2>

      <form onSubmit={handleSubmit} className="add-tool-form">
        <input
          type="text"
          placeholder="Tool Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Tool Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label htmlFor="tool-image">Choose Tool Image</label>
        <input
          id="tool-image"
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button type="submit" className="add-tool-btn">
          Add Tool
        </button>
      </form>
    </section>
  );
}

export default AddTool;
