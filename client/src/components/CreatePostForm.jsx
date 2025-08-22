import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

function CreatePostForm() {
  const [_form, _setForm] = useState({
    content: "",
    id: "",
    likes: "",
    title: "",
  })

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value} = e.target;
    _setForm((prev) => ({
      ...prev, [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefaut();
    try {
      await axios.post("http://localhost:4000/posts", _form);
      navigate("/");
    } catch(error) {
      console.error(`Something went wrong: ${error}`)
    }
  }
  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Post Form</h1>
      <div className="input-container">
        <label>
          Title
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Enter title here"
            value={_form.title}
            onChange={handleChange}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Content
          <textarea
            id="content"
            name="content"
            type="text"
            placeholder="Enter content here"
            value={_form.content}
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreatePostForm;
