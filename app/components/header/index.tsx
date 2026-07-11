"use client";

import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import Link from 'next/link';



export function Header() {
    const [top, setTop] = useState(true);

 

    useEffect(() => {
        const scrollHandler = () => {
            window.scrollY > 10 ? setTop(false) : setTop(true);
        };
        window.addEventListener('scroll', scrollHandler);
        return () => window.removeEventListener('scroll', scrollHandler);
    }, []);



    return (
        <header className={`${styles.header} ${top ? styles.fixed : styles.background}`}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.contentLogo}>
                        <Link href="/">
                           Dev Motors
                        </Link>
                    </div>

                    <nav className={styles.nav}>
                        <Link href="/">
                        Home
                        </Link>
                        <Link href="/#servico">
                        SERVIÇOS
                        </Link>
                        <Link href="/#contatos">
                        CONTATOS
                        </Link>
                    </nav>

                </div> 

            </div>
           
        </header>
    )
}