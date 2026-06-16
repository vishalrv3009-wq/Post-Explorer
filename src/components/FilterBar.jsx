function FilterBar({
    tags,
    selectedTag,
    setSelectedTag,
    sort,
    setSort,
  }) {
    return (
      <div className="filters">
        <select
          value={selectedTag}
          onChange={(e) => setSelectedTag(e.target.value)}
        >
          <option value="">All Tags</option>
  
          {tags.map((tag) => (
            <option key={tag}>
              {tag}
            </option>
          ))}
        </select>
  
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort</option>
          <option value="views">Most Viewed</option>
          <option value="likes">Most Liked</option>
        </select>
      </div>
    );
  }
  
  export default FilterBar;