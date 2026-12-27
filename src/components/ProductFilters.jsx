export default function ProductFilters({
    search,
    setSearch,
    category,
    setCategory,
    categories
}) {
    return (
        <section className="filters">
            <input
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="all">All categories</option>

                {categories.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>
        </section>
    );
}