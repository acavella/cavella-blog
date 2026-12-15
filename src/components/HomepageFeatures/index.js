import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const FeatureList = [
  {
    number: '01',
    title: 'Projects',
    description: 'Security research, infrastructure, and tools from the lab.',
    to: '/docs/intro',
    label: 'Browse projects',
  },
  {
    number: '02',
    title: 'Field notes',
    description: 'Writing on technology, systems, and things learned along the way.',
    to: '/blog',
    label: 'Read recent posts',
  },
  {
    number: '03',
    title: 'Open source',
    description: 'Small utilities, configuration, and experiments shared on GitHub.',
    href: 'https://github.com/acavella',
    label: 'Visit GitHub',
  },
];

function Feature({number, title, description, to, href, label}) {
  const linkProps = to ? {to} : {href};
  return (
    <article className={clsx(styles.featureCard)}>
      <p className={styles.featureNumber}>{number}</p>
      <h2 className={styles.featureTitle}>{title}</h2>
      <p className={styles.featureDescription}>{description}</p>
      <Link className={styles.featureLink} {...linkProps}>
        {label} <span aria-hidden="true">-&gt;</span>
      </Link>
    </article>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.featuresGrid}>
          {FeatureList.map((feature) => (
            <Feature key={feature.number} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
