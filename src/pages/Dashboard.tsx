import TopBar from '../components/TopBar';
import LeftPanel from '../components/LeftPanel';
import CenterView from '../components/CenterView';
import RightPanel from '../components/RightPanel';
import BottomBar from '../components/BottomBar';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <TopBar />
      <div className={styles.mainArea}>
        <LeftPanel />
        <CenterView />
        <RightPanel />
      </div>
      <BottomBar />
    </div>
  );
}
