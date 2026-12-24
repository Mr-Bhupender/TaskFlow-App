import styles from "../styles/Summary.module.css";
import SummaryCard from "./SummaryCard";

const Summary = ({ SummaryCardsList }) => {
  return (
    <section className={styles.summaryCont} aria-label="Project summary">
      {SummaryCardsList.map((card) => {
        return <SummaryCard key={card.task} number={card.number} task={card.task} />;
      })}
    </section>
  );
};
export default Summary;
