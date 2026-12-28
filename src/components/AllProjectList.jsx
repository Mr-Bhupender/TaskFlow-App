import { useContext } from "react";
import styles from "../styles/AllProjectsList.module.css";
import ProjectCard from "./ProjectCard";
import { AllProjectsContext } from "../store/AllProjectsContextValue";

// Show the project list and summary, and call the supplied handler to open the create form.
const AllProjectsList = ({
  onClickNewProject,
  onClickEdit,
  onClickDelete,
  summary,
}) => {
  const { handleAllProjects } = useContext(AllProjectsContext);

  return (
    <div className={styles.allProject}>
      {summary}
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
          <button
            type="button"
            className={styles.newProjectButton}
            onClick={onClickNewProject}
          >
            New Project
          </button>
        </div>
      </div>
      <div className={styles.projectgrid}>
        {handleAllProjects.map((ProjCard) => {
          return (
            <ProjectCard
              key={ProjCard.id}
              title={ProjCard.title}
              button={ProjCard.button}
              description={ProjCard.description}
              priority={ProjCard.priority}
              projectId={ProjCard.id}
              onClickEdit={onClickEdit}
              onClickDelete={onClickDelete}
            />
          );
        })}
      </div>
    </div>
  );
};
export default AllProjectsList;
