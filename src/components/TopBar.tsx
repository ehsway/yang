import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { getData } from '../store/dataStore';
import styles from './TopBar.module.css';

export default function TopBar() {
  const [now, setNow] = useState(dayjs());
  const data = getData().dashboardData;

  useEffect(() => {
    const timer = setInterval(() => setNow(dayjs()), 1000);
    return () => clearInterval(timer);
  }, []);

  const alerts = [
    `⚠️ ${data.equipment[0].name} 距离检验到期仅剩 ${data.equipment[0].daysLeft} 天`,
    `⚠️ 噪声监测点：冲压车间 85dB(A) 超过限值 80dB(A)`,
    `📋 ${data.regulations[0].name} 已实施`,
  ];

  return (
    <div className={styles.topBar}>
      <div className={styles.left}>
        <div className={styles.safeDaysWrap}>
          <span className={styles.safeDaysLabel}>连续安全生产</span>
          <span className={styles.safeDaysNumber}>{data.safeDays}</span>
          <span className={styles.safeDaysUnit}>天</span>
        </div>
        <div className={styles.slogan}>安全第一 · 预防为主 · 综合治理</div>
      </div>

      <div className={styles.center}>
        <div className={styles.title}>EHS 数字展示系统</div>
      </div>

      <div className={styles.right}>
        <div className={styles.datetime}>
          <div className={styles.date}>{now.format('YYYY年MM月DD日')}</div>
          <div className={styles.time}>{now.format('dddd HH:mm:ss')}</div>
        </div>
      </div>

      <div className={styles.alertScroll}>
        <span className={styles.alertIcon}>预警</span>
        <div className={styles.alertContent}>
          <div className={styles.alertTrack}>
            {alerts.map((a, i) => (
              <span key={i} className={styles.alertItem}>{a}</span>
            ))}
            <span className={styles.alertItem}>{alerts[0]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
