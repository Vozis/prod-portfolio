import parse from 'html-react-parser';
import { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useRouter } from 'next/router';

import ArrowIcon from '@/components/ui/ArrowIcon';
import ProjectVisual, {
  ProjectGallery,
} from '@/components/screens/project/ProjectVisual';
import GameCovers from '@/components/screens/project/GameCovers';

import LinkButton from '@/ui/button/LinkButton';

import { IProjectItem } from '@/shared/types/projects.interface';

import { ProjectCase, projectCases } from '@/store/project-cases.data';
import { ProjectDetails, projectDetails } from '@/store/project-details.data';
import { projectsData } from '@/store/projects.data';

import Meta from '@/utils/meta/Meta';
import { onlyText } from '@/utils/text/clearText';

import styles from './project.module.scss';
import { englishCases } from '@/content/projects/en/cases';
import { englishDetails } from '@/content/projects/en/details';
import { translateProject } from '@/content/projects/en/overview';
import { projectSeo } from '@/content/projects/seo';

interface ProjectPageProps {
  project: IProjectItem;
  nextProject: Pick<IProjectItem, 'title' | 'slug'>;
  details: ProjectDetails;
  cases: ProjectCase[];
}

const ProjectPage: NextPage<ProjectPageProps> = ({
  project,
  nextProject,
  details,
  cases,
}) => {
  const t = useTranslations('projects');
  const en = useRouter().locale === 'en';
  const seo = projectSeo[project.slug]?.[en ? 'en' : 'ru'];

  return (
    <Meta
      title={seo?.title || project.title}
      description={seo?.description || onlyText(project.shortDescription)}
    >
      <article className={styles.project}>
        <Link className={styles.back} href="/projects">
          <ArrowIcon direction="left" /> {t('back')}
        </Link>
        <header className={styles.header}>
          <p className={styles.kicker}>{project.category}</p>
          <h1>
            {project.title}
            <span>.</span>
          </h1>
          <div className={styles.intro}>{parse(project.shortDescription)}</div>
          {project.slug === 'igaming' && (
            <div className={styles.igamingSummary}>
              <p>{t('contribution')}</p>
              <div>{t('summary')}</div>
              <small>{t('site')}</small>
            </div>
          )}
        </header>

        <ProjectGallery slug={project.slug} en={en} />

        {project.slug === 'igaming' && (
          <div className={styles.visual}>
            <div className={styles.gameArt}>
              <div className={styles.artIntro}>
                <span>iGaming</span>
                <strong>
                  {en
                    ? 'Platform, games and integrations'
                    : 'Платформа, игры и интеграции'}
                </strong>
                <p>
                  {en
                    ? 'Full-stack development, architecture and service evolution'
                    : 'Full-stack разработка, архитектура и развитие сервисов'}
                </p>
              </div>
              <GameCovers />
            </div>
          </div>
        )}

        {cases.length > 0 && project.slug !== 'igaming' && (
          <div className={styles.cases}>
            <h2>{t('cases')}</h2>
            {cases.map((item, index) => (
              <section key={item.title} className={styles.case}>
                <h3>{item.title}</h3>
                <div className={styles.caseCopy}>
                  <div>
                    <h4>{t('task')}</h4>
                    <p>{item.task}</p>
                  </div>
                  <div>
                    <h4>{t('solution')}</h4>
                    <p>{item.solution}</p>
                  </div>
                </div>
                {project.slug === 'recom' && index === 0 && (
                  <ProjectVisual name="recom-documents" en={en} />
                )}
                <figure className={styles.flow}>
                  <figcaption>{item.flowLabel}</figcaption>
                  <ol>
                    {item.flow.map(step => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </figure>
              </section>
            ))}
          </div>
        )}

        <div className={styles.body}>
          <div className={styles.description}>
            {details.sections.map((section, sectionIndex) => (
              <section className={styles.section} key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {project.slug === 'igaming' && sectionIndex === 6 && (
                  <ProjectVisual name="igaming-module" en={en} />
                )}
                {project.slug === 'igaming' &&
                  cases
                    .filter(
                      (_, caseIndex) =>
                        (sectionIndex === 3 && caseIndex === 0) ||
                        (sectionIndex === 1 && caseIndex === 1) ||
                        (sectionIndex === 6 && caseIndex === 2),
                    )
                    .map(item => (
                      <figure className={styles.flow} key={item.title}>
                        <figcaption>{item.flowLabel}</figcaption>
                        <ol>
                          {item.flow.map(step => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </figure>
                    ))}
              </section>
            ))}
          </div>

          <aside className={styles.details}>
            {details.role && (
              <div>
                <h2>{t('role')}</h2>
                <p>{details.role}</p>
              </div>
            )}
            <div>
              <h2>{t('tech')}</h2>
              <ul className={styles.tags}>
                {details.technologies.map(technology => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
            {project.links.length > 0 && (
              <div>
                <h2>{t('links')}</h2>
                <div className={styles.links}>
                  {project.links.map(link => (
                    <LinkButton key={link.url} link={link} />
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        <Link href={`/projects/${nextProject.slug}`} className={styles.next}>
          <span>{t('next')}</span>
          <strong>
            {nextProject.title} <span aria-hidden="true"><ArrowIcon direction="right" /></span>
          </strong>
        </Link>
      </article>
    </Meta>
  );
};

export const getStaticPaths: GetStaticPaths = async ({ locales = ['ru'] }) => ({
  paths: projectsData.flatMap(project =>
    locales.map(locale => ({ params: { slug: project.slug }, locale })),
  ),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ProjectPageProps> = async ({
  params,
  locale,
}) => {
  const index = projectsData.findIndex(
    project => project.slug === params?.slug,
  );
  if (index === -1) return { notFound: true };
  const project =
    locale === 'en'
      ? translateProject(projectsData[index])
      : projectsData[index];
  const nextOriginal = projectsData[(index + 1) % projectsData.length];
  const next = locale === 'en' ? translateProject(nextOriginal) : nextOriginal;
  const details =
    locale === 'en'
      ? { ...projectDetails[project.slug], ...englishDetails[project.slug] }
      : projectDetails[project.slug];
  const cases =
    locale === 'en'
      ? englishCases[project.slug] || []
      : projectCases[project.slug] || [];
  return {
    props: {
      project,
      details,
      cases,
      nextProject: { title: next.title, slug: next.slug },
    },
  };
};

export default ProjectPage;
