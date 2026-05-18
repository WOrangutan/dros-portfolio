const SECTIONS = [
  {
    label: "The Curiosity that Moved Me",
    paragraphs: [
      "I grew up in Saigon, a city of a thousand colors. In a landscape that felt constant and chaotic all at once, I learned to look for the logic hidden beneath the noise. My move to the U.S. acted as an extension of that curiosity: a search for a formal language to describe the systems I had spent my life observing.",
      "I arrived as a curious soul, looking for a way to translate the vibrant land I had seen only in Hollywood movies and photographs into a tangible reality built on code and data.",
    ],
  },
  {
    label: "The Stars and the System",
    quote: "I once had a dream of becoming a successful computer scientist. I carried that vision with a singular focus, but a series of events saw those dreams dashed and divided like a million stars in the night sky.",
    paragraphs: [
      "I found my home at the intersection of data and human stakes. During my studies, I focused on AI, working on projects that used image recognition for neurological scans and predictive models for cardiovascular health. I wanted to find clarity within messy datasets to bridge the gap between raw numbers and the insights needed to understand a person's wellbeing.",
      "In the wake of that fragmentation, I found myself navigating environments that felt illogical and disconnected from the analytical problems I thrive on. Yet, that period provided its own education. It reinforced my belief that the most valuable thing I can do is create order where there is none.",
    ],
  },
  {
    label: "The Systems Thinker",
    paragraphs: [
      "I've realized that being a computer scientist is less about the code I write and more about how I observe systems. Whether I'm looking at a medical record, a financial spreadsheet, or a disorganized workflow, my mind immediately begins to map out a more logical path forward.",
      "I don't see the detour in my journey as a loss of time; I see it as a period where I studied how systems break from the inside. Navigating the \"illogic\" of the everyday world taught me exactly where the gap lies between a technical solution and a real-world problem.",
    ],
    closing:
      "My journey is an ongoing experiment in translating that dream — not as a single point of light, but as a constellation of practical, data-driven solutions. My approach is simple: Stay curious, stay organized, and never stop asking why.",
  },
];

export default function Story() {
  return (
    <section id="story" className="story">
      <div className="story-inner">
        <div className="story-rule" />
        <div className="story-content">
          <div>
            <p className="story-eyebrow">The Story</p>
          </div>
          {SECTIONS.map(({ label, quote, paragraphs, closing }) => (
            <div key={label}>
              <h2 className="story-section-heading">{label}</h2>
              {paragraphs[0] && <p className="story-body">{paragraphs[0]}</p>}
              {quote && <blockquote className="story-blockquote">"{quote}"</blockquote>}
              {paragraphs.slice(1).map((p, i) => (
                <p key={i} className="story-body">{p}</p>
              ))}
              {closing && (
                <p className="story-closing">"{closing}"</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}