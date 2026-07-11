import { HomeObject } from "@/app/utils/home.type";
import styles from "./styles.module.css";
import { Phone, Mail, MapPin,Clock } from "lucide-react";

interface FooterProps {
  object: HomeObject;
}

export default function Footer({ object }: FooterProps) {
    return (
        <footer id="contatos" className={styles.footer}>
          <section className={styles.section}>
            <h2 className={styles.title}>Contatos</h2>

            <div className={styles.content}> 

                <div className={styles.item}></div>
                <Mail size={24} color="#FFF" />
                <div>
                    <strong>Email</strong>
                    <p>{object.metadata.contact.email || "contato@example.com"}</p>
                </div>


                <div className={styles.item}></div>
                <Phone size={24} color="#FFF" />
                <div>
                    <strong>Telefone</strong>
                    <p>{object.metadata.contact.phone || "(11) 99999-9999"}</p>
                </div>
                <div className={styles.item}></div>
                <Phone size={24} color="#FFF" />
                <div>
                    <MapPin size={24} color="#FFF" />
                    <strong>Endereço</strong>
                    <p>{object.metadata.contact.address || "Rua Exemplo, 123 - Cidade, Estado"}</p>
                </div>

                <div>
                    <Clock size={24} color="#FFF" />
                    <strong>Horário de atendimento</strong>
                    <p>{object.metadata.contact.time || "Segunda a Sexta-feira das 08:00 às 18:00"}</p>
                </div>
            </div>
          </section>

          <a href= {object.metadata.cta_button.url}
          target="_blank"
          className={styles.link}
          >

            <Phone size={24} color="#FFF" /> 
            {object.metadata.cta_button.title}          
          </a>         
        </footer>
    )
}