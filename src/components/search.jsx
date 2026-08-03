export default function Search({ searchTerm, onSearchChange }) {
  return (
    <div className="mb-6 text-left">
      <label htmlFor="search" className="mb-2 block font-medium text-slate-700">
        Search Projects
      </label>
      <input
        type="search"
        id="search"
        name="search"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by title or description"
        className="w-full rounded-md border border-slate-300 bg-white p-2 outline-none focus:border-indigo-500"
      />
    </div>
  )
}
