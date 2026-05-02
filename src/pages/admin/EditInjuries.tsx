import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getData, updateInjuries } from '../../store/dataStore';
import type { InjuryRecord } from '../../types';

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '6px 8px', borderRadius: 4, border: '1px solid rgba(0,150,255,0.2)',
  background: 'rgba(0,0,0,0.3)', color: '#e0e6ed', fontSize: 12, outline: 'none',
};

export default function EditInjuries() {
  const navigate = useNavigate();
  const [items, setItems] = useState<InjuryRecord[]>(JSON.parse(JSON.stringify(getData().injuries)));
  const [saved, setSaved] = useState(false);

  const update = (i: number, key: keyof InjuryRecord, value: string | number) => {
    setItems((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], [key]: value };
      return next;
    });
  };

  const add = () => setItems((prev) => [...prev, { year: 2026, month: 1, type: '', description: '', severity: '轻伤', daysLost: 0, dept: '' }]);
  const remove = (i: number) => { if (window.confirm('删除此记录？')) setItems((prev) => prev.filter((_, idx) => idx !== i)); };

  const handleSave = () => {
    updateInjuries(items);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const fields: { key: keyof InjuryRecord; label: string; type: string; options?: string[] }[] = [
    { key: 'year', label: '年份', type: 'number' },
    { key: 'month', label: '月份', type: 'number' },
    { key: 'type', label: '事故类型', type: 'text' },
    { key: 'description', label: '描述', type: 'text' },
    { key: 'severity', label: '严重程度', type: 'select', options: ['轻伤', '重伤'] },
    { key: 'daysLost', label: '损失工作日', type: 'number' },
    { key: 'dept', label: '部门', type: 'text' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#0f1923', padding: 32 }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <button onClick={() => navigate('/admin')}
            style={{ background: 'none', border: '1px solid rgba(255,255,255,0.2)', color: '#8899aa', padding: '6px 14px', borderRadius: 4, cursor: 'pointer' }}>
            ← 返回
          </button>
          <h1 style={{ color: '#00d4ff', fontSize: 20, letterSpacing: 3 }}>编辑工伤记录</h1>
        </div>

        {items.map((item, i) => (
          <div key={i} style={{
            background: 'rgba(20,30,45,0.85)', border: '1px solid rgba(0,150,255,0.3)',
            borderRadius: 8, padding: 12, marginBottom: 8,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ color: '#ffab00', fontSize: 12 }}>记录 #{i + 1}</span>
              <button onClick={() => remove(i)}
                style={{ background: 'none', border: '1px solid #ff1744', color: '#ff1744', padding: '2px 8px', borderRadius: 4, cursor: 'pointer', fontSize: 11 }}>
                删除
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
              {fields.map((f) => (
                <label key={f.key} style={{ fontSize: 11, color: '#8899aa' }}>
                  {f.label}
                  {f.options ? (
                    <select value={item[f.key] as string} onChange={(e) => update(i, f.key, e.target.value)}
                      style={{ ...inputStyle, cursor: 'pointer' }}>
                      {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input style={inputStyle} type={f.type} value={item[f.key] as string | number}
                      onChange={(e) => update(i, f.key, f.type === 'number' ? Number(e.target.value) : e.target.value)} />
                  )}
                </label>
              ))}
            </div>
          </div>
        ))}

        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={add} style={{
            padding: '10px 20px', borderRadius: 6, border: '1px solid #ffab00',
            background: 'rgba(255,171,0,0.1)', color: '#ffab00', cursor: 'pointer', fontWeight: 600,
          }}>+ 添加记录</button>
          <button onClick={handleSave} style={{
            padding: '10px 32px', borderRadius: 6, border: '1px solid #00e676',
            background: 'rgba(0,230,118,0.15)', color: '#00e676', fontWeight: 700, cursor: 'pointer',
          }}>{saved ? '✅ 已保存' : '💾 保存'}</button>
        </div>
      </div>
    </div>
  );
}
