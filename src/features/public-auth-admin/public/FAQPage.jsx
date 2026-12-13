const FAQ = [
  [
    'What is SignBridge?',
    'A learning platform for Braille and Sign Language with practice, tests and real-life communication tools.',
  ],
  ['Is it free?', 'Yes. It runs fully in your browser.'],
  ['Does it contact emergency services?', 'No. Emergency cards are a communication aid only.'],
  ['Where is my progress saved?', 'In your browser’s localStorage.'],
  [
    'Are the sign pictures official?',
    'They are placeholder illustrations. Replace them with real sign images later.',
  ],
  [
    'How are revision topics chosen?',
    'Simple rules on your test answers: under 50% needs revision.',
  ],
];

const FAQPage = () => (
  <section className="sec narrow faq">
    <h1>FAQ</h1>
    {FAQ.map(([q, a]) => (
      <details key={q}>
        <summary>{q}</summary>
        <p>{a}</p>
      </details>
    ))}
  </section>
);

export default FAQPage;
