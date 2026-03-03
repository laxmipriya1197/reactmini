export const apiRequest = async () => {
  try {
    const response = await fetch("http://localhost:3001/quotes");

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

    if (!data || data.length === 0) {
      throw new Error("No quotes found in API");
    }

    const random = Math.floor(Math.random() * data.length);
    const newQuote = data[random].text;
    const newAuthor = data[random].author || "Unknown";

    return { newQuote, newAuthor };
  } catch (error) {
    console.error("Error fetching quote:", error);
    return { newQuote: "Failed to load quote", newAuthor: "System" };
  }
};
