const ResultCard = ({ result }) => {
  return (
    <div
      style={{
        marginTop: "30px",
        background: "#ffffff",
        borderRadius: "12px",
        padding: "25px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        borderLeft: "6px solid #2563eb",
        whiteSpace: "pre-wrap",
        lineHeight: "1.8",
      }}
    >
      <h2
        style={{
          color: "#2563eb",
          marginBottom: "20px",
        }}
      >
        🤖 AI Analysis Report
      </h2>

      <div
        style={{
          color: "#444",
          fontSize: "16px",
        }}
      >
        {result}
      </div>
    </div>
  );
};

export default ResultCard;
