function Filter({ value, onChange }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label>
        Find contacts by name:{" "}
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder="Search..."
        />
      </label>
    </div>
  );
}

export default Filter;
