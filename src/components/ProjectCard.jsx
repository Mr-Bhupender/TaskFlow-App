import styles from "../styles/AllProjects.module.css";

const ProjectCard = ({ heading, button, tag1, tag2, description }) => {
  return (
    <article className={styles.griditem}>
      <div>
        <h5>{heading}</h5>
        <button type="button" aria-label="Project actions">
          {button}
        </button>
      </div>
      <div>
        <div className={styles.tags}>{tag1}</div>
        <div className={styles.tags}>{tag2}</div>
      </div>
      <div className={styles.description}>{description}</div>
    </article>
  );
};
export default ProjectCard;
