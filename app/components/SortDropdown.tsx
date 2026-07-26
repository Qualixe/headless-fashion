import {useSearchParams} from 'react-router';

export function SortDropdown() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentSort = searchParams.get('sort') || 'BEST_SELLING';

  return (
    <select
      value={currentSort} 
      onChange={(e) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('sort', e.target.value);
        setSearchParams(newParams);
      }}
      className="border border-gray-300 px-3 py-2 text-sm"
    >
      <option value="BEST_SELLING">Best Selling</option>
      <option value="PRICE">Price: Low to High</option>
      <option value="CREATED">Newest</option>
      <option value="TITLE">Alphabetical</option>
    </select>
  );
}