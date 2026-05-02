import { getData } from '../store/dataStore';
import styles from './RightPanel.module.css';

function getColor(days: number) {
  if (days >= 60) return { bar: styles.colorGreen, text: styles.textGreen };
  if (days >= 30) return { bar: styles.colorYellow, text: styles.textYellow };
  if (days >= 7) return { bar: styles.colorOrange, text: styles.textOrange };
  return { bar: styles.colorRed, text: styles.textRed };
}

export default function RightPanel() {
  const data = getData().dashboardData;
  const maxDays = Math.max(...data.equipment.map((e) => e.daysLeft), 365);

  return (
    <div className={styles.panel}>
      <div className={styles.card}>
        <div className={styles.cardTitle}>特种设备定检倒计时</div>
        {data.equipment.map((eq, i) => {
          const colors = getColor(eq.daysLeft);
          return (
            <div key={i} className={styles.equipItem}>
              <div className={styles.equipHeader}>
                <span className={styles.equipName}>{eq.name}</span>
                <span className={`${styles.equipDays} ${colors.text}`}>{eq.daysLeft}天</span>
              </div>
              <div className={styles.equipBar}>
                <div className={`${styles.equipBarFill} ${colors.bar}`} style={{ width: `${(eq.daysLeft / maxDays) * 100}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>今日作业</div>
        {data.todayWorks.map((w, i) => (
          <div key={i} className={styles.workItem}>
            <div className={styles.workRow}>
              <span className={styles.workType}>{w.type}</span>
              <span>{w.area}</span>
            </div>
            <div className={styles.workRow}>
              <span>监护人: {w.supervisor}</span>
              <span>{w.start} - {w.end}</span>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>文件公告</div>
        {data.files.map((f, i) => (
          <div key={i} className={styles.fileItem}>
            <span className={styles.fileTitle}>{f.title}</span>
            <span className={styles.fileTag}>{f.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
