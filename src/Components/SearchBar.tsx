import { Search, X } from "lucide-react";
interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  onSearch: () => void;
  onClear: () => void;
}

function SearchBar({
  searchTerm,
  setSearchTerm,
  onSearch,
  onClear,
}: SearchBarProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 bg-white rounded-xl shadow-md p-2 max-w-2xl w-full"
    >
      <Search className="text-gray-400 ml-3" size={22} />

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search recipes..."
        className="flex-1 outline-none px-2 py-3 text-gray-700"
      />

      {searchTerm && (
        <button
          type="button"
          onClick={onClear}
          className="text-gray-400 hover:text-gray-700"
          aria-label="Clear search"
        >
          <X size={20} />
        </button>
      )}

      <button
        type="submit"
        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
