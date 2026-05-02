import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getData, updateInspections } from '../../store/dataStore';
import type { ExternalInspection } from '../../types';

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '6px 8px', borderRadius: 4, border: '1px solid rgba(0,150,255,0.2)',
  background: 'rgba(0,0,0,0.3)', color: '#e0e6ed', fontSize: 12, outline: 'none',
};

export default function EditInspections() {
  const navigate = useNavigate();
  const [items, setItems] = useState<ExternalInspection[]>(JSON.parse(JSON.stringify(getData().inspections)));
  const [saved, setSaved] = useState(false);

  const update = (i: number, key: keyof ExternalInspection, value: string | number | boolean) => {
    setItems((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], [key]: value };
      return next;
    });
  };

  const add = () => setItems((prev) => [...prev, { id: Date.now(), unit: '', inspectors: '', content: '', result: '', closed: false, date: '' }]);
  const remove = (i: number) => { if (window.confirm('删除此记录？')) setItems((prev) => prev.filter((_, idx) => idx !== i)); };

  const handleSave = () => {
    updateInspections(items);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f1923', padding: 32 }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <button onClick={() => navigate('/admin')}
            style={{ background: 'none', border: '1px solid rgba(255,255,255,0.2)', color: '#8899aa', padding: '6px 14px', borderRadius: 4, cursor: 'pointer' }}>
            ← 返回
          </button>
          <h1 style={{ color: '#00d4ff', fontSize: 20, letterSpacing: 3 }}>编辑涉外检查记录</h1>
        </div>

        {items.map((item, i) => (
          <div key={item.id} style={{
            background: 'rgba(20,30,45,0.85)', border: '1px solid rgba(0,150,255,0.3)',
            borderRadius: 8, padding: 12, marginBottom: 8,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ color: '#00d4ff', fontSize: 12 }}>记录 #{i + 1}</span>
              <button onClick={() => remove(i)}
                style={{ background: 'none', border: '1px solid #ff1744', color: '#ff1744', padding: '2px 8px', borderRadius: 4, cursor: 'pointer', fontSize: 11 }}>
                删除
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              <label style={{ fontSize: 11, color: '#8899aa' }}>
                检查单位
                <input style={inputStyle} value={item.unit} onChange={(e) => update(i, 'unit', e.target.value)} />
              </label>
              <label style={{ fontSize: 11, color: '#8899aa' }}>
                检查人员
                <input style={inputStyle} value={item.inspectors} onChange={(e) => update(i, 'inspectors', e.target.value)} />
              </label>
              <label style={{ fontSize: 11, color: '#8899aa' }}>
                检查日期
                <input style={inputStyle} value={item.date} onChange={(e) => update(i, 'date', e.target.value)} />
              </label>
              <label style={{ fontSize: 11, color: '#8899aa' }}>
                检查内容
                <input style={inputStyle} value={item.content} onChange={(e) => update(i, 'content', e.target.value)} />
              </label>
              <label style={{ fontSize: 11, color: '#8899aa' }}>
                检查结果
                <input style={inputStyle} value={item.result} onChange={(e) => update(i, 'result', e.target.value)} />
              </label>
              <label style={{ fontSize: 11, color: '#8899aa', display: 'flex', alignItems: 'center', gap: 8 }}>
                是否结案
                <input type="checkbox" checked={item.closed}
                  onChange={(e) => update(i, 'closed', e.target.checked)}
                  style={{ width: 18, height: 18, accentColor: '#00e676' }} />
                <span style={{ color: item.closed ? '#00e676' : '#ff1744' }}>{item.closed ? '已结案' : '未结案'}</span>
              </label>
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
