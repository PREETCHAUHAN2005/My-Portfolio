import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="section shell experience" aria-labelledby="experience-heading" tabIndex={-1}>
      <div className="section-heading">
        <h2 id="experience-heading">Experience & education</h2>
        <img className="portrait" src="/portrait.jpg" width="88" height="88" loading="lazy" alt="Preet Chauhan" />
      </div>
      <div className="experience-row">
        <p className="timeline-label"><BriefcaseBusiness aria-hidden="true" size={19} />Mar – Sep 2026</p>
        <div><h3>Full Stack AI Developer Intern</h3>
          <p className="organization">Total Xproguard Private Limited</p>
          <p>I contributed to XproAI’s deepfake detector for images, video, text and audio. I researched deep learning approaches and tuned hyperparameters on the team’s model.</p>
          <p>I also shipped full-stack features for XproAI, XproKey and the company website.</p>
        </div>
      </div>
      <div className="experience-row">
        <p className="timeline-label"><GraduationCap aria-hidden="true" size={20} />2024 – 2028 (expected)</p>
        <div><h3>B.Tech in Computer Science and Engineering</h3>
          <p className="organization">ABES Engineering College · Ghaziabad</p>
          <p>CGPA 8.6/10. First runner-up at AI Hack Matrix, Chandigarh University, in February 2026.</p>
        </div>
      </div>
      <a className="quiet-link" href={profile.resume} target="_blank" rel="noopener noreferrer">Read my full résumé</a>
    </section>
  );
}
