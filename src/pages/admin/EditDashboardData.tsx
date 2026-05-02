import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getData, updateDashboardData } from '../../store/dataStore';
import type { DashboardData } from '../../types';

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '8px 10px', borderRadius: 4, border: '1px solid rgba(0,150,255,0.2)',
  background: 'rgba(0,0,0,0.3)', color: '#e0e6ed', fontSize: 13, outline: 'none', marginTop: 4,
};

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 12, color: '#8899aa', marginBottom: 12,
};

export default function EditDashboardData() {
  const navigate = useNavigate();
  const current = getData().dashboardData;
  const [form, setForm] = useState<DashboardData>(JSON.parse(JSON.stringify(current)));
  const [saved, setSaved] = useState(false);

  const set = (key: keyof DashboardData, value: unknown) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    updateDashboardData(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f1923', padding: 32 }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <button onClick={() => navigate('/admin')}
            style={{ background: 'none', border: '1px solid rgba(255,255,255,0.2)', color: '#8899aa', padding: '6px 14px', borderRadius: 4, cursor: 'pointer' }}>
            ← 返回
          </button>
          <h1 style={{ color: '#00d4ff', fontSize: 20, letterSpacing: 3 }}>编辑大屏数据</h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <div>
            <label style={labelStyle}>
              连续安全生产天数
              <input style={inputStyle} type="number" value={form.safeDays}
                onChange={(e) => set('safeDays', Number(e.target.value))} />
            </label>
          </div>
          <div>
            <label style={labelStyle}>
              职业健康达标率 (%)
              <input style={inputStyle} type="number" step="0.1" value={form.healthRate}
                onChange={(e) => set('healthRate', Number(e.target.value))} />
            </label>
          </div>
        </div>

        <fieldset style={{ border: '1px solid rgba(0,150,255,0.2)', borderRadius: 6, padding: 16, marginBottom: 16 }}>
          <legend style={{ color: '#00d4ff', fontSize: 13, padding: '0 8px' }}>风险分级</legend>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {(['major', 'large', 'general', 'low'] as const).map((k) => (
              <label key={k} style={labelStyle}>
                {{ major: '重大风险', large: '较大风险', general: '一般风险', low: '低风险' }[k]}
                <input style={inputStyle} type="number" value={form.riskLevels[k]}
                  onChange={(e) => set('riskLevels', { ...form.riskLevels, [k]: Number(e.target.value) })} />
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset style={{ border: '1px solid rgba(0,150,255,0.2)', borderRadius: 6, padding: 16, marginBottom: 16 }}>
          <legend style={{ color: '#00d4ff', fontSize: 13, padding: '0 8px' }}>环境监测</legend>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <label style={labelStyle}>
              监测项目名称
              <input style={inputStyle} value={form.envGauge.name}
                onChange={(e) => set('envGauge', { ...form.envGauge, name: e.target.value })} />
            </label>
            <label style={labelStyle}>
              当前值
              <input style={inputStyle} type="number" value={form.envGauge.value}
                onChange={(e) => set('envGauge', { ...form.envGauge, value: Number(e.target.value) })} />
            </label>
            <label style={labelStyle}>
              单位
              <input style={inputStyle} value={form.envGauge.unit}
                onChange={(e) => set('envGauge', { ...form.envGauge, unit: e.target.value })} />
            </label>
            <label style={labelStyle}>
              最大值
              <input style={inputStyle} type="number" value={form.envGauge.max}
                onChange={(e) => set('envGauge', { ...form.envGauge, max: Number(e.target.value) })} />
            </label>
          </div>
        </fieldset>

        <fieldset style={{ border: '1px solid rgba(0,150,255,0.2)', borderRadius: 6, padding: 16, marginBottom: 16 }}>
          <legend style={{ color: '#00d4ff', fontSize: 13, padding: '0 8px' }}>底部统计</legend>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {(['training', 'hazards', 'rectificationRate', 'firstAidBoxes'] as const).map((k) => (
              <label key={k} style={labelStyle}>
                {{ training: '培训人次', hazards: '隐患排查', rectificationRate: '整改率(%)', firstAidBoxes: '急救箱数量' }[k]}
                <input style={inputStyle} type="number" value={form.bottomStats[k]}
                  onChange={(e) => set('bottomStats', { ...form.bottomStats, [k]: Number(e.target.value) })} />
              </label>
            ))}
          </div>
        </fieldset>

        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={handleSave} style={{
            padding: '10px 32px', borderRadius: 6, border: '1px solid #00e676',
            background: 'rgba(0,230,118,0.15)', color: '#00e676', fontWeight: 700, cursor: 'pointer', fontSize: 15,
          }}>
            {saved ? '✅ 已保存' : '💾 保存'}
          </button>
        </div>
      </div>
    </div>
  );
}
