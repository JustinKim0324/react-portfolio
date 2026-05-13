import styles from './About.module.css';

const skills = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Vue.js', 'CSS/SCSS', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'NestJS', 'REST API', 'GraphQL'] },
  { category: 'Database', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Supabase'] },
  { category: 'DevOps / Tools', items: ['Git', 'Docker', 'GitHub Actions', 'Vercel', 'Figma'] },
];

const timeline = [
  { year: '2024 – 현재', role: '프론트엔드 개발자', company: 'Awesome Corp', desc: 'React 기반 SaaS 플랫폼 개발 및 성능 최적화' },
  { year: '2022 – 2024', role: '풀스택 개발자', company: 'Startup XYZ', desc: 'Node.js + React 풀스택 서비스 설계·구현' },
  { year: '2020 – 2022', role: '주니어 개발자', company: 'Agency ABC', desc: '다양한 클라이언트 웹사이트 퍼블리싱 및 개발' },
];

export function About() {
  return (
    <main className={styles.main}>
      <div className="container">
        <section className={`section ${styles.intro}`}>
          <div className={styles.textBlock}>
            <p className="section-subtitle">About Me</p>
            <h1 className="section-title">안녕하세요, 저는<br /><span className="accent">웹 개발자</span>입니다</h1>
            <p className={styles.bio}>
              사용자 경험을 최우선으로 생각하는 프론트엔드 개발자입니다.
              깔끔한 코드와 직관적인 인터페이스를 만드는 데 열정이 있으며,
              새로운 기술 학습과 문제 해결을 즐깁니다.
            </p>
            <p className={styles.bio}>
              3년간 스타트업부터 에이전시까지 다양한 환경에서 일하며
              협업과 커뮤니케이션의 중요성을 깨달았습니다.
              사이드 프로젝트로 오픈소스에 기여하는 것도 좋아합니다.
            </p>
            <a href="/resume.pdf" className={styles.resumeBtn} download>
              이력서 다운로드
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </a>
          </div>

          <div className={styles.profileWrap}>
            <div className={styles.profileImg}>
              <span>👨‍💻</span>
            </div>
          </div>
        </section>

        <section className="section">
          <p className="section-subtitle">Skills</p>
          <h2 className="section-title">기술 스택</h2>
          <div className={styles.skillsGrid}>
            {skills.map(({ category, items }) => (
              <div key={category} className={styles.skillCard}>
                <h3 className={styles.skillCategory}>{category}</h3>
                <ul className={styles.skillList}>
                  {items.map(item => (
                    <li key={item} className={styles.skillItem}>
                      <span className={styles.dot} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <p className="section-subtitle">Experience</p>
          <h2 className="section-title">경력</h2>
          <div className={styles.timeline}>
            {timeline.map(({ year, role, company, desc }) => (
              <div key={year} className={styles.timelineItem}>
                <div className={styles.timelineLeft}>
                  <span className={styles.year}>{year}</span>
                </div>
                <div className={styles.timelineDot} />
                <div className={styles.timelineRight}>
                  <h3 className={styles.role}>{role}</h3>
                  <span className={styles.company}>{company}</span>
                  <p className={styles.timelineDesc}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
