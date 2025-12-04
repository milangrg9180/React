import React from "react";

const About = () => {
  return (
    <div>
      <div style={styles.container}>
        <h1>About Us</h1>
        <p>
          Welcome to our blog! This website is created to share insights,
          tutorials, and updates about various topics. Our mission is to provide
          helpful content and inspire learning.
        </p>
        <p>
          Created by <strong>Milan Gurung</strong>.
        </p>
      </div>
    </div>
  );
};
const styles = {
  container: {
    maxWidth: "800px",
    margin: "50px auto",
    padding: "20px",
    textAlign: "center",
    lineHeight: "1.6",
    fontFamily: "Arial, sans-serif",
  },
};
export default About;
