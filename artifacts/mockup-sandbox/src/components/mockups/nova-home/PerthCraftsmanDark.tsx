import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Hammer, Menu, Phone, ShieldCheck, X } from "lucide-react";

const trades = [
  { name: "Carpentry", group: "Indoor", detail: "Kitchens, framing, doors & fitouts" },
  { name: "Flooring", group: "Indoor", detail: "Laminate & hybrid, carpet, living area tiling, bathroom renovations, elevation, stone panels, splashbacks & epoxy flooring" },
  { name: "Painting & Decorating", group: "Indoor", detail: "Interior and exterior painting" },
  { name: "Plaster & Gyprock", group: "Indoor", detail: "Walls, ceilings & cornices" },
  { name: "Demolishing & Earthworks", group: "Structural", detail: "Strip-outs, full house demolition, Bobcat & truck services, site preparation & compaction, site clearing" },
  { name: "Concrete", group: "Structural", detail: "Slabs, driveways, paths & exposed aggregate concrete" },
  { name: "Render & Texture Coating", group: "Structural", detail: "Exterior acrylic & cement rendering, architectural texture finishes" },
  { name: "Fencing & Retaining", group: "Outdoor", detail: "Gates, retaining walls, limestone walls & property improvements" },
  { name: "Landscaping", group: "Outdoor", detail: "Complete front & backyard makeovers, paving, artificial & natural grass, reticulation & garden beds" },
  { name: "Patios & Decking", group: "Outdoor", detail: "Premium solid composite decking, poolside & alfresco decking, decorative WPC wall cladding" },
];
const stories = [
  { image: "/__mockup/images/perth-kitchen.jpg", suburb: "APPLECROSS", title: "A lighter kitchen, a more connected home", type: "Full kitchen & hybrid flooring renovation", number: "01" },
  { image: "/__mockup/images/perth-pool-deck.jpg", suburb: "COTTESLOE", title: "Limestone lines meet a new poolside rhythm", type: "Retaining wall & composite decking", number: "02" },
  { image: "/__mockup/images/perth-driveway.jpg", suburb: "SUBIACO", title: "A first impression built to last", type: "Exposed aggregate driveway & front yard", number: "03" },
];
const reasons = ["Quality workmanship", "Competitive pricing", "Premium quality materials", "Previous job references available", "Complete solutions from start to finish", "We work with your budget"];

