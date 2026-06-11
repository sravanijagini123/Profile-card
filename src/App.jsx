function App() {
  return (
    <div
      style={{
        width: "350px",
        margin: "50px auto",
        padding: "20px",
        border: "2px solid #ccc",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
      }}
    >
      <img
        src="https://via.placeholder.com/150"
        alt="Avatar"
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%"
        }}
      />

      <h1>Sravani Jagini</h1>

      <h3>Software Development Intern</h3>

      <h4>Skills</h4>

      <ul
        style={{
          listStyle: "none",
          padding: 0
        }}
      >
        <li>React JS</li>
        <li>Java</li>
        <li>HTML</li>
        <li>CSS</li>
      </ul>
    </div>
  );
}

export default App;