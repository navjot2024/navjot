import React, { useState } from "react";

function Form() {
  const [data, Setdata] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    Setdata({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.name === "") {
      alert("Fill the name");
    } else if (!data.email.includes("@")) {
      alert("Write @");
    } else {
      alert("Submitted!");
      Setdata({ name: "", email: "" });
    }
  };

  const argrument = (name) => {
    alert(`Hello ${name}`);
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h1 style={styles.heading}>📋 Submit Recipe Form</h1>
        <input
          type="text"
          placeholder="Enter name"
          name="name"
          value={data.name}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Enter email"
          name="email"
          value={data.email}
          onChange={handleChange}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Click Me
        </button>
      </form>
      <button onClick={() => argrument("Navjot")} style={styles.greetBtn}>
        👋 Say Hi!
      </button>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #fceabb, #f8b500)", // sunny recipe theme
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: "20px",
  },
  form: {
    background: "#fffaf0",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0px 6px 15px rgba(0,0,0,0.15)",
    display: "flex",
    flexDirection: "column",
    width: "350px",
  },
  heading: {
    marginBottom: "20px",
    textAlign: "center",
    color: "#d35400", // warm orange
  },
  input: {
    padding: "12px",
    margin: "10px 0",
    border: "2px solid #f39c12",
    borderRadius: "10px",
    outline: "none",
    fontSize: "16px",
  },
  button: {
    padding: "12px",
    background: "#e67e22",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    marginTop: "15px",
    fontWeight: "bold",
    transition: "0.3s",
  },
  greetBtn: {
    marginTop: "20px",
    padding: "12px 20px",
    background: "#27ae60",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },
};

export default Form;
