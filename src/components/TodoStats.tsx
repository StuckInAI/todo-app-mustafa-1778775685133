import styles from './TodoStats.module.css';

type TodoStatsProps = {
  activeCount: number;
  completedCount: number;
};

export default function TodoStats({ activeCount, completedCount }: TodoStatsProps) {
  const total = activeCount + completedCount;
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  return (
    <div className={styles.stats}>
      <div className={styles.statItem}>
        <span className={styles.statValue}>{total}</span>
        <span className={styles.statLabel}>Total</span>
      </div>
      <div className={styles.statItem}>
        <span className={styles.statValue}>{activeCount}</span>
        <span className={styles.statLabel}>Active</span>
      </div>
      <div className={styles.statItem}>
        <span className={styles.statValue}>{completedCount}</span>
        <span className={styles.statLabel}>Done</span>
      </div>
      <div className={styles.progressWrap}>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className={styles.progressLabel}>{percent}% complete</span>
      </div>
    </div>
  );
}
