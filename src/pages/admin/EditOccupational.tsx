import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getData, updateOccupationalHealth } from '../../store/dataStore';
import type { Position } from '../../types';

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '8px 10px', borderRadius: 4, border: '1px solid rgba(0,150,255,0.2)',
  background: 'rgba(0,0,0,0.3)', color: '#e0e6ed', fontSize: 13, outline: 'none',
};

export default function EditOccupational() {
  const navigate = useNavigate();
  const [positions, setPositions] = useState<Position[]>(JSON.parse(JSON.stringify(getData().occupationalHealth.positions)));
  const [saved, setSaved] = useState(false);

  const update = (i: number, key: keyof Position, value: string | number) => {
    setPositions((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], [key]: value };
      return next;
    });
  };

  const add = () => setPositions((prev) => [...prev, { position: '', hazardFactors: '', workerCount: 0 }]);
  const remove = (i: number) => { if (window.confirm('删除此岗位？')) setPositions((prev) => prev.filter((_, idx) => idx !== i)); };

  const handleSave = () => {
    updateOccupationalHealth({ positions });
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
          <h1 style={{ color: '#00d4ff', fontSize: 20, letterSpacing: 3 }}>编辑职业病防护数据</h1>
        </div>

        {positions.map((p, i) => (
          <div key={i} style={{
            background: 'rgba(20,30,45,0.85)', border: '1px solid rgba(0,150,255,0.3)',
            borderRadius: 8, padding: 14, marginBottom: 10,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ color: '#00d4ff', fontSize: 13 }}>岗位 #{i + 1}</span>
              <button onClick={() => remove(i)}
                style={{ background: 'none', border: '1px solid #ff1744', color: '#ff1744', padding: '2px 10px', borderRadius: 4, cursor: 'pointer', fontSize: 12 }}>
                删除
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
              <label style={{ fontSize: 12, color: '#8899aa' }}>
                岗位名称
                <input style={inputStyle} value={p.position} onChange={(e) => update(i, 'position', e.target.value)} />
              </label>
              <label style={{ fontSize: 12, color: '#8899aa' }}>
                危害因素
                <input style={inputStyle} value={p.hazardFactors} onChange={(e) => update(i, 'hazardFactors', e.target.value)} />
              </label>
              <label style={{ fontSize: 12, color: '#8899aa' }}>
                作业人数
                <input style={inputStyle} type="number" value={p.workerCount} onChange={(e) => update(i, 'workerCount', Number(e.target.value))} />
              </label>
            </div>
          </div>
        ))}

        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={add} style={{
            padding: '10px 20px', borderRadius: 6, border: '1px solid #ffab00',
            background: 'rgba(255,171,0,0.1)', color: '#ffab00', cursor: 'pointer', fontWeight: 600,
          }}>+ 添加岗位</button>
          <button onClick={handleSave} style={{
            padding: '10px 32px', borderRadius: 6, border: '1px solid #00e676',
            background: 'rgba(0,230,118,0.15)', color: '#00e676', fontWeight: 700, cursor: 'pointer',
          }}>{saved ? '✅ 已保存' : '💾 保存'}</button>
        </div>
      </div>
    </div>
  );
}
