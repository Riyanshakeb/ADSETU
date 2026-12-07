import Generator from '../components/Generator';
import { Head, Markets, Workspace, Video, Demo } from '../components/Sections';
import TradeHub from '../components/TradeHub';
import Art, { Post } from '../components/Art';

const Logo = () => <a href="#" className="logo"><i>∞</i>AdSetu</a>;

export default function Page() {
  return (
    <>
      <div className="announce"><b>NEW</b> India import-export portal hub is here · <a href="#trade">Explore</a></div>
      <nav>
        <Logo />
        <div><a href="#start">Product</a><a href="#showcase">Showcase</a><a href="#trade">Import-Export</a><a href="#demo">Demo</a></div>
        <a className="btn dark" href="#start">Get Started</a>
      </nav>

      <main>
        <section className="hero">
          <span className="eyebrow">● ONE URL. ONE CONNECTED CAMPAIGN.</span>
          <h1>Turn your product<br />URL into research,<br />strategy, <em>copy, and ads.</em></h1>
          <p>One campaign workflow for SaaS, online stores, apps and courses. Review the research, approve a plan, edit the copy and download your creative.</p>
          <div className="row"><a className="btn" href="#start">Start with your URL →</a><a className="btn ghost" href="#demo">Book a demo</a></div>
          <i className="spark s1">✦</i><i className="spark s2">✦</i>
          <div className="stage">
            <Post className="float left" brand="Stride" kind="run" cta="Shop now" text="Feels like nothing. Moves like you." />
            <Generator />
            <Post className="float right" brand="Brew Lane" kind="coffee" cta="Find a store" text="Warm up with a friend this weekend." />
          </div>
        </section>

        <Markets />

        <section className="tint">
          <Head eyebrow="WHAT YOU CAN MAKE" a="Every asset, from" b="one approved plan." />
          <div className="bento">
            <div className="card">
              <small className="tag">IMAGE ADS</small><h3>Create ads from real product context</h3><p>Approved copy turned into ready-to-download images.</p>
              <div className="collage"><div><Art kind="learn" /><b>Learn design<br />in 6 weeks.</b></div><div><Art kind="coffee" /></div></div>
            </div>
            <div className="card night">
              <small className="tag">MOTION AND VIDEO</small><h3>Plan the video, not just a brief</h3><p>Timed scenes, on-screen copy and a CTA end card.</p>
              <div className="phone"><span>● stride</span><div><b>Run</b><b>your</b><b>way.</b></div></div>
            </div>
            <div className="card">
              <small className="tag">CAMPAIGN STRATEGY</small><h3>Approve the plan before production</h3><p>Audience, angle, channels and formats.</p>
              <div className="mock">{['Audience', 'Angle', 'Channels', 'Objective'].map(x => <div key={x}><span>{x}</span><b>✓</b></div>)}</div>
            </div>
            <div className="card">
              <small className="tag">COPY VARIANTS</small><h3>Test three versions of each message</h3><p>Hooks, headlines, primary text and CTAs.</p>
              <div className="mock">{[['A', 'Benefit-led'], ['B', 'Problem-led'], ['C', 'Direct offer']].map(([k, v]) => <div key={k}><span><i>{k}</i>{v}</span><b>›</b></div>)}</div>
            </div>
          </div>
        </section>

        <Workspace />
        <Video />
        <TradeHub />

        <div className="publish"><b>Formats for</b>{['Instagram', 'Facebook', 'LinkedIn', 'YouTube', 'Google', 'X', 'Pinterest'].map(p => <span key={p}>{p}</span>)}</div>

        <section>
          <div className="cta">
            <div className="tilt l"><Art kind="run" /></div><div className="tilt r"><Art kind="learn" /></div>
            <h2>Start the campaign<br />with the product<br />you already built.</h2>
            <p>Paste your URL. Nothing moves forward without your approval.</p>
            <a className="btn light" href="#start">Start with my URL →</a>
            <Demo />
          </div>
        </section>
      </main>

      <footer>
        <div className="cols">
          <div><Logo /><p>One URL in, a campaign draft out.</p></div>
          <div><h5>PRODUCT</h5><a href="#start">Full campaign</a><a href="#showcase">Showcase</a></div>
          <div><h5>TRADE</h5><a href="#trade">Government portals</a><a href="#trade">Export checklist</a></div>
          <div><h5>CONTACT</h5><a href="#demo">Book a demo</a></div>
        </div>
        <small>© 2026 AdSetu</small>
        <div className="giant" aria-hidden="true">AdSetu</div>
      </footer>
    </>
  );
}
