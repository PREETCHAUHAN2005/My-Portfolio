import { useState } from "react";
import { Link } from "react-router-dom";
import { Aperture, ArrowUpRight, BookOpen, ChevronDown, MapPin } from "lucide-react";
import { classifier, classifierTest } from "../data/projects";
import { profile } from "../data/profile";
import PixelLens from "./PixelLens";

function TestResults() {
  const [selected, setSelected] = useState(0);
  const model = classifierTest.models[selected];
  const { size } = classifierTest;
  const best = classifierTest.models[0];

  return (
    <details className="test-results">
      <summary>
        <span><strong>{best.correct / size * 100}%</strong> held-out accuracy</span>
        <span className="compare-cue">Compare models <ChevronDown size={15} aria-hidden="true" /></span>
      </summary>
      <div className="test-interior">
        <div className="model-switch" role="group" aria-label="Compare classifier models">
          {classifierTest.models.map((item, index) => (
            <button key={item.label} type="button" aria-pressed={selected === index}
              onClick={() => setSelected(index)}>{item.label}</button>
          ))}
        </div>
        <div className="evaluation-plot">
          <div className="score" aria-live="polite" aria-atomic="true">
            <span className="sr-only">{model.name}. </span>
            <strong>{model.correct / size * 100}<span>%</span></strong>
            <span>Held-out test accuracy</span>
            <small>{model.correct} of {size} images correct</small>
          </div>
          <div className="sample-grid" aria-hidden="true">
            {Array.from({ length: size }, (_, index) =>
              <i key={index} className={index < model.correct ? "correct" : "missed"} />)}
          </div>
        </div>
        <div className="plot-legend" aria-hidden="true">
          <span><i className="correct" />Correct</span><span><i className="missed" />Incorrect</span>
        </div>
        <p className="figure-note">One square per test image, grouped by outcome. Both models saw the same test set.</p>
      </div>
    </details>
  );
}

export default function Hero() {
  return (
    <section className="hero shell" aria-labelledby="intro-title">
      <div className="hero-copy">
        <p className="availability"><span aria-hidden="true" />Open to machine learning internships</p>
        <h1 id="intro-title">Preet <em>Chauhan.</em></h1>
        <p className="hero-intro">I build neural networks from scratch and design prompts that give reviewers evidence they can check.</p>
        <p className="hero-experience">At <Link to="/#about">Xproguard</Link>, I researched deepfake detection and tuned hyperparameters on the team’s XproAI model.</p>
        <div className="actions">
          <Link className="button primary" to={"/work/" + classifier.slug}>Read the classifier case study <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <a className="text-link" href={classifier.source.href} target="_blank" rel="noopener noreferrer">
            <BookOpen size={17} aria-hidden="true" />Kaggle notebook
          </a>
        </div>
        <p className="byline"><MapPin size={15} aria-hidden="true" />{profile.location} <span aria-hidden="true">·</span> Computer science undergraduate</p>
      </div>
      <figure className="vision-lab" aria-labelledby="lab-title">
        <figcaption className="vision-caption">
          <span className="lens-icon" aria-hidden="true"><Aperture size={25} strokeWidth={1.6} /></span>
          <div><p className="kicker">Computer vision · NumPy</p><h2 id="lab-title">Inside the classifier</h2></div>
        </figcaption>
        <PixelLens />
        <TestResults />
        <p className="lab-footnote">The photo illustrates preprocessing. The scores come from my notebook’s separate 50-image test set.</p>
      </figure>
    </section>
  );
}
