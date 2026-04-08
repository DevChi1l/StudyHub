// Fallback quotes in case the external API is unavailable
const fallbackQuotes = [
  { q: 'The secret of getting ahead is getting started.', a: 'Mark Twain' },
  { q: 'It always seems impossible until it\'s done.', a: 'Nelson Mandela' },
  { q: 'Don\'t watch the clock; do what it does. Keep going.', a: 'Sam Levenson' },
  { q: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', a: 'Winston Churchill' },
  { q: 'The only way to do great work is to love what you do.', a: 'Steve Jobs' },
  { q: 'Believe you can and you\'re halfway there.', a: 'Theodore Roosevelt' },
  { q: 'Education is the most powerful weapon which you can use to change the world.', a: 'Nelson Mandela' },
  { q: 'Start where you are. Use what you have. Do what you can.', a: 'Arthur Ashe' },
  { q: 'The future belongs to those who believe in the beauty of their dreams.', a: 'Eleanor Roosevelt' },
  { q: 'You are never too old to set another goal or to dream a new dream.', a: 'C.S. Lewis' },
  { q: 'What we know is a drop, what we don\'t know is an ocean.', a: 'Isaac Newton' },
  { q: 'In the middle of every difficulty lies opportunity.', a: 'Albert Einstein' },
];

// ── GET /api/quotes ──
const getQuote = async (req, res) => {
  try {
    // Try the ZenQuotes API first
    const response = await fetch('https://zenquotes.io/api/random');
    if (response.ok) {
      const data = await response.json();
      return res.json({ quote: data[0].q, author: data[0].a });
    }
    throw new Error('API response not OK');
  } catch (error) {
    // Serve a random fallback quote
    const random = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
    res.json({ quote: random.q, author: random.a });
  }
};

module.exports = { getQuote };
