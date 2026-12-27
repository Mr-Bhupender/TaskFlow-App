import styles from "../styles/Sidebar.module.css";

const Sidebar = ({selectedTab, setSelectedTab }) => {
  const menuItems = ["Dashboard", "Task", "Project", "Analytics", "Calender", "Team-Members", "Reports", "Messages"];
  const generalItems = ["settings", "Help & Support", "Logout"];

  
  // Build both menu groups the same way; clicking an item updates the active tab in App.
  const renderItems = (items) => items.map((item) => (
    <li key={item}>
      <a
        href="#"
        onClick={(event) => {
          event.preventDefault();
          setSelectedTab(item);
        }}
        className={selectedTab === item ? styles.active : ""}
        aria-current={selectedTab === item ? "page" : undefined}
      >
        {item}
      </a>
    </li>
  ));

  return (
    <div className={styles.sidebar}>
      <div className={styles.logocont}>
        <a href="#" className={styles.logolink}>
          <span>TaskFlow</span>
        </a>
      </div>
      <div className={styles.navmenu}>
        <p className="d-flex align-items-start justify-content-start">Menu</p>
        <ul className={styles.navlist}>{renderItems(menuItems)}</ul>
        <p>General</p>
        <ul className={styles.navlist}>{renderItems(generalItems)}</ul>
      </div>
    </div>
  );
};
export default Sidebar;
