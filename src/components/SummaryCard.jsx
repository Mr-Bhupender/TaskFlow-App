import styles from "../styles/Summary.module.css";

const SummaryCard = ({ number, task }) => {
  return (
    <article className={styles.summaryCard}>
      <h3>{number}</h3>
      <p>{task}</p>
    </article>
  );
};
export default SummaryCard;
