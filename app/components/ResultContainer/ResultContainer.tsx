import styles from "./ResultContainer.module.css";

export default function ResultContainer({
  result,
  input,
}: {
  result: string;
  input: string;
}) {
  return (
    <div className={styles.resultBoxStyle}>
      <h3>Result: {result}</h3>
      <div>Original: {input}</div>
    </div>
  );
}
