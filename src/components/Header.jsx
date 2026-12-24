import styles from "../styles/Header.module.css";
import profilepic from "../assets/luffy-pfp-17.webp";

const Header = () => {
  return (
    <div className={styles.header}>
      <div className={styles.heading}>
        <h3>Projects</h3>
        <p>Manage and monitor all your projects</p>
      </div>
      <div className={styles.searchbar}>
        <form action="">
          <input type="search" placeholder="Search" />
        </form>
        <a href="#">
          <img src={profilepic} alt="Profile" />
        </a>
      </div>
    </div>
  );
};
export default Header;
