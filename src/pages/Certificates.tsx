import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getData } from '../store/dataStore';
import styles from './SubPage.module.css';

export default function Certificates() {
  const [modalImg, setModalImg] = useState<string | null>(null);
  const certificates = getData().certificates;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <Link to="/" className={styles.backBtn}>← 返回主页</Link>
        <div className={styles.pageTitle}>体系证书</div>
      </div>
      <div className={styles.content}>
        <div className={styles.certGrid}>
          {certificates.map((cert, i) => (
            <div key={i} className={styles.certCard} onClick={() => setModalImg(cert.imageUrl)}>
              <img src={cert.imageUrl} alt={cert.name} className={styles.certImg} />
              <div className={styles.certInfo}>
                <div className={styles.certName}>{cert.name}</div>
                <div className={styles.certDetail}>
                  证书编号：{cert.certNo}<br />
                  生效日期：{cert.validFrom}<br />
                  失效日期：{cert.validTo}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modalImg && (
        <div className={styles.modalOverlay} onClick={() => setModalImg(null)}>
          <img src={modalImg} alt="证书放大" className={styles.modalImage} />
        </div>
      )}
    </div>
  );
}
