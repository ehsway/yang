import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { importAll, exportAll } from '../../store/dataStore';

const btnStyle: React.CSSProperties = {
  padding: '10px 20px', borderRadius: 6, border: '1px solid #00d4ff',
  background: 'rgba(0,212,255,0.1)', color: '#00d4ff', cursor: 'pointer', fontWeight: 600,
  fontSize: 14,
};

export default function DataImport() {
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleExport = () => {
    const data = exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ehs-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const text = ev.target?.result as string;
        const data = JSON.parse(text);

        // basic validation
        if (!data.dashboardData || !data.certificates) {
          setResult({ ok: false, msg: 'JSON 格式无效：缺少 dashboardData 或 certificates 字段' });
          return;
        }

        setPreview(text.substring(0, 500) + '...');
        setResult({ ok: true, msg: `文件解析成功！包含：大屏数据、${data.certificates?.length || 0} 个证书、${data.injuries?.length || 0} 条工伤记录、${data.inspections?.length || 0} 条检查记录` });
      } catch {
        setResult({ ok: false, msg: 'JSON 解析失败，请检查文件格式' });
      }
    };
    reader.readAsText(file);
  };

  const handleImport = () => {
    if (!fileRef.current?.files?.[0] || !preview) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        importAll(data);
        setResult({ ok: true, msg: '✅ 导入成功！刷新大屏页面即可看到更新。' });
        if (fileRef.current) fileRef.current.value = '';
        setPreview(null);
      } catch {
        setResult({ ok: false, msg: '导入失败' });
      }
    };
    reader.readAsText(fileRef.current.files[0]);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f1923', padding: 32 }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
          <button onClick={() => navigate('/admin')}
            style={{ background: 'none', border: '1px solid rgba(255,255,255,0.2)', color: '#8899aa', padding: '6px 14px', borderRadius: 4, cursor: 'pointer' }}>
            ← 返回
          </button>
          <h1 style={{ color: '#00d4ff', letterSpacing: 4, fontSize: 20 }}>数据导入 / 导出</h1>
        </div>

        {/* Export */}
        <div style={{
          background: 'rgba(20,30,45,0.85)', border: '1px solid rgba(0,150,255,0.3)',
          borderRadius: 8, padding: 20, marginBottom: 20,
        }}>
          <h3 style={{ color: '#e0e6ed', marginBottom: 8 }}>📤 导出数据</h3>
          <p style={{ color: '#8899aa', fontSize: 13, marginBottom: 12 }}>
            导出当前所有数据为 JSON 文件，可编辑后重新导入。
          </p>
          <button onClick={handleExport} style={btnStyle}>导出 JSON</button>
        </div>

        {/* Import */}
        <div style={{
          background: 'rgba(20,30,45,0.85)', border: '1px solid rgba(0,150,255,0.3)',
          borderRadius: 8, padding: 20,
        }}>
          <h3 style={{ color: '#e0e6ed', marginBottom: 8 }}>📥 导入数据</h3>
          <p style={{ color: '#8899aa', fontSize: 13, marginBottom: 12 }}>
            选择之前导出的 JSON 文件，或按格式准备的更新文件。
          </p>
          <input ref={fileRef} type="file" accept=".json" onChange={handleFileChange}
            style={{ color: '#8899aa', fontSize: 13, marginBottom: 12 }} />
          {result && (
            <p style={{ color: result.ok ? '#00e676' : '#ff1744', fontSize: 13, marginBottom: 8 }}>
              {result.msg}
            </p>
          )}
          {preview && (
            <div style={{
              background: 'rgba(0,0,0,0.3)', padding: 12, borderRadius: 6, marginBottom: 12,
              fontSize: 12, color: '#8899aa', maxHeight: 200, overflow: 'auto', whiteSpace: 'pre-wrap',
            }}>
              {preview}
            </div>
          )}
          {preview && (
            <button onClick={handleImport} style={{ ...btnStyle, borderColor: '#00e676', color: '#00e676', background: 'rgba(0,230,118,0.1)' }}>
              确认导入
            </button>
          )}
        </div>

        <div style={{
          background: 'rgba(255,171,0,0.05)', border: '1px solid rgba(255,171,0,0.2)',
          borderRadius: 8, padding: 16, marginTop: 20,
        }}>
          <p style={{ color: '#ffab00', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>💡 JSON 数据结构参考</p>
          <p style={{ color: '#8899aa', fontSize: 12 }}>
            先点"导出 JSON"获得当前数据作为模板，编辑后导入即可。<br />
            你也可以只修改 JSON 中需要的字段，保持其余结构不变。
          </p>
        </div>
      </div>
    </div>
  );
}
