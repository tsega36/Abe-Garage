import styles from './Home.module.css';

const Home = () => (
  <div className={`container text-center ${styles.home}`}>
    <h1 className="display-4">Abe Garage</h1>
    <p className="lead">Auto Repair Management System</p>
  </div>
);

export default Home;
