import { Link } from 'react-router-dom';
import { getData } from '../store/dataStore';
import styles from './SubPage.module.css';

export default function ExternalInspections() {
  const inspections = getData().inspections;
  const total = inspections.length;
  const unclosed = inspections.filter((i) => !i.closed).length;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <Link to="/" className={styles.backBtn}>← 返回主页</Link>
        <div className={styles.pageTitle}>涉外检查记录</div>
      </div>
      <div className={styles.content}>
        <div className={styles.statsRow}>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>{total}</div>
            <div className={styles.statLabel}>总检查次数</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>{unclosed}</div>
            <div className={styles.statLabel}>未结案</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>{total - unclosed}</div>
            <div className={styles.statLabel}>已结案</div>
          </div>
        </div>

        <div className={styles.card}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>检查单位</th>
                <th>检查人员</th>
                <th>检查内容</th>
                <th>检查结果</th>
                <th>检查日期</th>
                <th>是否结案</th>
              </tr>
            </thead>
            <tbody>
              {inspections.map((ins) => (
                <tr key={ins.id}>
                  <td>{ins.unit}</td>
                  <td>{ins.inspectors}</td>
                  <td>{ins.content}</td>
                  <td>{ins.result}</td>
                  <td>{ins.date}</td>
                  <td>
                    {ins.closed ? (
                      <span className={`${styles.badge} ${styles.badgeGreen}`}>✓ 已结案</span>
                    ) : (
                      <span className={`${styles.badge} ${styles.badgeRed}`}>⚡ 未结案</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
