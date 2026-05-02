import { useNavigate } from 'react-router-dom';
import { exportAll, resetAll } from '../../store/dataStore';

const linkStyle: React.CSSProperties = {
  display: 'block', padding: '14px 20px', marginBottom: 12,
  background: 'rgba(20,30,45,0.85)', border: '1px solid rgba(0,150,255,0.3)',
  borderRadius: 8, color: '#e0e6ed', fontSize: 15, cursor: 'pointer',
  textDecoration: 'none', transition: 'all 0.2s',
  fontWeight: 600, letterSpacing: 1,
};

export default function AdminDashboard() {
  const navigate = useNavigate();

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

  const handleReset = () => {
    if (window.confirm('确定要恢复所有数据到默认值吗？此操作不可撤销！')) {
      resetAll();
      alert('已恢复默认数据，刷新页面生效。');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f1923', padding: 32 }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <h1 style={{ color: '#00d4ff', letterSpacing: 4, fontSize: 22 }}>管理面板</h1>
          <button onClick={() => { sessionStorage.removeItem('ehs-admin-auth'); navigate('/'); }}
            style={{ background: 'none', border: '1px solid rgba(255,255,255,0.2)', color: '#8899aa', padding: '6px 14px', borderRadius: 4, cursor: 'pointer' }}>
            返回大屏
          </button>
        </div>

        <div style={{ ...linkStyle, borderColor: 'rgba(0,230,118,0.4)' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#00d4ff'; e.currentTarget.style.transform = 'translateX(4px)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,230,118,0.4)'; e.currentTarget.style.transform = 'none'; }}
          onClick={() => navigate('/admin/import')}>
          📥 数据导入 / 导出
          <div style={{ fontSize: 12, color: '#8899aa', fontWeight: 400, marginTop: 4 }}>上传 JSON 文件或下载当前数据</div>
        </div>

        <div style={{ ...linkStyle }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#00d4ff'; e.currentTarget.style.transform = 'translateX(4px)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,150,255,0.3)'; e.currentTarget.style.transform = 'none'; }}
          onClick={() => navigate('/admin/edit-dashboard')}>
          📊 编辑大屏数据
          <div style={{ fontSize: 12, color: '#8899aa', fontWeight: 400, marginTop: 4 }}>安全天数、风险分级、环境监测、职业健康等</div>
        </div>

        <div style={{ ...linkStyle }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#00d4ff'; e.currentTarget.style.transform = 'translateX(4px)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,150,255,0.3)'; e.currentTarget.style.transform = 'none'; }}
          onClick={() => navigate('/admin/edit-certificates')}>
          📄 编辑体系证书
        </div>

        <div style={{ ...linkStyle }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#00d4ff'; e.currentTarget.style.transform = 'translateX(4px)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,150,255,0.3)'; e.currentTarget.style.transform = 'none'; }}
          onClick={() => navigate('/admin/edit-occupational')}>
          🛡️ 编辑职业病防护数据
        </div>

        <div style={{ ...linkStyle }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#00d4ff'; e.currentTarget.style.transform = 'translateX(4px)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,150,255,0.3)'; e.currentTarget.style.transform = 'none'; }}
          onClick={() => navigate('/admin/edit-injuries')}>
          ⚠️ 编辑工伤记录
        </div>

        <div style={{ ...linkStyle }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#00d4ff'; e.currentTarget.style.transform = 'translateX(4px)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,150,255,0.3)'; e.currentTarget.style.transform = 'none'; }}
          onClick={() => navigate('/admin/edit-inspections')}>
          🔍 编辑涉外检查记录
        </div>

        <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
          <button onClick={handleExport} style={{
            flex: 1, padding: 10, borderRadius: 6, border: '1px solid #00d4ff',
            background: 'rgba(0,212,255,0.1)', color: '#00d4ff', cursor: 'pointer', fontWeight: 600,
          }}>
            📤 导出数据 (JSON)
          </button>
          <button onClick={handleReset} style={{
            flex: 1, padding: 10, borderRadius: 6, border: '1px solid #ff1744',
            background: 'rgba(255,23,68,0.1)', color: '#ff1744', cursor: 'pointer', fontWeight: 600,
          }}>
            🔄 恢复默认
          </button>
        </div>
      </div>
    </div>
  );
}
