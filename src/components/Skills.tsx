import { courses, skills } from "../data/profile";

export default function Skills() {
  return (
    <section id="skills" className="section shell" aria-labelledby="skills-heading" tabIndex={-1}>
      <div className="section-heading"><h2 id="skills-heading">Coursework & skills</h2>
        <p>I’ve completed the first three courses of the DeepLearning.AI Deep Learning Specialization. I’m now studying convolutional neural networks.</p>
      </div>
      <div className="learning-grid">
        <div><h3 className="subheading">Deep Learning Specialization</h3>
          <ul className="course-list">
            {courses.map((course) => (
              <li key={course.name}><span className="course-marker" aria-hidden="true" />
                <div><a className="course-link" href={course.certificate} target="_blank" rel="noopener noreferrer"
                  aria-label={course.name + " certificate"}>{course.name}</a>
                  <p className="meta">Completed · {course.date}</p></div>
              </li>
            ))}
            <li><span className="course-marker in-progress" aria-hidden="true" /><div><strong>Convolutional Neural Networks</strong><p className="meta">In progress</p></div></li>
          </ul>
          <p className="secondary-course">I’m also working toward the Meta Front-End Developer certificate on Coursera.</p>
        </div>
        <div className="toolbox"><h3 className="subheading">Tools I work with</h3>
          <dl>{skills.map(({ title, detail }) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
