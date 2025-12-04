import React from "react";

const Contact = () => {
  return (
    <div style={styles.container}>
      <h1>Contact Us</h1>
      <p>Phone: +977-9801234567</p>
      <p>Email: milan@example.com</p>
      <p>Address: Kathmandu, Nepal</p>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    padding: "20px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    lineHeight: "1.6",
  },
};

export default Contact;