export function PerthCraftsmanDark() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const visibleTrades = useMemo(() => filter === "All" ? trades : trades.filter((trade) => trade.group === filter), [filter]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <main className="perth-page perth-night">
      <style>{`
        .perth-page{--ink:#242522;--muted:#77766f;--sand:#f2eee6;--paper:#fbfaf7;--gold:#bd8a42;--line:#ded8cd;--deep:#272825;color:var(--ink);background:var(--paper);font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;overflow:hidden}
        .perth-page *{box-sizing:border-box}.perth-page a{color:inherit;text-decoration:none}.perth-wrap{width:min(1200px,calc(100% - 72px));margin:0 auto}
        .perth-top{height:37px;background:#292a27;color:#e9e5dd;font-size:10px;letter-spacing:.11em;text-transform:uppercase;display:flex;align-items:center}
        .perth-top .perth-wrap{display:flex;justify-content:space-between;align-items:center}.perth-top strong{color:#d9ae6a;font-weight:500}.perth-topright{display:flex;gap:24px}
        .perth-nav{height:88px;background:var(--paper);display:flex;align-items:center;position:relative;z-index:5;border-bottom:1px solid rgba(60,55,45,.1)}
        .perth-navrow{display:flex;align-items:center;justify-content:space-between}.perth-logo{width:152px;height:auto;display:block}.perth-links{display:flex;align-items:center;gap:34px;font-size:12px;letter-spacing:.02em}.perth-links a{transition:color .2s}.perth-links a:hover{color:var(--gold)}
        .perth-actions{display:flex;gap:12px;align-items:center}.perth-call,.perth-quote{height:42px;padding:0 18px;display:inline-flex;gap:9px;align-items:center;justify-content:center;font-size:11px;letter-spacing:.05em;font-weight:600}.perth-call{border:1px solid var(--line)}.perth-quote{background:var(--gold);color:#fff!important}.perth-menu{display:none;border:0;background:transparent;color:var(--ink)}
        .perth-hero{min-height:620px;background:#d4c5ac;position:relative;isolation:isolate;color:white;display:flex;align-items:center}.perth-hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(26,28,25,.76) 0%,rgba(26,28,25,.46) 42%,rgba(26,28,25,.03) 100%),url('/__mockup/images/perth-hero.jpg') center 53%/cover;z-index:-1}
        .perth-hero-content{padding:86px 0 100px;max-width:680px}.perth-kicker{font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:#e0bd84;display:flex;align-items:center;gap:12px}.perth-kicker:before{content:"";height:1px;width:32px;background:currentColor}
        .perth-hero h1{font-size:clamp(48px,7vw,82px);line-height:.98;letter-spacing:-.055em;font-weight:400;margin:25px 0 25px;max-width:640px}.perth-hero h1 em{font-style:normal;color:#e3c18e}.perth-hero p{font-size:15px;line-height:1.75;max-width:480px;color:#f2eee7;margin:0 0 32px}
        .perth-herobuttons{display:flex;align-items:center;gap:24px}.perth-button{height:50px;padding:0 22px;background:var(--gold);display:inline-flex;align-items:center;gap:17px;font-size:11px;letter-spacing:.09em;text-transform:uppercase;font-weight:600}.perth-textlink{font-size:12px;display:inline-flex;align-items:center;gap:8px}.perth-hero-index{position:absolute;right:max(36px,calc((100vw - 1200px)/2));bottom:34px;font-size:10px;letter-spacing:.15em;color:#e8e4de}
        .perth-hero-bottom{position:absolute;bottom:0;left:0;right:0;background:rgba(34,35,32,.88);backdrop-filter:blur(8px)}.perth-proof{display:grid;grid-template-columns:1.1fr 1fr 1fr 1fr;min-height:75px;align-items:center}.perth-prooflead{font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:#d6ad6c}.perth-proofitem{border-left:1px solid rgba(255,255,255,.2);padding:0 22px;font-size:11px;color:#f1eee8;display:flex;gap:10px;align-items:center}.perth-proofitem svg{color:#d5ac6b}
        .perth-intro{padding:105px 0 96px;background:var(--sand)}.perth-introgrid{display:grid;grid-template-columns:.9fr 1.1fr;gap:100px;align-items:end}.perth-eyebrow{color:var(--gold);font-size:10px;letter-spacing:.18em;text-transform:uppercase}.perth-intro h2,.perth-sectionhead h2{font-weight:400;letter-spacing:-.045em;line-height:1.06;font-size:clamp(37px,5vw,59px);margin:18px 0 0}.perth-intro h2 span{font-family:Georgia,serif;font-style:italic;color:#9f7440}.perth-introcopy{font-size:15px;line-height:1.9;color:#68675f;max-width:500px;margin:0 0 26px}.perth-inline{display:inline-flex;align-items:center;gap:10px;font-size:11px;text-transform:uppercase;letter-spacing:.08em;border-bottom:1px solid var(--gold);padding-bottom:8px}
        .perth-trades{padding:100px 0 110px;background:#fbfaf7}.perth-sectionhead{display:flex;align-items:end;justify-content:space-between;gap:30px;margin-bottom:42px}.perth-sectionhead h2{max-width:510px}.perth-sectionhead p{color:var(--muted);font-size:13px;line-height:1.7;max-width:320px;margin:0 0 5px}
        .perth-filter{display:flex;gap:7px;margin:0 0 25px}.perth-filter button{border:1px solid var(--line);background:transparent;color:#65645e;padding:10px 15px;font:inherit;font-size:10px;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:.2s}.perth-filter button.active,.perth-filter button:hover{background:var(--deep);color:white;border-color:var(--deep)}
        .perth-tradegrid{display:grid;grid-template-columns:repeat(2,1fr);border-top:1px solid var(--line)}.perth-trade{display:grid;grid-template-columns:52px 1fr 24px;gap:17px;padding:22px 22px 22px 0;border-bottom:1px solid var(--line);align-items:start}.perth-trade:nth-child(odd){margin-right:30px}.perth-trade:nth-child(even){padding-left:30px;border-left:1px solid var(--line)}.perth-trade-num{font-size:11px;color:var(--gold);padding-top:4px}.perth-trade h3{font-size:16px;font-weight:500;margin:0 0 8px}.perth-trade p{font-size:12px;line-height:1.65;color:#79776f;margin:0}.perth-trade svg{color:#a49b8e;margin-top:3px}
        .perth-feature{display:grid;grid-template-columns:1.05fr .95fr;min-height:490px;background:#272825;color:#f7f4ee}.perth-featureimg{min-height:450px;background:url('/__mockup/images/perth-pool-deck.jpg') center/cover}.perth-featurecopy{padding:70px clamp(32px,7vw,100px);display:flex;flex-direction:column;justify-content:center}.perth-featurecopy h2{font-size:clamp(36px,4vw,55px);font-weight:400;line-height:1.04;letter-spacing:-.045em;margin:18px 0}.perth-featurecopy p{font-size:13px;line-height:1.85;color:#c4c1b9;max-width:440px}.perth-featurelist{display:flex;gap:22px;flex-wrap:wrap;margin:21px 0 26px;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:#e5d2b5}.perth-featurelist span{display:flex;gap:7px;align-items:center}
        .perth-process{padding:104px 0 112px;background:#eee8dc}.perth-process-head{display:flex;justify-content:space-between;align-items:end;margin-bottom:55px}.perth-process-head h2{font-size:48px;line-height:1.04;letter-spacing:-.045em;font-weight:400;max-width:440px;margin:16px 0 0}.perth-process-head p{max-width:330px;font-size:13px;line-height:1.8;color:#737168}.perth-steps{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid #cfc7b9}.perth-step{padding:24px 25px 0 0;position:relative}.perth-step:not(:first-child){padding-left:25px;border-left:1px solid #cfc7b9}.perth-stepnum{font:italic 23px Georgia,serif;color:var(--gold)}.perth-step h3{font-size:16px;font-weight:500;margin:24px 0 10px}.perth-step p{font-size:12px;line-height:1.7;color:#727067;margin:0}
        .perth-blog{padding:105px 0 116px}.perth-blogtop{display:flex;align-items:end;justify-content:space-between;margin-bottom:40px}.perth-blogtop h2{font-size:52px;letter-spacing:-.05em;font-weight:400;margin:13px 0 0}.perth-stories{display:grid;grid-template-columns:repeat(3,1fr);gap:25px}.perth-storyimg{height:245px;position:relative;overflow:hidden;background:#ddd}.perth-storyimg img{width:100%;height:100%;object-fit:cover;transition:transform .5s}.perth-story:hover img{transform:scale(1.035)}.perth-tag{position:absolute;top:14px;left:14px;background:var(--paper);padding:8px 10px;font-size:9px;letter-spacing:.12em}.perth-storymeta{font-size:10px;color:#9a784c;letter-spacing:.12em;margin:19px 0 10px}.perth-story h3{font-size:22px;line-height:1.2;letter-spacing:-.03em;font-weight:400;margin:0 0 9px;max-width:340px}.perth-story p{font-size:11px;color:#77756d;margin:0 0 17px}.perth-read{display:inline-flex;align-items:center;gap:8px;font-size:10px;letter-spacing:.08em;text-transform:uppercase}
        .perth-why{padding:88px 0;background:#e7dfd1}.perth-whyrow{display:grid;grid-template-columns:.8fr 1.2fr;gap:80px}.perth-why h2{font-size:44px;line-height:1.05;letter-spacing:-.04em;font-weight:400;margin:15px 0}.perth-why p{font-size:13px;color:#716e65;line-height:1.8;max-width:350px}.perth-reasons{display:grid;grid-template-columns:1fr 1fr;gap:0 28px}.perth-reason{padding:17px 0;border-bottom:1px solid #cfc6b7;display:flex;gap:12px;align-items:center;font-size:12px}.perth-reason svg{color:#a4763c;flex:none}
        .perth-contact{padding:100px 0;background:#292a27;color:#f7f4ee}.perth-contactgrid{display:grid;grid-template-columns:.9fr 1.1fr;gap:90px}.perth-contact h2{font-size:clamp(40px,5vw,60px);font-weight:400;letter-spacing:-.05em;line-height:1.04;margin:15px 0 18px}.perth-contactcopy{font-size:13px;color:#c4c1b9;line-height:1.8;max-width:410px}.perth-direct{margin:31px 0 28px;display:grid;gap:12px}.perth-direct a{font-size:14px;color:#efc98d;display:flex;align-items:center;gap:12px}.perth-contactsmeta{font-size:11px;line-height:2;color:#c4c1b9}.perth-form{background:#f7f4ee;color:var(--ink);padding:31px}.perth-form h3{font-size:21px;font-weight:400;margin:0 0 22px}.perth-fields{display:grid;grid-template-columns:1fr 1fr;gap:15px}.perth-field{display:flex;flex-direction:column;gap:7px}.perth-field.wide{grid-column:1/-1}.perth-field label{font-size:9px;letter-spacing:.11em;text-transform:uppercase;color:#77756d}.perth-field input,.perth-field select,.perth-field textarea{width:100%;background:transparent;border:0;border-bottom:1px solid #d5cec2;padding:10px 0;font:inherit;font-size:12px;color:var(--ink);outline:none;border-radius:0}.perth-field textarea{resize:vertical;min-height:70px}.perth-field input:focus,.perth-field textarea:focus,.perth-field select:focus{border-color:var(--gold)}.perth-submit{margin-top:22px;width:100%;height:48px;border:0;background:var(--gold);color:white;text-transform:uppercase;letter-spacing:.1em;font:600 10px 'Helvetica Neue',Helvetica,Arial,sans-serif;display:flex;justify-content:space-between;align-items:center;padding:0 17px;cursor:pointer}.perth-success{padding:32px 12px;text-align:center}.perth-success svg{color:#9b783f}.perth-success h3{font-size:24px;font-weight:400;margin:15px 0 8px}.perth-success p{font-size:13px;line-height:1.7;color:#77756d}
        .perth-footer{background:#20211f;color:#dedbd4;padding:26px 0}.perth-footrow{display:flex;align-items:center;justify-content:space-between;gap:20px;font-size:9px;letter-spacing:.06em;color:#a9a69e}.perth-footlogo{width:115px;filter:brightness(0) invert(1);opacity:.88}.perth-footlinks{display:flex;gap:20px}.perth-backtop{width:32px;height:32px;border:1px solid #5b5a54;display:grid;place-items:center}
        @media(max-width:900px){.perth-wrap{width:min(100% - 42px,720px)}.perth-links{gap:18px}.perth-call{display:none}.perth-hero{min-height:620px}.perth-introgrid{gap:44px}.perth-proof{grid-template-columns:1fr 1fr;padding:14px 0}.perth-prooflead{padding:10px 15px}.perth-proofitem{padding:10px 15px}.perth-featurecopy{padding:48px 36px}.perth-contactgrid{gap:40px}.perth-storyimg{height:190px}}
        @media(max-width:680px){.perth-wrap{width:calc(100% - 36px)}.perth-top{height:34px;font-size:8px}.perth-topright{gap:10px}.perth-topright span:first-child{display:none}.perth-nav{height:70px}.perth-logo{width:125px}.perth-menu{display:block}.perth-actions{gap:8px}.perth-quote{height:38px;padding:0 11px;font-size:9px}.perth-links{display:none;position:absolute;top:69px;left:0;right:0;background:var(--paper);padding:18px;box-shadow:0 12px 18px #27282519;flex-direction:column;align-items:flex-start}.perth-links.open{display:flex}.perth-hero{min-height:680px;align-items:flex-start}.perth-hero:before{background:linear-gradient(90deg,rgba(26,28,25,.72),rgba(26,28,25,.24)),url('/__mockup/images/perth-hero.jpg') 58% center/cover}.perth-hero-content{padding:82px 0 150px}.perth-hero h1{font-size:54px;max-width:400px}.perth-hero p{font-size:14px}.perth-herobuttons{gap:16px;flex-wrap:wrap}.perth-hero-index{display:none}.perth-proof{grid-template-columns:1fr 1fr}.perth-prooflead{font-size:8px}.perth-proofitem{font-size:9px;padding:8px 9px}.perth-proofitem svg{width:13px}.perth-intro{padding:72px 0}.perth-introgrid{grid-template-columns:1fr;gap:20px}.perth-intro h2,.perth-sectionhead h2{font-size:42px}.perth-trades{padding:74px 0}.perth-sectionhead{display:block}.perth-sectionhead p{margin-top:18px}.perth-filter{overflow:auto}.perth-filter button{white-space:nowrap}.perth-tradegrid{grid-template-columns:1fr}.perth-trade:nth-child(odd){margin-right:0}.perth-trade:nth-child(even){padding-left:0;border-left:0}.perth-trade{padding:19px 0}.perth-feature{grid-template-columns:1fr}.perth-featureimg{min-height:290px}.perth-featurecopy{padding:44px 24px 51px}.perth-process{padding:75px 0}.perth-process-head{display:block}.perth-process-head h2{font-size:40px}.perth-process-head p{margin-top:18px}.perth-steps{grid-template-columns:1fr 1fr;row-gap:28px}.perth-step{padding:16px 14px 0 0}.perth-step:not(:first-child){padding-left:14px}.perth-step:nth-child(odd){padding-left:0;border-left:0}.perth-step h3{margin-top:16px}.perth-blog{padding:72px 0}.perth-blogtop{display:block}.perth-blogtop h2{font-size:42px}.perth-stories{grid-template-columns:1fr;gap:34px}.perth-storyimg{height:230px}.perth-why{padding:70px 0}.perth-whyrow{grid-template-columns:1fr;gap:27px}.perth-why h2{font-size:40px}.perth-reasons{grid-template-columns:1fr}.perth-contact{padding:72px 0}.perth-contactgrid{grid-template-columns:1fr;gap:35px}.perth-form{padding:23px 19px}.perth-fields{grid-template-columns:1fr}.perth-field.wide{grid-column:auto}.perth-footrow{flex-wrap:wrap}.perth-footlinks{order:3;width:100%;flex-wrap:wrap}.perth-footer{padding:22px 0}.perth-footrow>span{max-width:65%}}
        .perth-page.perth-night{--ink:#f0ede6;--muted:#bbb5aa;--sand:#22231f;--paper:#191a18;--gold:#d2a15e;--line:#49463f;--deep:#292a26;background:var(--paper);color:var(--ink)}
        .perth-night .perth-top{background:#111210}
        .perth-night .perth-nav{border-color:#393a35}
        .perth-night .perth-call{border-color:#514e46;color:#eeeae2}
        .perth-night .perth-menu{color:var(--ink)}
        .perth-night .perth-intro{background:#22231f}
        .perth-night .perth-intro h2 span{color:#d3a45f}
        .perth-night .perth-introcopy,.perth-night .perth-sectionhead p,.perth-night .perth-trade p,.perth-night .perth-step p,.perth-night .perth-story p,.perth-night .perth-why p{color:#b9b4aa}
        .perth-night .perth-trades,.perth-night .perth-blog{background:#191a18}
        .perth-night .perth-filter button{border-color:#4a4841;color:#cbc5ba}
        .perth-night .perth-filter button.active,.perth-night .perth-filter button:hover{background:#d2a15e;color:#191a18;border-color:#d2a15e}
        .perth-night .perth-tradegrid{border-color:#49463f}
        .perth-night .perth-trade{border-color:#49463f}
        .perth-night .perth-trade h3,.perth-night .perth-blogtop h2,.perth-night .perth-story h3,.perth-night .perth-process-head h2,.perth-night .perth-why h2{color:#f0ede6}
        .perth-night .perth-trade svg{color:#b9a98f}
        .perth-night .perth-feature{background:#121311}
        .perth-night .perth-process{background:#242520}
        .perth-night .perth-process-head p{color:#bdb8ae}
        .perth-night .perth-steps,.perth-night .perth-step:not(:first-child){border-color:#4a4840}
        .perth-night .perth-tag{background:#1c1d1a;color:#f0ede6}
        .perth-night .perth-storymeta{color:#d2a15e}
        .perth-night .perth-why{background:#2a2b26}
        .perth-night .perth-reason{border-color:#4b4840;color:#eeeae2}
        .perth-night .perth-contact{background:#171815}
        .perth-night .perth-contactcopy,.perth-night .perth-contactsmeta{color:#c2bdb3}
        .perth-night .perth-form{background:#272823;color:#f0ede6;border:1px solid #45443e}
        .perth-night .perth-form h3{color:#f0ede6}
        .perth-night .perth-field label{color:#c0baaf}
        .perth-night .perth-field input,.perth-night .perth-field select,.perth-night .perth-field textarea{color:#f0ede6;border-color:#5a574e}
        .perth-night .perth-field input::placeholder,.perth-night .perth-field textarea::placeholder{color:#9c988e}
        .perth-night .perth-field select option{background:#272823;color:#f0ede6}
        .perth-night .perth-success p{color:#c2bdb3}
        .perth-night .perth-footer{background:#10110f}
        .perth-night .perth-footlogo{filter:none;opacity:1}
        .perth-night .perth-links.open{background:#191a18}
        .perth-night .perth-backtop{border-color:#615d53}
        @media(max-width:900px){
          .perth-night .perth-top{font-size:8px}
          .perth-night .perth-topright{gap:10px}
          .perth-night .perth-topright span:first-child{display:none}
          .perth-night .perth-nav.drawer-open{z-index:31}
          .perth-night .perth-menu{display:grid;place-items:center;width:44px;height:44px;padding:0}
          .perth-night .perth-quote{height:44px}
          .perth-night .perth-links{position:fixed;top:0;right:0;bottom:0;width:min(86vw,360px);height:100dvh;padding:96px 28px 30px;background:#22231f;box-shadow:-18px 0 52px rgba(0,0,0,.38);border-left:1px solid #4d493f;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;z-index:32;overflow-y:auto;transform:translateX(105%);opacity:0;pointer-events:none;transition:transform .28s ease,opacity .28s ease}
          .perth-night .perth-links.open{transform:translateX(0);opacity:1;pointer-events:auto}
          .perth-night .perth-links a{min-height:56px;display:flex;align-items:center;border-bottom:1px solid #444239;font-size:14px}
          .perth-night .perth-drawer-scrim{position:fixed;inset:0;z-index:30;border:0;background:rgba(8,9,8,.68);cursor:pointer}
          .perth-night .perth-filter button{min-height:44px;padding-inline:16px}
          .perth-night .perth-field input,.perth-night .perth-field select{min-height:44px}
          .perth-night .perth-field textarea{min-height:100px}
          .perth-night .perth-direct a{min-height:44px}
          .perth-night .perth-read{min-height:44px}
          .perth-night .perth-backtop{width:44px;height:44px}
        }
        @media(max-width:680px){
          .perth-night .perth-top{min-height:34px;height:auto;padding:7px 0}
          .perth-night .perth-top .perth-wrap{justify-content:center;text-align:center}
          .perth-night .perth-topright{display:none}
          .perth-night .perth-top span{font-size:7.5px;letter-spacing:.07em}
          .perth-night .perth-navrow{gap:10px}
          .perth-night .perth-logo{width:118px}
          .perth-night .perth-quote{padding:0 12px}
          .perth-night .perth-filter{padding-bottom:4px}
          .perth-night .perth-hero h1{font-size:clamp(42px,13.5vw,54px)}
          .perth-night .perth-herobuttons .perth-textlink{min-height:44px}
          .perth-night .perth-featureimg{min-height:270px}
          .perth-night .perth-stories{grid-template-columns:1fr}
          .perth-night .perth-footlinks a{min-height:44px;display:inline-flex;align-items:center}
        }
      `}</style>
      <div className="perth-top"><div className="perth-wrap"><span>Perth &amp; Western Australia <strong>— Built around your vision</strong></span><div className="perth-topright"><span>Design | Build | Renovation | Supply</span><span>Local team · Complete solutions</span></div></div></div>
      <header className={`perth-nav ${menuOpen ? "drawer-open" : ""}`}><div className="perth-wrap perth-navrow">
        <a href="#home" aria-label="NOVA home"><img className="perth-logo" src="/__mockup/images/nova-logo-dark-transparent.png" alt="NOVA Building Solutions" /></a>
        <nav className={`perth-links ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          <a href="#home" onClick={() => setMenuOpen(false)}>Homepage</a><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#journal" onClick={() => setMenuOpen(false)}>Project Blog</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a>
        </nav>
        <div className="perth-actions"><a className="perth-call" href="tel:0414500006"><Phone size={14} /> Call Yash</a><a className="perth-quote" href="#contact">Request a quote <ArrowRight size={14} /></a><button className="perth-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button></div>
      </div></header>
      {menuOpen && <button className="perth-drawer-scrim" onClick={() => setMenuOpen(false)} aria-label="Close navigation menu" />}
      <section className="perth-hero" id="home"><div className="perth-wrap"><div className="perth-hero-content">
        <div className="perth-kicker">Perth homes, made more yours</div><h1>You dream it.<br/><em>We build it.</em></h1>
        <p>From the first site measure to the final detail, one local team brings your home transformation together — inside, outside, and everything in between.</p>
        <div className="perth-herobuttons"><a className="perth-button" href="#contact">Start your project <ArrowRight size={15}/></a><a className="perth-textlink" href="tel:0426058700"><Phone size={14}/> Harsh · 0426 058 700</a></div>
      </div></div><span className="perth-hero-index">01 — 04 &nbsp; / &nbsp; BUILT IN PERTH</span>
        <div className="perth-hero-bottom"><div className="perth-wrap perth-proof"><div className="perth-prooflead">A better build<br/>starts with a good team.</div><div className="perth-proofitem"><Check size={15}/> Start-to-finish delivery</div><div className="perth-proofitem"><Check size={15}/> Quality, without compromise</div><div className="perth-proofitem"><Check size={15}/> Clear, personal communication</div></div></div>
      </section>
      <section className="perth-intro"><div className="perth-wrap perth-introgrid"><div><div className="perth-eyebrow">More than a builder</div><h2>One team. Every<br/>part of <span>the picture.</span></h2></div><div><p className="perth-introcopy">A kitchen that finally works for your family. A limestone wall that gives the garden its shape. A poolside deck made for long Perth afternoons. NOVA brings the people, materials and know-how together to make the whole project feel simpler.</p><a className="perth-inline" href="#services">Meet your all-in-one team <ArrowRight size={14}/></a></div></div></section>
      <section className="perth-trades" id="services"><div className="perth-wrap"><div className="perth-sectionhead"><div><div className="perth-eyebrow">Ten core trades, one point of contact</div><h2>Good work runs<br/>right through.</h2></div><p>Less coordinating. More care in the details. Choose a trade to see the services that can bring your plans to life.</p></div>
        <div className="perth-filter" role="group" aria-label="Filter services">{["All","Indoor","Outdoor","Structural"].map((item)=><button key={item} className={filter===item?"active":""} onClick={()=>setFilter(item)}>{item==="All"?"All trades":item==="Indoor"?"Inside":item==="Outdoor"?"Outside":item}</button>)}</div>
        <div className="perth-tradegrid">{visibleTrades.map((trade,index)=><article className="perth-trade" key={trade.name}><span className="perth-trade-num">{String(trades.indexOf(trade)+1).padStart(2,"0")}</span><div><h3>{trade.name}</h3><p>{trade.detail}</p></div><ArrowUpRight size={17}/></article>)}</div>
      </div></section>
      <section className="perth-feature"><div className="perth-featureimg" role="img" aria-label="Poolside composite decking beside a limestone retaining wall"></div><div className="perth-featurecopy"><div className="perth-eyebrow">The NOVA difference</div><h2>Thoughtful from<br/>ground to gathering.</h2><p>Our best work is the kind that feels like it always belonged. We look at the full picture — the structure underneath, the finish you touch, and the way you want to live in it.</p><div className="perth-featurelist"><span><Hammer size={14}/> Skilled local trades</span><span><ShieldCheck size={14}/> Materials we trust</span></div><a className="perth-inline" href="#contact" style={{color:"#f4efe6",borderColor:"#b88a4e",alignSelf:"flex-start"}}>Tell us what you're planning <ArrowRight size={14}/></a></div></section>
      <section className="perth-process"><div className="perth-wrap"><div className="perth-process-head"><div><div className="perth-eyebrow">A clear path from here</div><h2>Your project, in<br/>good hands.</h2></div><p>We keep the process personal and practical. You’ll know what’s next, who’s on site, and how each part fits the bigger plan.</p></div><div className="perth-steps">{[
        ["01","Listen & plan","We hear what matters, walk the site and shape a clear scope around your vision and budget."],
        ["02","Quote & prepare","A considered quote, agreed materials and a schedule that gets the moving parts aligned."],
        ["03","Build with care","Your dedicated team coordinates the work and keeps you updated as your home takes shape."],
        ["04","Walk through","We check the details together and make sure the finished work feels right at home."],
      ].map(([n,title,text])=><article className="perth-step" key={n}><span className="perth-stepnum">{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="perth-blog" id="journal"><div className="perth-wrap"><div className="perth-blogtop"><div><div className="perth-eyebrow">From the project journal</div><h2>Made here, in Perth.</h2></div><a className="perth-inline" href="#journal">Explore project stories <ArrowRight size={14}/></a></div>
        <div className="perth-stories">{stories.map((story)=><article className="perth-story" key={story.number}><a href="#contact" aria-label={`Read about ${story.title}`}><div className="perth-storyimg"><img src={story.image} alt={story.type}/><span className="perth-tag">{story.suburb}</span></div><div className="perth-storymeta">PROJECT {story.number} &nbsp; / &nbsp; {story.type.toUpperCase()}</div><h3>{story.title}</h3><p>Thoughtful details. A home that works beautifully.</p><span className="perth-read">Read the story <ArrowRight size={13}/></span></a></article>)}</div>
      </div></section>
      <section className="perth-why"><div className="perth-wrap perth-whyrow"><div><div className="perth-eyebrow">Why NOVA</div><h2>Good people.<br/>Good work.<br/>No loose ends.</h2><p>We care about what you’re building and how it feels to get there. Straight conversations, capable hands and a finish you’ll be proud to come home to.</p></div><div className="perth-reasons">{reasons.map((reason)=><div className="perth-reason" key={reason}><Check size={15}/>{reason}</div>)}</div></div></section>
      <section className="perth-contact" id="contact"><div className="perth-wrap perth-contactgrid"><div><div className="perth-eyebrow">Let's make a start</div><h2>Tell us what<br/>you have in mind.</h2><p className="perth-contactcopy">A quick conversation is a good place to begin. Share a little about your project and our Perth team will be in touch.</p><div className="perth-direct"><a href="tel:0414500006"><Phone size={15}/> Yash <span>0414 500 006</span></a><a href="tel:0426058700"><Phone size={15}/> Harsh <span>0426 058 700</span></a></div><div className="perth-contactsmeta">info@novabuildingsolutions.com.au<br/>www.novabuildingsolutions.com.au<br/>Serving Perth &amp; Western Australia</div></div>
        <div className="perth-form">{sent?<div className="perth-success"><Check size={28}/><h3>Thanks for reaching out.</h3><p>Your project note is with the NOVA team. We’ll be in touch soon to talk through what comes next.</p><button className="perth-inline" onClick={()=>setSent(false)} style={{background:"transparent",border:0,cursor:"pointer",marginTop:10}}>Send another enquiry <ArrowRight size={14}/></button></div>:<form onSubmit={(event)=>{event.preventDefault();setSent(true);}}><h3>Request a quote</h3><div className="perth-fields">
          <div className="perth-field"><label htmlFor="p-name">Name</label><input id="p-name" name="name" placeholder="Your name" required/></div>
          <div className="perth-field"><label htmlFor="p-phone">Phone</label><input id="p-phone" name="phone" type="tel" placeholder="04xx xxx xxx" required/></div>
          <div className="perth-field"><label htmlFor="p-suburb">Suburb</label><input id="p-suburb" name="suburb" placeholder="Where is the project?" required/></div>
          <div className="perth-field"><label htmlFor="p-service">Service needed</label><select id="p-service" name="service" required defaultValue=""><option value="" disabled>Select a service</option>{trades.map((trade)=><option key={trade.name}>{trade.name}</option>)}<option>Multiple trades / full transformation</option></select></div>
          <div className="perth-field wide"><label htmlFor="p-details">Project details</label><textarea id="p-details" name="details" placeholder="What are you dreaming up?" required/></div>
        </div><button className="perth-submit" type="submit">Send project enquiry <ArrowRight size={15}/></button></form>}</div>
      </div></section>
      <footer className="perth-footer"><div className="perth-wrap perth-footrow"><a href="#home"><img className="perth-footlogo" src="/__mockup/images/nova-logo-dark-transparent.png" alt="NOVA Building Solutions"/></a><span>NOVA BUILDING SOLUTIONS PTY LTD &nbsp; · &nbsp; ACN: 702 355 833</span><div className="perth-footlinks"><a href="#services">Services</a><a href="#journal">Project Blog</a><a href="#contact">Contact</a><a href="mailto:info@novabuildingsolutions.com.au">Email NOVA</a></div><a className="perth-backtop" href="#home" aria-label="Back to top"><ArrowDown size={14} style={{transform:"rotate(180deg)"}}/></a></div></footer>
    </main>
  );
}
