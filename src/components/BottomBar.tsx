import { Link } from 'react-router-dom';
import { getData } from '../store/dataStore';
import styles from './BottomBar.module.css';

const navItems = [
  { to: '/certificates', icon: '📄', label: '体系证书' },
  { to: '/occupational-health', icon: '🛡️', label: '职业病防护' },
  { to: '/injury-management', icon: '⚠️', label: '工伤管理' },
  { to: '/external-inspections', icon: '🔍', label: '涉外检查' },
];

export default function BottomBar() {
  const data = getData().dashboardData;
  const s = data.bottomStats;

  return (
    <div className={styles.bottomBar}>
      <div className={styles.navRow}>
        {navItems.map((item) => (
          <Link key={item.to} to={item.to} className={styles.navBtn}>
            <span className={styles.navBtnIcon}>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>
      <div className={styles.statsRow}>
        <div className={styles.statItem}>安全培训 <strong>{s.training}</strong> 人次</div>
        <div className={styles.statItem}>隐患排查 <strong>{s.hazards}</strong> 项</div>
        <div className={styles.statItem}>整改率 <strong>{s.rectificationRate}%</strong></div>
        <div className={styles.statItem}>急救箱 <strong>{s.firstAidBoxes}</strong> 个</div>
        <div className={styles.statItem}>重大风险 <strong>{data.riskLevels.major}</strong> 处</div>
        <div className={styles.statItem}>未结案检查 <strong>2</strong> 项</div>
      </div>
    </div>
  );
}
