import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { categories, getCategory } from '../../content/categories';
import { filters, projectsIn } from '../../content/projects';
import type { ProjectKind } from '../../content/projects';
import PageMeta from '../../components/layout/PageMeta';
import PageShell from '../../components/layout/PageShell';
import FilterPills from '../../components/work/FilterPills';
import FolderCard from '../../components/work/FolderCard';
import NotFound from '../NotFound';
import styles from './Work.module.css';

type FilterKey = 'all' | ProjectKind;

export default function Work() {
  const { category: slug } = useParams();
  const category = getCategory(slug);
  const [filter, setFilter] = useState<FilterKey>('all');

  const all = useMemo(() => (category ? projectsIn(category.slug) : []), [category]);

  if (!category) return <NotFound />;

  // Only offer filters that have something behind them.
  const options = filters
    .map((f) => ({ ...f, count: f.key === 'all' ? all.length : all.filter((p) => p.kind === f.key).length }))
    .filter((f) => f.count > 0);
  // A filter picked in another folder may not exist here; fall back to All.
  const active: FilterKey = options.some((o) => o.key === filter) ? filter : 'all';
  const shown = active === 'all' ? all : all.filter((p) => p.kind === active);
  const others = categories.filter((c) => c.slug !== category.slug);

  return (
    <PageShell>
      <PageMeta title={`${category.short} projects`} description={`Projects from the ${category.short} folder — ${category.intro}`} />
      <div className={styles.intro}>
        <div className={styles.introText}>
          <Link to="/#work" className={styles.crumb}>
            ← ALL FOLDERS / {category.number} {category.label}
          </Link>
          <h1 className={styles.title}>
            Projects <em>tucked</em> inside
            <br />
            my {category.short} folder
          </h1>
        </div>
        <p className={styles.lead}>{category.intro}</p>
      </div>

      <FilterPills options={options} value={active} onChange={setFilter} />

      <motion.div layout className={styles.grid}>
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <FolderCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <nav className={styles.others} aria-label="Other folders">
        <span className={styles.othersLabel}>OTHER FOLDERS</span>
        <div className={styles.tabs}>
          {others.map((c) => (
            <Link key={c.slug} to={`/work/${c.slug}`} className={styles.tab} style={{ backgroundColor: c.color }}>
              {c.number} — {c.label}
            </Link>
          ))}
          <Link to="/cv" className={`${styles.tab} ${styles.tabDark}`}>04 — CV</Link>
        </div>
      </nav>
    </PageShell>
  );
}
