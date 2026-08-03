import { useState } from "react";

export default function Form({ onAddProject }) {
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.description) {
      onAddProject(formData);
      setFormData({
        title: '',
        description: ''
      });
    }
  };

  return (
    <div className="m-2 rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:m-4 sm:p-8">
      <form onSubmit={handleSubmit} className="form">
        <div className="mb-4 text-left">
          <label htmlFor="title" className="mb-1 block font-medium text-slate-700">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            className="w-full rounded-md border border-slate-300 bg-white p-2 outline-none focus:border-indigo-500"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-4 text-left">
          <label htmlFor="description" className="mb-1 block font-medium text-slate-700">Description:</label>
          <textarea
            id="description"
            name="description"
            className="w-full rounded-md border border-slate-300 bg-white p-2 outline-none focus:border-indigo-500"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700">
          Add Project
        </button>
      </form>
    </div>
  )
}