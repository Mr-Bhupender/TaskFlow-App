import styles from "../styles/Sidebar.module.css";

const Sidebar = () => {
  return (
    <div className={styles.sidebar}>
      <div className={styles.logocont}>
        <a href="#" className={styles.logolink}>
          <span>TaskFlow</span>
        </a>
      </div>
      <div className={styles.navmenu}>
        <p className="d-flex align-items-start justify-content-start">Menu</p>
        <ul className={styles.navlist}>
          <li>
            <a href="#">Dashboard</a>
          </li>
          <li>
            <a href="#">Task</a>
          </li>
          <li>
            <a href="#">Project</a>
          </li>
          <li>
            <a href="#">Analytics</a>
          </li>
          <li>
            <a href="#">Calender</a>
          </li>
          <li>
            <a href="#">Team-Members</a>
          </li>
          <li>
            <a href="#">Reports</a>
          </li>
          <li>
            <a href="#">Messages</a>
          </li>
        </ul>
        <p>General</p>
        <ul className={styles.navlist}>
          <li>
            <a href="#">settings</a>
          </li>
          <li>
            <a href="#">Help & Support</a>
          </li>
          <li>
            <a href="#">Logout</a>
          </li>
        </ul>
      </div>
    </div>
  );
};
export default Sidebar;
