import { useEffect, useState } from "react";
import { apiFetch } from "../Api/Sql/Apisqlservice";
import { API } from "../Api/Sql/ApiConstant";
import { Clouddataconvertor } from "../lib/Cloudataconvertor";
import ButtonSecondary from "../Components/UI_Components/ButtonSecondary";
import Button from "../Components/UI_Components/Button";
import usetitle from "../hooks/usetitle";

export default function BookDashboard() {
  usetitle("Book_Store application - Admin page ");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loading2, setLoading2] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    author: "",
    year: "",
    imageURL: "",
    description: "",
    rate: "",
    count: "",
    longdescription: "",
  });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    author: "",
    year: "",
    imageURL: "",
    description: "",
    rate: "",
    count: "",
    longdescription: "",
  });

  const load = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await apiFetch(API.BOOKS, { auth: true });
      setBooks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Failed to load books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onEditChange = (e) =>
    setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const add = async (e) => {
    e.preventDefault();
    try {
      await apiFetch(API.ADD_BOOK, {
        method: "POST",
        body: {
          ...form,
          year: Number(form.year),
          rate: Number(form.rate),
          count: Number(form.count),
        },
        auth: true,
      });
      setForm({
        title: "",
        author: "",
        year: "",
        imageURL: "",
        description: "",
        rate: "",
        count: "",
        longdescription: "",
      });
      load();
    } catch (err) {
      alert(err.message || "Add failed");
    }
  };

  const startEdit = (b) => {
    setEditId(b.id);
    setEditForm({
      title: b.title,
      author: b.author,
      year: b.year,
      imageURL: b.imageURL,
      description: b.description,
      rate: b.rate,
      count: b.count,
      longdescription: b.longdescription,
    });
  };

  const saveEdit = async (id) => {
    try {
      await apiFetch(API.UPDATE_BOOK(id), {
        method: "PUT",
        body: {
          ...editForm,
          year: Number(editForm.year),
          rate: Number(editForm.rate),
          count: Number(editForm.count),
        },
        auth: true,
      });
      setEditId(null);
      load();
    } catch (err) {
      alert(err.message || "Update failed");
    }
  };

  const onupdateimage = async (event, isEdit = false) => {
    setLoading2(true);
    const file = event.target.files[0];

    try {
      const url = await Clouddataconvertor(file);
      if (isEdit) {
        setEditForm((prev) => ({ ...prev, imageURL: url }));
      } else {
        setForm((prev) => ({ ...prev, imageURL: url }));
      }
      console.log("Uploaded:", url);
    } catch (err) {
      console.error("Upload failed", err);
      alert("Image upload failed");
    } finally {
      setLoading2(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this book?")) return;
    try {
      await apiFetch(API.DELETE_BOOK(id), { method: "DELETE", auth: true });
      load();
    } catch (err) {
      alert(err.message || "Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="text-xl font-semibold mb-3">Add a new book</h2>
        <form onSubmit={add} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            className="input"
            placeholder="Title"
            name="title"
            value={form.title}
            onChange={onChange}
            required
          />

          <input
            className="input"
            placeholder="Author"
            name="author"
            value={form.author}
            onChange={onChange}
            required
          />

          <input
            className="input"
            placeholder="Year"
            name="year"
            value={form.year}
            onChange={onChange}
            required
          />

          {loading2 ? (
            <p>uploading.. </p>
          ) : (
            <input
              className="input"
              name="imageurl"
              type="file"
              onChange={(e) => onupdateimage(e, false)}
            />
          )}

          <input
            className="input"
            placeholder="Shortdescription"
            name="description"
            value={form.description}
            onChange={onChange}
            required
          />
          <input
            className="input"
            placeholder="Rate"
            name="rate"
            value={form.rate}
            onChange={onChange}
            required
          />
          <input
            className="input"
            placeholder="Count"
            name="count"
            value={form.count}
            onChange={onChange}
            required
          />
          <input
            className="input"
            placeholder="Long description"
            name="longdescription"
            value={form.longdescription}
            onChange={onChange}
            required
          />
          <Button>
            <button className="btn-primary">Add</button>
          </Button>
        </form>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-3">Books</h2>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="py-2 pr-3">ID</th>
                  <th className="py-2 pr-3">Title</th>
                  <th className="py-2 pr-3">Author</th>
                  <th className="py-2 pr-3">Year</th>
                  <th className="py-2 pr-3">ImageURL</th>
                  <th className="py-2 pr-3">description</th>
                  <th className="py-2 pr-3">Rate</th>
                  <th className="py-2 pr-3">count</th>
                  <th className="py-2 pr-3">Longdescription</th>
                </tr>
              </thead>
              <tbody>
                {books.map((b) => (
                  <tr key={b.id} className="border-b">
                    <td className="py-2 pr-3">{b.id}</td>
                    <td className="py-2 pr-3">
                      {editId === b.id ? (
                        <input
                          className="input"
                          name="title"
                          value={editForm.title}
                          onChange={onEditChange}
                        />
                      ) : (
                        b.title
                      )}
                    </td>
                    <td className="py-2 pr-3">
                      {editId === b.id ? (
                        <input
                          className="input"
                          name="author"
                          value={editForm.author}
                          onChange={onEditChange}
                        />
                      ) : (
                        b.author
                      )}
                    </td>
                    <td className="py-2 pr-3">
                      {editId === b.id ? (
                        <input
                          className="input"
                          name="year"
                          value={editForm.year}
                          onChange={onEditChange}
                        />
                      ) : (
                        b.year
                      )}
                    </td>
                    <td className="py-2 pr-3">
                      <>
                        {editId === b.id ? (
                          <div>
                            {loading2 ? (
                              <p>uploading</p>
                            ) : (
                              <input
                                className="input"
                                name="imageurl"
                                type="file"
                                onChange={(e) => onupdateimage(e, true)}
                              />
                            )}
                          </div>
                        ) : (
                          <p>ImageURL</p>
                        )}
                      </>
                    </td>
                    <td className="py-2 pr-3">
                      {editId === b.id ? (
                        <input
                          className="input"
                          name="description"
                          value={editForm.description}
                          onChange={onEditChange}
                        />
                      ) : (
                        b.description
                      )}
                    </td>
                    <td className="py-2 pr-3">
                      {editId === b.id ? (
                        <input
                          className="input"
                          name="rate"
                          value={editForm.rate}
                          onChange={onEditChange}
                        />
                      ) : (
                        b.rate
                      )}
                    </td>
                    <td className="py-2 pr-3">
                      {editId === b.id ? (
                        <input
                          className="input"
                          name="count"
                          value={editForm.count}
                          onChange={onEditChange}
                        />
                      ) : (
                        b.count
                      )}
                    </td>
                    <td className="py-2 pr-3">
                      {editId === b.id ? (
                        <input
                          className="input"
                          name="longdescription"
                          value={editForm.longdescription}
                          onChange={onEditChange}
                        />
                      ) : (
                        b.longdescription
                      )}
                    </td>
                    <td className="py-2 pr-3 flex gap-2">
                      {editId === b.id ? (
                        <>
                          <Button>
                            <button onClick={() => saveEdit(b.id)}>Save</button>
                          </Button>
                          <ButtonSecondary>
                            <button
                              className="btn-secondary"
                              onClick={() => setEditId(null)}
                            >
                              Cancel
                            </button>
                          </ButtonSecondary>
                        </>
                      ) : (
                        <>
                          <ButtonSecondary>
                            <button
                              className="btn-secondary"
                              onClick={() => startEdit(b)}
                            >
                              Edit
                            </button>
                          </ButtonSecondary>
                          <ButtonSecondary>
                            <button onClick={() => remove(b.id)}>Delete</button>
                          </ButtonSecondary>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
                {books.length === 0 && (
                  <tr>
                    <td className="py-3 text-gray-500" colSpan="5">
                      No books found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
