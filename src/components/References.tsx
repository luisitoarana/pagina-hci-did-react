const refs = [
  { r: 'i.', body: <>Sweller, J. (1988). <strong>Cognitive load during problem solving: Effects on learning</strong>. Cognitive Science, 12(2), 257–285.</> },
  { r: 'ii.', body: <>Sweller, J., van Merriënboer, J. J. G., &amp; Paas, F. (2019). <strong>Cognitive Architecture and Instructional Design: 20 Years Later</strong>. Educational Psychology Review, 31(2), 261–292.</> },
  { r: 'iii.', body: <>ISO/IEC 9241-210:2019. <strong>Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems</strong>.</> },
  { r: 'iv.', body: <>W3C. (2018). <strong>Web Content Accessibility Guidelines (WCAG) 2.1</strong>. W3C Recommendation.</> },
  { r: 'v.', body: <>Buterin, V., Weiss, Y., Tirosh, D., et al. (2021). <strong>ERC-4337: Account Abstraction Using Alt Mempool</strong>. Ethereum Improvement Proposal.</> },
  { r: 'vi.', body: <>W3C. (2024). <strong>Verifiable Credentials Data Model 2.0</strong>. W3C Recommendation.</> },
  { r: 'vii.', body: <>Spencer, D. (2009). <strong>Card Sorting: Designing Usable Categories</strong>. Rosenfeld Media.</> },
  { r: 'viii.', body: <>Krombholz, K., Judmayer, A., Gusenbauer, M., &amp; Weippl, E. (2016). <strong>The Other Side of the Coin: User Experiences with Bitcoin Security and Privacy</strong>.</> },
  { r: 'ix.', body: <>Doherty, W. J., &amp; Thadhani, A. J. (1982). <strong>The Economic Value of Rapid Response Time</strong>. IBM Report.</> },
  { r: 'x.', body: <>Harrison, C., Amento, B., Kuznetsov, S., &amp; Bell, R. (2007). <strong>Rethinking the Progress Bar</strong>. UIST '07.</> },
  { r: 'xi.', body: <>Nielsen, J. (1993). <strong>Usability Engineering</strong>. Academic Press.</> },
  { r: 'xii.', body: <>Miller, G. A. (1956). <strong>The magical number seven, plus or minus two</strong>. Psychological Review, 63(2), 81–97.</> },
];

export function References() {
  return (
    <section id="refs">
      <div className="wrap">
        <div className="num-eyebrow sans">
          <span className="n">06</span> · Referencias
        </div>
        <h2>Fuentes primarias del sustento científico.</h2>
        <ol className="refs sans">
          {refs.map((ref) => (
            <li key={ref.r}>
              <span className="r-n">{ref.r}</span>
              <span>{ref.body}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
