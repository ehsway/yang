import { useState, useEffect } from 'react';
import { getData } from '../store/dataStore';
import styles from './CenterView.module.css';

const VIEWS = ['riskmap', 'cases', 'regulations'] as const;

function RiskMap() {
  const zones = [
    { name: '焊接车间', hazard: '电焊烟尘、噪声', level: 'danger' },
    { name: '冲压车间', hazard: '噪声、振动', level: 'danger' },
    { name: '涂装车间', hazard: '苯系物、粉尘', level: 'warn' },
    { name: '装配车间', hazard: '噪声、人机工效', level: 'warn' },
    { name: '仓库', hazard: '粉尘、搬运', level: 'safe' },
    { name: '污水处理站', hazard: '有限空间、化学品', level: 'warn' },
  ];
  return (
    <div className={styles.riskMap}>
      <div className={styles.mapTitle}>厂区风险总览</div>
      <div className={styles.factoryLayout}>
        {zones.map((z) => (
          <div key={z.name} className={styles.zone}>
            <div className={styles.zoneName}>{z.name}</div>
            <div className={styles.zoneLabel}>{z.hazard}</div>
            {z.level !== 'safe' && (
              <div className={`${styles.hotspot} ${z.level === 'danger' ? styles.hotspotDanger : styles.hotspotWarn}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseCarousel() {
  const [index, setIndex] = useState(0);
  const cases = getData().dashboardData.cases;

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % cases.length), 4000);
    return () => clearInterval(t);
  }, [cases.length]);

  const tagClass = (tag: string) => {
    if (tag.includes('血泪')) return styles.caseTagDanger;
    if (tag.includes('最佳')) return styles.caseTagBest;
    return styles.caseTagStar;
  };

  return (
    <div className={styles.caseCarousel}>
      <div className={styles.caseTrack} style={{ transform: `translateX(-${index * 50}%)` }}>
        {cases.map((c, i) => (
          <div key={i} className={styles.caseCard}>
            <img src={c.imageUrl} alt={c.title} className={styles.caseImg} />
            <div className={styles.caseOverlay}>
              <span className={`${styles.caseTag} ${tagClass(c.tag)}`}>{c.tag}</span>
              <div className={styles.caseTitle}>{c.title}</div>
              <div className={styles.caseLesson}>{c.lesson}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RegulationView() {
  const data = getData().dashboardData;
  return (
    <div className={styles.regulationView}>
      <div style={{ fontSize: 14, color: 'var(--blue)', marginBottom: 12, letterSpacing: 2 }}>法规 & 证书预警</div>
      {data.regulations.map((r, i) => (
        <div key={i} className={styles.regCard}>
          <div className={styles.regTitle}>{r.name}</div>
          <div className={styles.regDate}>{r.pubDate} 发布</div>
          <div className={styles.regSummary}>{r.summary}</div>
        </div>
      ))}
      <div className={styles.certAlert}>
        <div className={styles.certAlertTitle}>⚠️ 证书即将到期提醒</div>
        <div className={styles.certAlertItem}>
          {data.equipment[0].name} · {data.equipment[0].certNo} · 剩余 {data.equipment[0].daysLeft} 天
        </div>
        <div className={styles.certAlertItem}>
          {data.equipment[1].name} · {data.equipment[1].certNo} · 剩余 {data.equipment[1].daysLeft} 天
        </div>
      </div>
    </div>
  );
}

export default function CenterView() {
  const [activeView, setActiveView] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveView((i) => (i + 1) % VIEWS.length), 8000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.viewArea}>
        <div className={styles.viewContent}>
          {activeView === 0 && (
            <div className={styles.viewPanel}><RiskMap /></div>
          )}
          {activeView === 1 && (
            <div className={styles.viewPanel}><CaseCarousel /></div>
          )}
          {activeView === 2 && (
            <div className={styles.viewPanel}><RegulationView /></div>
          )}
        </div>
      </div>
      <div className={styles.indicators}>
        {VIEWS.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === activeView ? styles.dotActive : ''}`}
            onClick={() => setActiveView(i)}
          />
        ))}
      </div>
    </div>
  );
}
