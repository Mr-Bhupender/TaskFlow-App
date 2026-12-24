import styles from "../styles/AllProjects.module.css";

const AllProjects = () => {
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
        <article className={styles.griditem}>
          <div>
            <h5>Website Redesign</h5>
            <button type="button" aria-label="Project actions">⋯</button>
          </div>
          <div>
            <div className={styles.tags}>In Progress</div>
            <div className={styles.tags}>High</div>
          </div>
          <div className={styles.description}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
            illo nisi eligendi aut molestias aperiam deleniti nihil nostrum vel
            delectus, blanditiis voluptatem, ab non.
          </div>
        </article>
        <article className={styles.griditem}>
          <div>
            <h5>Website Redesign</h5>
            <button type="button" aria-label="Project actions">⋯</button>
          </div>
          <div>
            <div className={styles.tags}>In Progress</div>
            <div className={styles.tags}>High</div>
          </div>
          <div className={styles.description}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
            illo nisi eligendi aut molestias aperiam deleniti nihil nostrum vel
            delectus, blanditiis voluptatem, ab non.
          </div>
        </article>
        <article className={styles.griditem}>
          <div>
            <h5>Website Redesign</h5>
            <button type="button" aria-label="Project actions">⋯</button>
          </div>
          <div>
            <div className={styles.tags}>In Progress</div>
            <div className={styles.tags}>High</div>
          </div>
          <div className={styles.description}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
            illo nisi eligendi aut molestias aperiam deleniti nihil nostrum vel
            delectus, blanditiis voluptatem, ab non.
          </div>
        </article>
        <article className={styles.griditem}>
          <div>
            <h5>Website Redesign</h5>
            <button type="button" aria-label="Project actions">⋯</button>
          </div>
          <div>
            <div className={styles.tags}>In Progress</div>
            <div className={styles.tags}>High</div>
          </div>
          <div className={styles.description}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
            illo nisi eligendi aut molestias aperiam deleniti nihil nostrum vel
            delectus, blanditiis voluptatem, ab non.
          </div>
        </article>
        <article className={styles.griditem}>
          <div>
            <h5>Website Redesign</h5>
            <button type="button" aria-label="Project actions">⋯</button>
          </div>
          <div>
            <div className={styles.tags}>In Progress</div>
            <div className={styles.tags}>High</div>
          </div>
          <div className={styles.description}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
            illo nisi eligendi aut molestias aperiam deleniti nihil nostrum vel
            delectus, blanditiis voluptatem, ab non.
          </div>
        </article>
        <article className={styles.griditem}>
          <div>
            <h5>Website Redesign</h5>
            <button type="button" aria-label="Project actions">⋯</button>
          </div>
          <div>
            <div className={styles.tags}>In Progress</div>
            <div className={styles.tags}>High</div>
          </div>
          <div className={styles.description}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
            illo nisi eligendi aut molestias aperiam deleniti nihil nostrum vel
            delectus, blanditiis voluptatem, ab non.
          </div>
        </article>
      </div>
    </div>
  );
};
export default AllProjects;
