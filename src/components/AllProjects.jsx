import styles from "../styles/AllProjects.module.css";
import ProjectCard from "./ProjectCard";

const AllProjects = ({ AllProjectsList }) => {
  return (
    <div className={styles.allProject}>
      <div className={styles.searchProjects}>
        <div className={styles.heading}>
          <h5>All Projects</h5>
        </div>
        <div className={styles.searchbar}>
          <form action="">
            <input type="search" placeholder="Search" />
          </form>
          <button type="button" className={styles.filterButton}>
            Filter
          </button>
          <button type="button" className={styles.newProjectButton}>
            New Project
          </button>
        </div>
      </div>
      <div className={styles.projectgrid}>
        {AllProjectsList.map((ProjCard) => {
          return (
            <ProjectCard
              key={ProjCard.heading}
              heading={ProjCard.heading}
              button={ProjCard.button}
              description={ProjCard.description}
              tag1={ProjCard.tags[0]}
              tag2={ProjCard.tags[1]}
            />
          );
        })}
      </div>
    </div>
  );
};
export default AllProjects;
