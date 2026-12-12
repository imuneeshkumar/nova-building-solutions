import { useMemo, useState, type FormEvent } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Menu, Phone, Plus, X } from "lucide-react";

const trades = [
  { name: "Carpentry", services: "Kitchens, framing, doors, fitouts" },
  { name: "Flooring", services: "Laminate & hybrid flooring, carpet, living area tiling, bathroom renovations, elevation, stone panels, splashbacks, epoxy flooring" },
  { name: "Painting & Decorating", services: "Interior and exterior painting" },
  { name: "Plaster & Gyprock", services: "Walls, ceilings, cornices" },
  { name: "Demolishing & Earthworks", services: "Strip-outs, full house demolition, Bobcat & truck services, site preparation & compaction, site clearing" },
  { name: "Concrete", services: "Slabs, driveways, paths, exposed aggregate concrete" },
  { name: "Render & Texture Coating", services: "Exterior acrylic & cement rendering, architectural texture finishes" },
  { name: "Fencing & Retaining", services: "Gates, retaining walls, limestone walls, property improvements" },
  { name: "Landscaping", services: "Complete front & backyard makeovers, paving, artificial & natural grass, reticulation & garden beds" },
  { name: "Patios & Decking", services: "Premium solid composite decking, poolside & alfresco decking, decorative WPC wall cladding" },
];

const projects = [
  { suburb: "APPLECROSS", title: "A softer rhythm for a family kitchen.", detail: "Full kitchen & hybrid flooring renovation", image: "/__mockup/images/swiss-kitchen.jpg", no: "01" },
  { suburb: "COTTESLOE", title: "Coastal edges, made to last.", detail: "Limestone retaining wall & poolside composite decking", image: "/__mockup/images/swiss-pool.jpg", no: "02" },
  { suburb: "SUBIACO", title: "A considered welcome home.", detail: "Exposed aggregate driveway & front yard makeover", image: "/__mockup/images/swiss-driveway.jpg", no: "03" },
];

const reasons = [
  "Quality workmanship", "Competitive pricing", "Premium quality materials",
  "Previous job references available", "Complete solutions from start to finish", "We work with your budget",
];

