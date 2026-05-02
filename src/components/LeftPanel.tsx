import ReactEChartsCore from 'echarts-for-react';
import { getData } from '../store/dataStore';
import styles from './LeftPanel.module.css';

export default function LeftPanel() {
  const data = getData().dashboardData;

  const gaugeOption = {
    series: [{
      type: 'gauge',
      center: ['50%', '65%'],
      radius: '80%',
      startAngle: 220,
      endAngle: -40,
      min: 0,
      max: data.envGauge.max,
      splitNumber: 5,
      progress: {
        show: true, width: 8,
        itemStyle: {
          color: {
            type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
            colorStops: [
              { offset: 0, color: '#00e676' },
              { offset: 0.75, color: '#ffab00' },
              { offset: 1, color: '#ff1744' },
            ],
          },
        },
      },
      axisLine: {
        lineStyle: {
          width: 8,
          color: [
            [data.envGauge.warn / data.envGauge.max, 'rgba(0,230,118,0.3)'],
            [1, 'rgba(255,23,68,0.3)'],
          ],
        },
      },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { show: false },
      detail: {
        fontSize: 18,
        fontWeight: 700,
        color: '#e0e6ed',
        formatter: `{value} ${data.envGauge.unit}`,
        offsetCenter: [0, '40%'],
      },
      title: { offsetCenter: [0, '65%'], fontSize: 11, color: '#8899aa' },
      data: [{ value: data.envGauge.value, name: data.envGauge.name }],
    }],
  };

  return (
    <div className={styles.panel}>
      <div className={styles.card}>
        <div className={styles.cardTitle}>风险分级</div>
        <div className={styles.riskGrid}>
          {[
            { label: '重大风险', count: data.riskLevels.major, cls: styles.major },
            { label: '较大风险', count: data.riskLevels.large, cls: styles.large },
            { label: '一般风险', count: data.riskLevels.general, cls: styles.general },
            { label: '低风险', count: data.riskLevels.low, cls: styles.low },
          ].map((r) => (
            <div key={r.label} className={styles.riskItem}>
              <div className={`${styles.riskCount} ${r.cls}`}>{r.count}</div>
              <div className={styles.riskLabel}>{r.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>环境监测</div>
        <div className={styles.gaugeWrap}>
          <ReactEChartsCore option={gaugeOption} style={{ height: '100%' }} />
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>职业健康</div>
        <div className={styles.healthLabel}>职业危害因素监测达标率</div>
        <div className={styles.healthRate}>{data.healthRate}%</div>
        <div className={styles.healthSub}>
          <span>最近6个月</span>
          <span>目标 ≥95%</span>
        </div>
        <div className={styles.healthBar}>
          <div className={styles.healthBarFill} style={{ width: `${data.healthRate}%` }} />
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>演练 & 体检计划</div>
        <div className={styles.drillItem}>
          <span className={styles.drillIcon}>🪖</span>
          <span>{data.drillPlan.nextDrill}</span>
        </div>
        <div className={styles.drillItem}>
          <span className={styles.drillIcon}>🩺</span>
          <span>{data.drillPlan.nextCheckup}</span>
        </div>
      </div>
    </div>
  );
}
