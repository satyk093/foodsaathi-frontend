import React from "react";

function Register() {
  return (
    <div style={styles.container}>
      <h2>Register</h2>

      <input placeholder="Name" style={styles.input} />
      <input placeholder="Email" style={styles.input} />
      <input placeholder="Password" type="password" style={styles.input} />

      <button style={styles.button}>Register</button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px"
  },
  input: {
    display: "block",
    margin: "10px auto",
    padding: "10px",
    width: "250px"
  },
  button: {
    padding: "10px 20px"
  }
};

export default Register;