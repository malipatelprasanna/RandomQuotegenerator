const quotes = [
  {
    quote: "Success is not final, failure is not fatal.",
    author: "Winston Churchill"
  },

  {
    quote: "Dream big and dare to fail.",
    author: "Norman Vaughan"
  },

  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },

  {
    quote: "Push yourself, because no one else will do it for you.",
    author: "Unknown"
  },

  {
    quote: "Do something today that your future self will thank you for.",
    author: "Sean Patrick Flanery"
  },

  {
    quote: "Stay hungry, stay foolish.",
    author: "Steve Jobs"
  }
];

const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuoteBtn");

function generateQuote() {

  const random = Math.floor(Math.random() * quotes.length);

  quoteText.innerText = `"${quotes[random].quote}"`;

  authorText.innerText = `— ${quotes[random].author}`;
}

newQuoteBtn.addEventListener("click", generateQuote);

window.onload = generateQuote;