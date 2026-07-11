import { HomeObject } from "@/app/utils/home.type";
import styles from "./styles.module.css";
import Image from "next/image";

interface ServicesProps {
  object: HomeObject;
}

export default function Services({ object }: ServicesProps) {
  return (
    <>
    <section className={styles.containerAbout} id="servico">
      <article className={styles.innerAbout}>
        <h1 className={styles.title}>Sobre</h1>
        <p>{object.metadata.about.description}</p>
      </article>

      <div className={styles.bannerAbout}>
        <Image
          className={styles.imageAbout}
          alt="Imagem ilustrada sobre a empresa"
          quality={100}
          fill={true}
          priority={true}
          src={object.metadata.about.banner.url}
           sizes="(max-width: 480px) 100vw, (max-width: 1024px) 75vw, 60px"
        />
      </div>
    </section>

    <h2 className={styles.servicesTitle}>Conheça nossos Serviços</h2>


    

    <section className={styles.services}> 

       {object.metadata.services.map( service =>(
        <article key={(service.description)} className={styles.service}>
          <div className={styles.innerService}>
          <Image 
           className={styles.imageService} 
           alt= "Imagem do serviço" 
           quality={100} 
           fill={true}
           src={service.image.url}
            sizes="(max-width: 480px) 100vw, (max-width: 1024px) 75vw, 60px"
          /> 
          </div>
          <p>{service.description}</p>
        </article>
       ))}
    </section> 
    </>
  );
}
