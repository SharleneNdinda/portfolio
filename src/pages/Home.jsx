import styles from "../styles/Home.module.css";
import Dock from "../components/Dock";

function Home() {
  return (
    <div>
      <h1>PORTFOLIO</h1>
      <div className={styles.dock}>
        <Dock />
      </div>
    </div>
  );
}

export default Home;