export function SwissEditorial() {
  const [openTrade, setOpenTrade] = useState<number | null>(null);
  const [filter, setFilter] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const visibleTrades = useMemo(() => trades.filter((trade) => `${trade.name} ${trade.services}`.toLowerCase().includes(filter.toLowerCase())), [filter]);

  function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <main className="swiss-page">
      <style>{`
        .swiss-page{--ink:#242321;--muted:#76736d;--paper:#f6f5f1;--white:#fffefa;--line:#d9d7d0;--gold:#aa8240;--gold-soft:#e9dfcb;color:var(--ink);background:var(--paper);font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;overflow:hidden}
        .swiss-page *{box-sizing:border-box}
        .swiss-page a{color:inherit;text-decoration:none}
        .swiss-page button,.swiss-page input,.swiss-page textarea,.swiss-page select{font:inherit}
        .swiss-page button{cursor:pointer}
        .swiss-wrap{width:min(1320px,calc(100% - 80px));margin:0 auto}
        .swiss-micro{font-size:10px;letter-spacing:.17em;font-weight:600;text-transform:uppercase}
        .swiss-topline{height:34px;background:var(--ink);color:#e9e5dc;display:flex;align-items:center;justify-content:center;font-size:10px;letter-spacing:.14em}
        .swiss-header{position:sticky;top:0;z-index:20;background:rgba(246,245,241,.96);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
        .swiss-nav{height:88px;display:flex;align-items:center;justify-content:space-between}
        .swiss-logo{display:flex;align-items:center;width:145px;height:58px}
        .swiss-logo img{width:100%;height:100%;object-fit:contain;object-position:left center}
        .swiss-links{display:flex;align-items:center;gap:36px}
        .swiss-links a{font-size:12px;color:#4d4a45;transition:color .2s}
        .swiss-links a:hover{color:var(--gold)}
        .swiss-cta{height:44px;padding:0 17px;display:inline-flex;gap:10px;align-items:center;background:var(--ink);color:var(--white)!important;font-size:11px!important;letter-spacing:.08em;text-transform:uppercase}
        .swiss-cta:hover{background:var(--gold)}
        .swiss-mobile-toggle{display:none;border:0;background:transparent;color:var(--ink)}
        .swiss-hero{padding:65px 0 82px}
        .swiss-hero-grid{display:grid;grid-template-columns:1.06fr .94fr;gap:66px;align-items:center}
        .swiss-kicker{display:flex;align-items:center;gap:13px;color:var(--gold);margin-bottom:25px}
        .swiss-kicker:before{content:"";width:34px;height:1px;background:var(--gold)}
        .swiss-hero h1{font-size:clamp(54px,7.2vw,102px);line-height:.91;letter-spacing:-.075em;font-weight:500;margin:0;max-width:710px}
        .swiss-hero h1 em{font-style:normal;color:var(--gold)}
        .swiss-hero-copy{font-size:15px;line-height:1.75;color:#66635d;max-width:445px;margin:28px 0 29px}
        .swiss-actions{display:flex;align-items:center;gap:23px}
        .swiss-button{display:inline-flex;gap:13px;align-items:center;background:var(--gold);color:#fffefa;padding:15px 19px;font-size:11px;letter-spacing:.09em;text-transform:uppercase;border:0;transition:background .2s,transform .2s}
        .swiss-button:hover{background:#8e6932;transform:translateY(-2px)}
        .swiss-textlink{display:inline-flex;align-items:center;gap:8px;font-size:12px}
        .swiss-hero-photo{position:relative;height:550px;min-height:450px}
        .swiss-hero-photo img{width:100%;height:100%;object-fit:cover}
        .swiss-photo-note{position:absolute;bottom:24px;left:-34px;background:var(--white);padding:18px 22px;display:flex;gap:20px;align-items:center;box-shadow:0 8px 24px #24232112}
        .swiss-photo-note b{font-size:24px;font-weight:500;letter-spacing:-.06em}
        .swiss-photo-note span{font-size:9px;letter-spacing:.12em;text-transform:uppercase;line-height:1.5;color:var(--muted)}
        .swiss-caption{position:absolute;right:0;top:-28px;color:var(--muted);font-size:9px;letter-spacing:.13em;text-transform:uppercase}
        .swiss-strip{border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:24px 0}
        .swiss-strip-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
        .swiss-strip-item{display:flex;align-items:center;gap:13px;border-right:1px solid var(--line)}
        .swiss-strip-item:last-child{border:0}
        .swiss-strip-no{color:var(--gold);font:12px Georgia,serif}
        .swiss-strip-label{font-size:10px;letter-spacing:.11em;text-transform:uppercase;color:#5e5b55}
        .swiss-section{padding:112px 0}
        .swiss-section-head{display:grid;grid-template-columns:.8fr 1.2fr;gap:70px;align-items:end;margin-bottom:49px}
        .swiss-eyebrow{color:var(--gold);margin-bottom:17px}
        .swiss-section h2{font-size:clamp(38px,5vw,67px);line-height:.99;letter-spacing:-.065em;font-weight:500;margin:0}
        .swiss-section-intro{font-size:14px;line-height:1.75;color:var(--muted);max-width:450px;margin:0 0 4px}
        .swiss-trades-section{background:var(--white)}
        .swiss-trades-tools{display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--line);padding:17px 0}
        .swiss-search{width:220px;border:0;border-bottom:1px solid var(--line);background:transparent;padding:9px 2px;outline:none;font-size:12px}
        .swiss-search:focus{border-color:var(--gold)}
        .swiss-trade-row{display:grid;grid-template-columns:64px 1fr 36px;align-items:center;gap:10px;border-top:1px solid var(--line);padding:22px 0}
        .swiss-trade-row:last-child{border-bottom:1px solid var(--line)}
        .swiss-trade-no{font:14px Georgia,serif;color:var(--gold)}
        .swiss-trade-title{font-size:clamp(18px,2.2vw,25px);letter-spacing:-.035em;font-weight:500}
        .swiss-trade-detail{font-size:12px;color:var(--muted);line-height:1.7;margin-top:8px;max-width:820px}
        .swiss-trade-button{width:34px;height:34px;border:1px solid var(--line);background:transparent;display:grid;place-items:center;color:var(--gold);transition:all .2s}
        .swiss-trade-button:hover,.swiss-trade-button[aria-expanded="true"]{background:var(--ink);border-color:var(--ink);color:var(--white)}
        .swiss-empty{padding:24px 0;color:var(--muted);font-size:13px}
        .swiss-reason-band{background:#eeece5}
        .swiss-reason-layout{display:grid;grid-template-columns:.9fr 1.1fr;gap:100px;align-items:start}
        .swiss-reason-layout h2{max-width:450px}
        .swiss-reason-list{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #d4d0c7}
        .swiss-reason{padding:19px 4px;border-bottom:1px solid #d4d0c7;display:flex;align-items:center;gap:13px;font-size:13px}
        .swiss-check{width:19px;height:19px;border:1px solid #c5b48f;color:var(--gold);display:grid;place-items:center;flex:none}
        .swiss-projects{background:var(--paper)}
        .swiss-project-grid{display:grid;grid-template-columns:1.12fr .88fr;gap:26px}
        .swiss-project-card{position:relative;background:var(--white);min-width:0}
        .swiss-project-card:first-child{grid-row:span 2}
        .swiss-project-image{height:245px;overflow:hidden}
        .swiss-project-card:first-child .swiss-project-image{height:526px}
        .swiss-project-image img{width:100%;height:100%;object-fit:cover;transition:transform .6s}
        .swiss-project-card:hover .swiss-project-image img{transform:scale(1.035)}
        .swiss-project-info{padding:23px 25px 25px}
        .swiss-project-meta{display:flex;justify-content:space-between;color:var(--gold);margin-bottom:13px}
        .swiss-project-info h3{font-size:25px;letter-spacing:-.04em;font-weight:500;margin:0 0 9px}
        .swiss-project-info p{font-size:12px;color:var(--muted);margin:0}
        .swiss-read{position:absolute;right:25px;bottom:25px;color:var(--gold)}
        .swiss-story-link{position:absolute;inset:0;z-index:1}
        .swiss-story-link:focus-visible{outline:2px solid var(--gold);outline-offset:-4px}
        .swiss-project-card .swiss-project-info{position:relative}
        .swiss-project-card .swiss-project-info>*:not(.swiss-read){pointer-events:none}
        .swiss-project-card .swiss-read{pointer-events:none}
        .swiss-wide-cta{background:var(--ink);color:var(--white);padding:58px 0}
        .swiss-wide-cta-inner{display:flex;align-items:center;justify-content:space-between;gap:30px}
        .swiss-wide-cta h2{font-size:clamp(30px,4.2vw,52px);font-weight:500;letter-spacing:-.06em;line-height:1;margin:0}
        .swiss-wide-cta p{font-size:12px;color:#c4c0b8;margin:12px 0 0}
        .swiss-contact{background:#eeece5}
        .swiss-contact-grid{display:grid;grid-template-columns:.82fr 1.18fr;gap:100px}
        .swiss-contact h2{font-size:clamp(40px,5vw,65px);line-height:.98;letter-spacing:-.065em;font-weight:500;margin:0 0 22px}
        .swiss-contact-copy{color:var(--muted);font-size:13px;line-height:1.75;max-width:370px}
        .swiss-direct{margin-top:33px;border-top:1px solid #d4d0c7}
        .swiss-direct div{padding:14px 0;border-bottom:1px solid #d4d0c7;display:flex;justify-content:space-between;gap:14px;font-size:12px}
        .swiss-direct span:first-child{color:var(--muted)}
        .swiss-form{background:var(--white);padding:38px}
        .swiss-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
        .swiss-field{display:flex;flex-direction:column;gap:8px}
        .swiss-field.full{grid-column:1/-1}
        .swiss-field label{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:#77736b}
        .swiss-field input,.swiss-field select,.swiss-field textarea{width:100%;border:0;border-bottom:1px solid var(--line);background:transparent;padding:11px 0;outline:0;color:var(--ink);font-size:13px;border-radius:0}
        .swiss-field textarea{resize:vertical;min-height:78px}
        .swiss-field input:focus,.swiss-field select:focus,.swiss-field textarea:focus{border-color:var(--gold)}
        .swiss-form-submit{margin-top:26px;width:100%;justify-content:space-between}
        .swiss-confirm{background:#eeece5;padding:25px;display:flex;align-items:flex-start;gap:15px;color:#42634c;font-size:13px;line-height:1.6}
        .swiss-confirm strong{display:block;color:var(--ink);font-size:17px;margin-bottom:4px}
        .swiss-footer{background:var(--ink);color:#f6f5f1;padding:54px 0 22px}
        .swiss-footer-top{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:55px;padding-bottom:46px}
        .swiss-footer-logo{width:150px;height:62px;object-fit:contain;object-position:left center;filter:brightness(0) invert(1);margin-bottom:17px}
        .swiss-footer p{font-size:11px;color:#aaa69e;line-height:1.8;margin:0}
        .swiss-footer h4{font-size:9px;letter-spacing:.16em;color:#c5a96f;text-transform:uppercase;margin:2px 0 17px}
        .swiss-footer-links{display:flex;flex-direction:column;gap:12px;font-size:12px;color:#e1ded7}
        .swiss-footer-links a:hover{color:#d9b66d}
        .swiss-footer-bottom{border-top:1px solid #4b4944;padding-top:19px;display:flex;justify-content:space-between;color:#99958d;font-size:9px;letter-spacing:.09em}
        @media(max-width:900px){.swiss-wrap{width:min(100% - 48px,680px)}.swiss-links{gap:18px}.swiss-hero-grid{gap:35px}.swiss-hero-photo{height:460px}.swiss-section-head{gap:32px}.swiss-reason-layout,.swiss-contact-grid{gap:45px}.swiss-project-grid{grid-template-columns:1fr 1fr}.swiss-project-card:first-child{grid-row:auto;grid-column:1/-1}.swiss-project-card:first-child .swiss-project-image{height:390px}.swiss-project-card .swiss-project-image{height:250px}}
        @media(max-width:680px){.swiss-wrap{width:calc(100% - 38px)}.swiss-topline{font-size:8px}.swiss-nav{height:72px}.swiss-logo{width:125px;height:52px}.swiss-mobile-toggle{display:block}.swiss-links{display:none;position:absolute;top:71px;left:0;right:0;background:var(--paper);padding:18px 20px 22px;border-bottom:1px solid var(--line);flex-direction:column;align-items:stretch;gap:0}.swiss-links.open{display:flex}.swiss-links a{padding:13px 4px;border-bottom:1px solid var(--line)}.swiss-links .swiss-cta{justify-content:center;margin-top:14px}.swiss-hero{padding:47px 0 45px}.swiss-hero-grid{grid-template-columns:1fr;gap:36px}.swiss-hero h1{font-size:clamp(57px,15vw,84px)}.swiss-hero-copy{font-size:14px;margin:23px 0}.swiss-hero-photo{height:350px;min-height:0;margin-left:14px}.swiss-photo-note{left:-14px;bottom:15px;padding:13px 15px}.swiss-strip{padding:18px 0}.swiss-strip-grid{grid-template-columns:1fr 1fr;gap:17px 12px}.swiss-strip-item:nth-child(2){border:0}.swiss-strip-label{font-size:8px}.swiss-section{padding:76px 0}.swiss-section-head{grid-template-columns:1fr;gap:18px;margin-bottom:32px}.swiss-section-intro{font-size:13px}.swiss-trades-tools{align-items:flex-start;gap:12px;flex-direction:column}.swiss-search{width:100%}.swiss-trade-row{grid-template-columns:37px 1fr 34px;padding:18px 0}.swiss-trade-title{font-size:18px}.swiss-trade-detail{font-size:11px}.swiss-reason-layout,.swiss-contact-grid{grid-template-columns:1fr;gap:35px}.swiss-reason-list{grid-template-columns:1fr}.swiss-reason{font-size:12px;padding:15px 3px}.swiss-project-grid{grid-template-columns:1fr;gap:17px}.swiss-project-card:first-child{grid-column:auto}.swiss-project-card:first-child .swiss-project-image,.swiss-project-image{height:270px}.swiss-project-info{padding:19px}.swiss-project-info h3{font-size:22px}.swiss-read{right:19px;bottom:19px}.swiss-wide-cta{padding:43px 0}.swiss-wide-cta-inner{align-items:flex-start;flex-direction:column}.swiss-contact-grid{gap:31px}.swiss-form{padding:24px 19px}.swiss-form-grid{grid-template-columns:1fr;gap:18px}.swiss-field.full{grid-column:auto}.swiss-footer{padding:42px 0 19px}.swiss-footer-top{grid-template-columns:1fr 1fr;gap:34px 24px}.swiss-footer-top>div:first-child{grid-column:1/-1}.swiss-footer-bottom{flex-direction:column;gap:9px}.swiss-direct div{font-size:11px}}
        @media(prefers-reduced-motion:reduce){.swiss-page *{scroll-behavior:auto!important;transition:none!important}}
      `}</style>

      <div className="swiss-topline">PERTH · WESTERN AUSTRALIA &nbsp; / &nbsp; DESIGN | BUILD | RENOVATION | SUPPLY</div>
      <header className="swiss-header">
        <div className="swiss-wrap swiss-nav">
          <a className="swiss-logo" href="#home" aria-label="NOVA home"><img src="/__mockup/images/nova-logo-light-transparent.png" alt="NOVA Building Solutions" /></a>
          <button className="swiss-mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X size={21} /> : <Menu size={22} />}</button>
          <nav className={`swiss-links ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
            <a href="#home" onClick={() => setMenuOpen(false)}>Homepage</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Project Blog</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a>
            <a className="swiss-cta" href="#contact" onClick={() => setMenuOpen(false)}>Request a quote <ArrowUpRight size={14} /></a>
          </nav>
        </div>
      </header>

      <section className="swiss-hero" id="home">
        <div className="swiss-wrap swiss-hero-grid">
          <div>
            <div className="swiss-kicker swiss-micro">Your home, thoughtfully transformed</div>
            <h1>You dream it.<br />We build <em>it.</em></h1>
            <p className="swiss-hero-copy">One trusted team for the big picture and every detail in between. From the first strip-out to the final finish, NOVA brings Perth homes to life.</p>
            <div className="swiss-actions">
              <a className="swiss-button" href="#contact">Start a conversation <ArrowRight size={15} /></a>
              <a className="swiss-textlink" href="tel:0414500006"><Phone size={14} /> Call Yash</a>
            </div>
          </div>
          <div className="swiss-hero-photo">
            <span className="swiss-caption">A complete home transformation · Perth, WA</span>
            <img src="/__mockup/images/swiss-hero.jpg" alt="Light-filled renovated Perth home with considered natural materials" />
            <div className="swiss-photo-note"><b>01—10</b><span>Core trades.<br />One clear direction.</span></div>
          </div>
        </div>
      </section>

      <div className="swiss-strip">
        <div className="swiss-wrap swiss-strip-grid">
          {["Design", "Build", "Renovation", "Supply"].map((item, i) => <div className="swiss-strip-item" key={item}><span className="swiss-strip-no">0{i + 1}</span><span className="swiss-strip-label">{item}</span></div>)}
        </div>
      </div>

      <section className="swiss-section swiss-trades-section" id="services">
        <div className="swiss-wrap">
          <div className="swiss-section-head">
            <div><div className="swiss-eyebrow swiss-micro">The complete picture</div><h2>Every trade.<br />In good hands.</h2></div>
            <p className="swiss-section-intro">A well-built home is a sum of thoughtful decisions. Browse our core trades and the specialist work we bring together across Perth.</p>
          </div>
          <div className="swiss-trades-tools">
            <span className="swiss-micro">10 core trades / {String(visibleTrades.length).padStart(2, "0")} shown</span>
            <input className="swiss-search" aria-label="Filter trades" placeholder="Find a trade or service…" value={filter} onChange={(e) => setFilter(e.target.value)} />
          </div>
          <div>
            {visibleTrades.map((trade) => {
              const index = trades.indexOf(trade);
              const expanded = openTrade === index;
              return <div className="swiss-trade-row" key={trade.name}>
                <span className="swiss-trade-no">{String(index + 1).padStart(2, "0")}</span>
                <div><div className="swiss-trade-title">{trade.name}</div>{expanded && <div className="swiss-trade-detail">{trade.services}</div>}</div>
                <button className="swiss-trade-button" aria-label={`${expanded ? "Collapse" : "View"} ${trade.name} services`} aria-expanded={expanded} onClick={() => setOpenTrade(expanded ? null : index)}>{expanded ? <X size={15} /> : <Plus size={16} />}</button>
              </div>;
            })}
            {visibleTrades.length === 0 && <div className="swiss-empty">No matching trade found. Try a broader search, or tell us what you have in mind.</div>}
          </div>
        </div>
      </section>

      <section className="swiss-section swiss-reason-band">
        <div className="swiss-wrap swiss-reason-layout">
          <div><div className="swiss-eyebrow swiss-micro">Built around you</div><h2>Clear plans.<br />Solid work.</h2><p className="swiss-section-intro" style={{ marginTop: 23 }}>Good building is more than a finished room. It is knowing who is on site, what comes next, and that the details are being handled.</p></div>
          <div className="swiss-reason-list">{reasons.map((reason, i) => <div className="swiss-reason" key={reason}><span className="swiss-check"><Check size={12} /></span>{reason}</div>)}</div>
        </div>
      </section>

      <section className="swiss-section swiss-projects" id="projects">
        <div className="swiss-wrap">
          <div className="swiss-section-head">
            <div><div className="swiss-eyebrow swiss-micro">Project notes / Perth</div><h2>Real homes.<br />Made better.</h2></div>
            <p className="swiss-section-intro">A few recent transformations, told from the suburb where they happened. Good ideas are always better when you can see them in context.</p>
          </div>
          <div className="swiss-project-grid">
            {projects.map((project) => <article className="swiss-project-card" key={project.no}>
              <div className="swiss-project-image"><img src={project.image} alt={`${project.suburb} residential renovation by NOVA Building Solutions`} /></div>
              <div className="swiss-project-info">
                <div className="swiss-project-meta swiss-micro"><span>{project.suburb}</span><span>CASE {project.no}</span></div>
                <h3>{project.title}</h3><p>{project.detail}</p>
                <span className="swiss-read"><ArrowUpRight size={17} /></span>
                <a className="swiss-story-link" href="#contact" aria-label={`Read more about ${project.title}`} />
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="swiss-wide-cta">
        <div className="swiss-wrap swiss-wide-cta-inner"><div><h2>Let’s get your project moving.</h2><p>Tell us where you are and what you’re imagining.</p></div><a className="swiss-button" href="#contact">Request a quote <ArrowDownRight size={15} /></a></div>
      </section>

      <section className="swiss-section swiss-contact" id="contact">
        <div className="swiss-wrap swiss-contact-grid">
          <div>
            <div className="swiss-eyebrow swiss-micro">Start with a conversation</div>
            <h2>Tell us what<br />you’re planning.</h2>
            <p className="swiss-contact-copy">A new kitchen, a full renovation, or a backyard that finally works for you. Share a few details and our team will be in touch.</p>
            <div className="swiss-direct">
              <div><span>Yash</span><a href="tel:0414500006">0414 500 006</a></div>
              <div><span>Harsh</span><a href="tel:0426058700">0426 058 700</a></div>
              <div><span>Email</span><a href="mailto:info@novabuildingsolutions.com.au">info@novabuildingsolutions.com.au</a></div>
              <div><span>Service area</span><span>Perth & Western Australia</span></div>
            </div>
          </div>
          <div className="swiss-form">
            {submitted ? <div className="swiss-confirm" role="status"><Check size={20} /><div><strong>Thank you. We have your enquiry.</strong>Our team will be in touch soon to talk through your project.<br /><button style={{ marginTop: 13, border: 0, padding: 0, background: "none", color: "#8e6932", textDecoration: "underline" }} onClick={() => setSubmitted(false)}>Send another enquiry</button></div></div> :
              <form onSubmit={submitQuote}>
                <div className="swiss-form-grid">
                  <div className="swiss-field"><label htmlFor="swiss-name">Name</label><input id="swiss-name" name="name" placeholder="Your name" required /></div>
                  <div className="swiss-field"><label htmlFor="swiss-phone">Phone</label><input id="swiss-phone" name="phone" type="tel" placeholder="04xx xxx xxx" required /></div>
                  <div className="swiss-field"><label htmlFor="swiss-suburb">Suburb</label><input id="swiss-suburb" name="suburb" placeholder="Where is the project?" required /></div>
                  <div className="swiss-field"><label htmlFor="swiss-service">Service needed</label><select id="swiss-service" name="service" defaultValue="" required><option value="" disabled>Select a trade</option>{trades.map((trade) => <option key={trade.name}>{trade.name}</option>)}<option>Complete renovation</option><option>Not sure yet</option></select></div>
                  <div className="swiss-field full"><label htmlFor="swiss-details">Project details</label><textarea id="swiss-details" name="details" placeholder="A few words about what you have in mind…" required /></div>
                </div>
                <button className="swiss-button swiss-form-submit" type="submit">Send project enquiry <ArrowRight size={15} /></button>
              </form>
            }
          </div>
        </div>
      </section>

      <footer className="swiss-footer">
        <div className="swiss-wrap">
          <div className="swiss-footer-top">
            <div><img className="swiss-footer-logo" src="/__mockup/images/nova-logo-dark-transparent.png" alt="NOVA Building Solutions" /><p>You Dream It. We Build It.<br />Design | Build | Renovation | Supply</p></div>
            <div><h4>Navigate</h4><div className="swiss-footer-links"><a href="#home">Homepage</a><a href="#services">Services</a><a href="#projects">Project Blog</a><a href="#contact">Contact Us</a></div></div>
            <div><h4>Company details</h4><div className="swiss-footer-links"><span>NOVA BUILDING SOLUTIONS PTY LTD</span><span>ACN: 702 355 833</span><span>Perth & Western Australia</span><a href="https://www.novabuildingsolutions.com.au">www.novabuildingsolutions.com.au</a></div></div>
          </div>
          <div className="swiss-footer-bottom"><span>© NOVA BUILDING SOLUTIONS PTY LTD</span><span>PERTH, WESTERN AUSTRALIA</span></div>
        </div>
      </footer>
    </main>
  );
}
