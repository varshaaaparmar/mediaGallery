import React from "react";

const SearchBar = ({ search, setSearch, onSearch }) => {
  return (
    <form
    onSubmit={onSearch}
      className="w-full max-w-2xl mx-auto flex items-center gap-3 
      bg-white border border-gray-200 rounded-xl shadow-sm 
      px-4 py-2 focus-within:ring-2 focus-within:ring-blue-400"
    >
      <span className="text-gray-400 text-xl">
      </span>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for something..."
        className="flex-1 outline-none bg-transparent 
        text-gray-700 placeholder:text-gray-400 py-2"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 
        text-white px-5 py-2 rounded-lg 
        transition duration-200"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
