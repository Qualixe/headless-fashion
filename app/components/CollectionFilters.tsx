import {useSearchParams} from 'react-router';

export function CollectionFilters({filters}: {filters: any[]}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const toggleFilter = (key: string, value: string) => {
    const current = searchParams.getAll(key);
    const newParams = new URLSearchParams(searchParams);
    newParams.delete(key);

    if (current.includes(value)) {
      current.filter((v) => v !== value).forEach((v) => newParams.append(key, v));
    } else {
      [...current, value].forEach((v) => newParams.append(key, v));
    }

    setSearchParams(newParams);
  };

  return (
    <div className="flex flex-col gap-8">
      {filters.map((filter) => {
        if (filter.id === 'filter.v.availability') return null;

        if (filter.type === 'PRICE_RANGE') {
          return (
            <div key={filter.id}>
              <h3 className="text-sm font-semibold uppercase mb-3">{filter.label}</h3>
              <div className="flex flex-row gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="w-1/2 border border-gray-300 px-3 py-2 text-sm"
                  onChange={(e) => {
                    const newParams = new URLSearchParams(searchParams);
                    newParams.set('minPrice', e.target.value);
                    setSearchParams(newParams);
                  }}
                />
                <input
                  type="number"
                  placeholder="Max"
                  className="w-1/2 border border-gray-300 px-3 py-2 text-sm"
                  onChange={(e) => {
                    const newParams = new URLSearchParams(searchParams);
                    newParams.set('maxPrice', e.target.value);
                    setSearchParams(newParams);
                  }}
                />
              </div>
            </div>
          );
        }

        const paramKey = filter.label.toLowerCase();
        const values = filter.values;

        return (
          <div key={filter.id} className="relative">
            <h3 className="text-sm font-semibold uppercase mb-3">{filter.label}</h3>
            <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-2">
              {values.map((value: any) => (
                <label key={value.id} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={searchParams.getAll(paramKey).includes(value.label)}
                    onChange={() => toggleFilter(paramKey, value.label)}
                  />
                  {value.label} ({value.count})
                </label>
              ))}
            </div>
            {values.length > 6 && (
              <div className="absolute bottom-0 left-0 right-2 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none" />
            )}
          </div>
        );
      })}
    </div>
  );
}