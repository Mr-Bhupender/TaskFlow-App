import styles from "../styles/AllProjectsList.module.css";

const ProjectCard = ({ title, button, status , description }) => {
  return (
    <article className={styles.griditem}>
      <div>
        <h5>{title}</h5>
        <button type="button" aria-label="Project actions">
          {button}
        </button>
      </div>
      <div>
        {status.map((item, index) => (
          <div className={styles.status} key={`${item}-${index}`}>
            {item}
          </div>
        ))}
      </div>
      <div className={styles.description}>{description}</div>
    </article>
  );
};
export default ProjectCard;
