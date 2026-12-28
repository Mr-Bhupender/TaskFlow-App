import styles from "../styles/ProjectCard.module.css";

const ProjectCard = ({
  title,
  button,
  priority,
  description,
  projectId,
  onClickEdit,
  onClickDelete,
}) => {
  return (
    <article className={styles.griditem}>
      <div>
        <h5>{title}</h5>
        <div className={styles.actions}>
          <button type="button" aria-label="Project actions">
            {button}
          </button>
          <ul className={styles.menu}>
            <li>
              <button type="button" onClick={() => onClickEdit(projectId)}>
                Edit
              </button>
            </li>
            <li>
              <button
                type="button"
                className={styles.delete}
                onClick={() => onClickDelete(projectId)}
              >
                Delete
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div>
        <div className={styles.priority} data-priority={priority}>
          {priority}
        </div>
      </div>
      <div className={styles.description}>{description}</div>
    </article>
  );
};
export default ProjectCard;
