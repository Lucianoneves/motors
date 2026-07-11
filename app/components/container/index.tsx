import  styles from "./styles.module.css";
import { ReactNode } from "react";

export  function Container( {children}: {children: ReactNode}) { // Componente de container para centralizar o conteúdo da página
return (
    <div className={styles.container}>
        {children}  
    </div>
)

}