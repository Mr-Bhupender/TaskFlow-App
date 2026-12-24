import styles from "../styles/Summary.module.css";

const Summary = () => {
  return (
    <section className={styles.summaryCont} aria-label="Project summary">
      <article className={styles.summaryCard}>
        <h3>154</h3>
        <p>All Posts</p>
      </article>
      <article className={styles.summaryCard}>
        <h3>154</h3>
        <p>All Posts</p>
      </article>
      <article className={styles.summaryCard}>
        <h3>154</h3>
        <p>All Posts</p>
      </article>
      <article className={styles.summaryCard}>
        <h3>154</h3>
        <p>All Posts</p>
      </article>
    </section>
  );
}
export default Summary;
