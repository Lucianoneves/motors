import styles from './styles.module.scss'
import Image from 'next/image'
import { Phone } from 'lucide-react'
import { getItemBySlug } from '@/app/utils/actions/get-data'
import { Hero } from '@/app/components/hero'
import { Container } from '@/app/components/container'

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getItemBySlug(slug)
  const { description } = post.metadata

  return (
    <>
      <Hero /* Hero é o componente que exibe o banner e o botão */
        heading={post.title}
        bannerUrl={post.metadata.banner.url}
        buttonUrl={post.metadata.button.url}
        buttonTitle={post.metadata.button.title}
        icon={<Phone size={24} color="#30b700" />}
      />

      <Container>
        <section className={styles.about}>

          <article className={styles.innerAbout}>
            <h2 className={styles.title}> 
                {description.title}
            </h2>
            <p>
                {description.text}
            </p>

            {description.button_active && (
              <a
                href={description.button_url}
                target="_blank"
                className={styles.link}
               
              >
                {description.button_title}
              </a>
            )}
          </article>

          <div className={styles.bannerAbout}>
            <Image
            className={styles.imageAbout}
              alt={post.title}
              quality={100}
              fill={true}
              priority={true}
              src={description.banner.url}
              sizes="(max-width: 480px) 100vw, (max-width: 1024px) 75vw, 60px"
            />
          </div>

        </section>
      </Container>
    </>
  )
}
