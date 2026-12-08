import Clock from "@/components/Clock";
import { profile } from "@/lib/profile";

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <p className="label" data-reveal>
        (Contact)
      </p>
      <h2 className="contact-head" data-reveal>
        Let&apos;s build <em>something</em> fast.
      </h2>
      <a className="contact-mail" data-reveal href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="contact-grid" data-reveal>
        <div>
          <p className="label">Elsewhere</p>
          <a href={profile.github} rel="noreferrer" target="_blank">
            GitHub
          </a>
          <a href={profile.linkedin} rel="noreferrer" target="_blank">
            LinkedIn
          </a>
        </div>
        <div>
          <p className="label">Paper</p>
          <a href="/Harshvardhan-Patil-Resume.pdf" rel="noreferrer" target="_blank">
            Résumé, 1 page
          </a>
          <a href="/Harshvardhan-Patil-CV.pdf" rel="noreferrer" target="_blank">
            Full CV, 2 pages
          </a>
        </div>
        <div>
          <p className="label">Status</p>
          <span>Open to Summer 2027 internships</span>
          <span>FPGA, digital, silicon, research</span>
        </div>
        <div>
          <p className="label">Local time</p>
          <span>
            Mumbai, <Clock /> IST
          </span>
        </div>
      </div>
      <div className="contact-base">
        <span>© 2026 Harshvardhan Patil</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
