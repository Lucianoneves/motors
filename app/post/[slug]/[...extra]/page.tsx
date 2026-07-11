import Link from "next/link";
import styles from "../error.module.css";

export default function InvalidPostPath() {
  return (
    <div className={styles.error}>
      <h1>Ops! essa pagina não existe</h1>
      <Link href="/">Voltar para a pagina Home</Link>
    </div>
  );
}
