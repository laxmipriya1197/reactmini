import React, { useState, useEffect } from "react";
import "./App.css";
import { apiRequest } from "./apiRequest";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

 
  useEffect(() => {
    const savedQuote = localStorage.getItem("quote");
    const savedAuthor = localStorage.getItem("author");

    if (savedQuote && savedAuthor) {
      setQuote(savedQuote);
      setAuthor(savedAuthor);
    } else {
      fetchQuote();
    }
  }, []);

  const fetchQuote = async () => {
    const { newQuote, newAuthor } = await apiRequest();

    setQuote(newQuote);
    setAuthor(newAuthor);

    localStorage.setItem("quote", newQuote);
    localStorage.setItem("author", newAuthor);
  };

  return (
    <div className="App">
      <h1>🌟 Daily Motivation</h1>
      <div className="quote-box">
        <p className="quote">“{quote}”</p>
        <p className="author">— {author}</p>
      </div>
      <button onClick={fetchQuote}>New Quote</button>
    </div>
  );
}

export default App;
