function HeavyChart() {
  const data = Array.from({ length: 10000 }, (_, index) => ({
    id: index,
    value: index * 10,
  }));

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "20px",
        border: "2px solid black",
      }}
    >
      <h2>Heavy Analytics Chart</h2>

      <p>Large chart component loaded successfully.</p>

      <p>Total Records: {data.length}</p>
    </div>
  );
}

export default HeavyChart;
