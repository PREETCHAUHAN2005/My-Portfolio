import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, MapPin } from "lucide-react";
import { classifier, classifierTest } from "../data/projects";
import { profile } from "../data/profile";

function EvaluationFigure() {
  const [selected, setSelected] = useState(0);
  const model = classifierTest.models[selected];
  const { size } = classifierTest;

  return (
    <figure className="evaluation" aria-labelledby="evaluation-title">
      <figcaption>
        <span className="kicker">Featured experiment</span>
        <h2 id="evaluation-title">{classifier.title}</h2>
        <p>Dense neural networks built with NumPy</p>
      </figcaption>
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
    </figure>
  );
}

export default function Hero() {
  return (
    <section className="hero shell" aria-labelledby="intro-title">
      <div className="hero-copy">
        <p className="availability"><span aria-hidden="true" />Open to machine learning internships</p>
        <h1 id="intro-title">Preet <em>Chauhan.</em></h1>
        <p className="hero-intro">I build neural networks from scratch and design prompts that give reviewers evidence they can check.</p>
        <p className="byline"><MapPin size={16} aria-hidden="true" />{profile.location}
          <span aria-hidden="true">·</span> Computer science undergraduate</p>
        <div className="actions">
          <Link className="button primary" to={"/work/" + classifier.slug}>Read the classifier case study</Link>
          <a className="text-link" href={classifier.source.href} target="_blank" rel="noopener noreferrer">
            <BookOpen size={17} aria-hidden="true" />Kaggle notebook
          </a>
        </div>
      </div>
      <EvaluationFigure />
    </section>
  );
}
