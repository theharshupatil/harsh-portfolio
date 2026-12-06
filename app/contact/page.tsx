import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Harshvardhan Patil.",
};

const links = [
  { label: "Email", href: `mailto:${profile.email}`, text: profile.email },
  { label: "LinkedIn", href: profile.linkedin, text: profile.linkedinLabel },
  { label: "GitHub", href: profile.github, text: profile.githubLabel },
];

export default function ContactPage() {
  return (
    <main className="page-shell contact-page">
      <PageIntro eyebrow="07 / CONTACT" title="Good questions welcome.">
        Internships, research, FPGA or silicon work, or a collaboration that
        crosses those lines — I&apos;d be glad to hear from you.
      </PageIntro>

      <section aria-labelledby="contact-title" className="contact-block">
        <p className="eyebrow">The fastest way</p>
        <h2 id="contact-title">Write to me.</h2>
        <p>Email is best. I usually reply within a day or two.</p>
        <div className="contact-links">
          {links.map((link) => (
            <div key={link.label}>
              <p className="eyebrow">{link.label}</p>
              <a
                className="contact-link"
                href={link.href}
                rel={link.label === "Email" ? undefined : "noreferrer"}
                target={link.label === "Email" ? undefined : "_blank"}
              >
                {link.text} <span aria-hidden="true">↗</span>
              </a>
            </div>
          ))}
        </div>
      </section>
      <p className="contact-signoff">Until then, keep following the signal.</p>
    </main>
  );
}
