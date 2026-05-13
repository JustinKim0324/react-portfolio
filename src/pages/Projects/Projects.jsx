import { useState } from 'react';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { projects } from '../../data/projects';
import styles from './Projects.module.css';

const allTags = ['전체', ...Array.from(new Set(projects.flatMap(p => p.tags)))];

export function Projects() {
  const [active, setActive] = useState('전체');

  const filtered = active === '전체'
    ? projects
    : projects.filter(p => p.tags.includes(active));

  return (
    <main className={styles.main}>
      <div className="container">
        <section className="section">
          <p className="section-subtitle">Projects</p>
          <h1 className="section-title">프로젝트</h1>
          <p className={styles.desc}>
            다양한 기술 스택으로 직접 설계하고 구현한 프로젝트들입니다.
          </p>

          <div className={styles.filters} role="group" aria-label="기술 필터">
            {allTags.map(tag => (
              <button
                key={tag}
                className={`${styles.filter} ${active === tag ? styles.filterActive : ''}`}
                onClick={() => setActive(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          <p className={styles.count}>
            {filtered.length}개 프로젝트
          </p>

          <div className={styles.grid}>
            {filtered.map(project => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
