import Link from "next/link";
import { categories, projects } from "@/lib/projects";

const ordered = categories.flatMap((category) =>
  projects.filter((project) => project.category === category)
);
const numberOf = new Map(
  ordered.map((project, i) => [project.slug, String(i + 1).padStart(2, "0")])
);

export default function Projects() {

  return (
    <div className="project-groups">
      <nav aria-label="Project categories" className="category-nav">
        {categories.map((category) => (
          <a href={`#${slugify(category)}`} key={category}>
            {category}
          </a>
        ))}
      </nav>

      {categories.map((category) => {
        const items = projects.filter((project) => project.category === category);
        if (items.length === 0) return null;

        return (
          <section aria-labelledby={slugify(category)} className="project-group" key={category}>
            <h2 className="group-title" id={slugify(category)}>
              {category}
              <span>{String(items.length).padStart(2, "0")}</span>
            </h2>
            <div className="project-list">
              {items.map((project) => (
                  <article className="project-row" key={project.slug}>
                    <span className="project-number">{numberOf.get(project.slug)}</span>
                    <div className="project-copy">
                      <p className="eyebrow">
                        {project.period}
                        {project.status ? ` · ${project.status}` : ""}
                      </p>
                      <h3>
                        <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                      </h3>
                      <p>{project.summary}</p>
                      <p className="project-context">{project.context}</p>
                      <ul aria-label={`${project.title} technologies`} className="tag-list">
                        {project.technologies.slice(0, 6).map((technology) => (
                          <li key={technology}>{technology}</li>
                        ))}
                      </ul>
                    </div>
                    <Link className="project-open" href={`/projects/${project.slug}`}>
                      Case study <span aria-hidden="true">↗</span>
                    </Link>
                  </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
