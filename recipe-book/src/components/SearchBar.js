function SearchBar({ filter, setFilter }) {
  return (
    <section className="search-bar">
      <input
        type="text"
        placeholder="Search recipes..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
    </section>
  );
}

export default SearchBar;
