import {  ReactNode } from "react";
import styles from "./styles.module.css";
import Image from "next/image";


interface HeroProps {
    heading: string;
    bannerUrl: string;
    buttonUrl: string; 
    buttonTitle: string;
    icon: React.ReactNode;
    
}

export function Hero({heading, bannerUrl, buttonUrl, buttonTitle}: HeroProps) {
    return (
        <main className={styles.main}>
            <div className={styles.containerHero}>
                <h1 className={styles.title}>{heading}</h1>

                <a 
                target="_blank"
                href={buttonUrl}
                className={styles.link}
                >
                    {buttonTitle}
                </a>
            </div>

            <div className={styles.contentBanner}>
                <Image
                  className={styles.banner}
                  alt={heading}
                  src={bannerUrl}
                  priority={true}
                  fill={true}                  
                   sizes="(max-width: 480px) 100vw, (max-width: 1024px) 75vw, 60px"
                />
            </div>
        </main>
    )
}