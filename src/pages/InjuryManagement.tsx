import { useState } from 'react';
import { Link } from 'react-router-dom';
import ReactEChartsCore from 'echarts-for-react';
import { getData } from '../store/dataStore';
import styles from './SubPage.module.css';

function SeverityBadge({ severity }: { severity: string }) {
  if (severity === '轻伤') return <span className={`${styles.badge} ${styles.badgeGreen}`}>轻伤</span>;
  if (severity === '重伤') return <span className={`${styles.badge} ${styles.badgeRed}`}>重伤</span>;
  return <span className={`${styles.badge} ${styles.badgeOrange}`}>{severity}</span>;
}

function TableView({ data }: { data: import('../types').InjuryRecord[] }) {
  return (
    <div className={styles.card}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>年份</th>
            <th>月份</th>
            <th>事故类型</th>
            <th>简要描述</th>
            <th>严重程度</th>
            <th>损失工作日</th>
            <th>部门</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, i) => (
            <tr key={i}>
              <td>{d.year}</td>
              <td>{d.month}月</td>
              <td>{d.type}</td>
              <td>{d.description}</td>
              <td><SeverityBadge severity={d.severity} /></td>
              <td>{d.daysLost} 天</td>
              <td>{d.dept}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ChartView({ data }: { data: import('../types').InjuryRecord[] }) {
  const months = data.map((d) => `${d.year}-${String(d.month).padStart(2, '0')}`);
  const minorData = data.map((d) => (d.severity === '轻伤' ? 1 : 0));
  const severeData = data.map((d) => (d.severity === '重伤' ? 1 : 0));

  const option = {
    tooltip: { trigger: 'axis' as const },
    legend: {
      data: ['轻伤', '重伤'],
      textStyle: { color: '#8899aa' },
      top: 0,
    },
    grid: { left: 40, right: 20, top: 40, bottom: 30 },
    xAxis: {
      type: 'category' as const,
      data: months,
      axisLabel: { color: '#8899aa', fontSize: 11 },
      axisLine: { lineStyle: { color: 'rgba(0,150,255,0.2)' } },
    },
    yAxis: {
      type: 'value' as const,
      min: 0,
      max: 2,
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)', type: 'dashed' as const } },
      axisLabel: { color: '#8899aa' },
    },
    series: [
      {
        name: '轻伤',
        type: 'bar' as const,
        data: minorData,
        itemStyle: { color: '#ffab00', borderRadius: [4, 4, 0, 0] },
        barWidth: 20,
      },
      {
        name: '重伤',
        type: 'bar' as const,
        data: severeData,
        itemStyle: { color: '#ff1744', borderRadius: [4, 4, 0, 0] },
        barWidth: 20,
      },
    ],
  };

  return (
    <div className={styles.card}>
      <ReactEChartsCore option={option} style={{ height: 350 }} />
    </div>
  );
}

export default function InjuryManagement() {
  const [view, setView] = useState<'chart' | 'table'>('chart');
  const injuries = getData().injuries;
  const totalIncidents = injuries.length;
  const totalDaysLost = injuries.reduce((s, d) => s + d.daysLost, 0);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <Link to="/" className={styles.backBtn}>← 返回主页</Link>
        <div className={styles.pageTitle}>近三年工伤及意外事故汇总</div>
      </div>
      <div className={styles.content}>
        <div className={styles.statsRow}>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>{totalIncidents}</div>
            <div className={styles.statLabel}>事故总起数</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>{totalDaysLost}</div>
            <div className={styles.statLabel}>损失总工作日</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>
              {injuries.filter((d) => d.severity === '重伤').length}
            </div>
            <div className={styles.statLabel}>重伤事故</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <button
            className={`${styles.toggleBtn} ${view === 'chart' ? styles.toggleBtnActive : ''}`}
            onClick={() => setView('chart')}
          >
            📊 图表视图
          </button>
          <button
            className={`${styles.toggleBtn} ${view === 'table' ? styles.toggleBtnActive : ''}`}
            onClick={() => setView('table')}
          >
            📋 表格视图
          </button>
        </div>

        {view === 'chart' ? <ChartView data={injuries} /> : <TableView data={injuries} />}
      </div>
    </div>
  );
}
