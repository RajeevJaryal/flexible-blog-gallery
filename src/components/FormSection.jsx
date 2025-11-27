import { useState } from "react";
const FormSection = ({ fullData, setFullData }) => {
  const [title, setTitle] = useState("");
  const [imgUrl, setUrl] = useState("");
  const [descrption, setDescrption] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const formSubmitHandler = (event) => {
    event.preventDefault();
    if (isEditing) {
      setFullData((prev) =>
        prev.map((blog) =>
          blog.id === editId ? { ...blog, imgUrl, title, descrption } : blog
        )
      );
      setIsEditing(false);
      setEditId(null);
      setTitle("");
      setDescrption("");
      setUrl("");
    } else {
      const blogData = {
        id: Math.random().toString(),
        imgUrl,
        title,
        descrption,
      };
      setFullData((prevData) => [blogData, ...prevData]);

      setTitle("");
      setDescrption("");
      setUrl("");
    }
  };

  const imageChangeHandler = (event) => {
    setUrl(event.target.value);
  };
  const titleChangeHandler = (event) => {
    setTitle(event.target.value);
  };
  const descriptionChangeHandler = (event) => {
    setDescrption(event.target.value);
  };
  const editButtonHandler = (blog) => {
    setDescrption(blog.descrption);
    setUrl(blog.imgUrl);
    setTitle(blog.title);
    setEditId(blog.id);
    setIsEditing(true);
  };
  const deleteButtonHandler = (id) => {
    setFullData((prev) => prev.filter((data) => data.id !== id));
  };
  return (
    <section className="container mt4">
      <div className="card p-4 shadow-sm mb-4">
        <h3 className="mb-3">{isEditing ? "Edit Blog" : "Create Blog"}</h3>
        <form onSubmit={formSubmitHandler}>
          <div className="mb-4">
            <label className="form-label" htmlFor="imageUrl">Image Url: </label>
            <input
              type="url"
              placeholder="image Url"
              id="imageUrl"
              className="form-control"
              value={imgUrl}
              onChange={imageChangeHandler}
            />
          </div>

          <div className="mb-4">
            <label className="form-label" htmlFor="title">Title: </label>
            <input
              type="text"
              placeholder="Title"
              id="title"
              className="form-control"
              value={title}
              onChange={titleChangeHandler}
            />
          </div>

          <div className="mb-4">
            <label className="form-label" htmlFor="descrption">Blog Descrption</label>
            <textarea
              id="descrption"
              placeholder="Enter description"
              rows="4"
              className="form-control"
              value={descrption}
              onChange={descriptionChangeHandler}
            />
          </div>
          <button className="btn btn-primary w-100" type="submit">{isEditing ? "Edit Blog" : "Post Blog"}</button>
        </form>
      </div>
      <div>
        {fullData.map((blog) => {
          return (
            <div key={blog.id} className="card p-3 mb-3 shadow-sm">
              <img className="img-fluid w-100"src={blog.imgUrl} />
              <h1>{blog.title}</h1>
              <p>{blog.descrption}</p>
              <div className="d-flex gap-2">
              <button className="btn btn-warning" type="button" onClick={() => editButtonHandler(blog)}>
                Edit
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => deleteButtonHandler(blog.id)}
              >
                Delete
              </button>
              </div>
              <hr />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FormSection;
