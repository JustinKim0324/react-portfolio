import { Link } from 'react-router-dom';
import styles from './Home.module.css';

export function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={`${styles.heroInner} container`}>
          <div className={styles.badge}>👋 안녕하세요</div>
          <h1 className={styles.heading}>
            저는 <span className={styles.accent}>프론트엔드</span><br />
            개발자입니다
          </h1>
          <p className={styles.sub}>
            React와 TypeScript로 아름답고 빠른 웹 경험을 만듭니다.<br />
            사용자 중심의 인터페이스 설계를 좋아합니다.
          </p>
          <div className={styles.cta}>
            <Link to="/projects" className={styles.btnPrimary}>
              프로젝트 보기
            </Link>
            <Link to="/contact" className={styles.btnOutline}>
              연락하기
            </Link>
          </div>

          <div className={styles.stack}>
            {['React', 'TypeScript', 'Node.js', 'Next.js', 'Figma'].map(tech => (
              <span key={tech} className={styles.pill}>{tech}</span>
            ))}
          </div>
        </div>

        <div className={styles.blob} aria-hidden />
      </section>

      <section className={`${styles.stats} container`}>
        {[
          { value: '3+', label: '년 경력' },
          { value: '20+', label: '완성 프로젝트' },
          { value: '10+', label: '협업 클라이언트' },
        ].map(({ value, label }) => (
          <div key={label} className={styles.statCard}>
            <span className={styles.statValue}>{value}</span>
            <span className={styles.statLabel}>{label}</span>
          </div>
        ))}
      </section>
    </main>
  );
}
