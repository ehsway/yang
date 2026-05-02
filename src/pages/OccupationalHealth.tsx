import { Link } from 'react-router-dom';
import { getData } from '../store/dataStore';
import styles from './SubPage.module.css';

export default function OccupationalHealth() {
  const data = getData().occupationalHealth;
  const totalWorkers = data.positions.reduce((s, p) => s + p.workerCount, 0);
  const hazardTypes = new Set(data.positions.flatMap((p) => p.hazardFactors.split('、'))).size;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <Link to="/" className={styles.backBtn}>← 返回主页</Link>
        <div className={styles.pageTitle}>职业病防护岗位清单</div>
      </div>
      <div className={styles.content}>
        <div className={styles.statsRow}>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>{data.positions.length}</div>
            <div className={styles.statLabel}>涉害岗位数</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>{hazardTypes}</div>
            <div className={styles.statLabel}>危害因素种类</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>{totalWorkers}</div>
            <div className={styles.statLabel}>总作业人数</div>
          </div>
        </div>

        <div className={styles.card}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>岗位名称</th>
                <th>职业病危害因素</th>
                <th>作业人数</th>
              </tr>
            </thead>
            <tbody>
              {data.positions.map((p, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{p.position}</td>
                  <td>{p.hazardFactors}</td>
                  <td>{p.workerCount} 人</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
