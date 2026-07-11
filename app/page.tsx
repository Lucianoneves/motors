import { Submenu } from "./components/home/submenu";
import { getDataHome, getSubmenu } from "./utils/actions/get-data";
import { Hero } from "./components/hero";
import { Phone } from "lucide-react";
import Services from "./components/services";
import { Container } from "./components/container";
import Footer from "./components/home/footer";
import { MenuProps } from "./utils/menu.types";




export default async function Home() {
  const object = await getDataHome();
  const menu: MenuProps = await getSubmenu();
   //console.log(menu.objects);


  return (
    <main>
     {menu.objects.length > 0 && <Submenu  menu={menu} />}

      <Hero
        heading={object.metadata.heading}
        bannerUrl={object.metadata.banner.url}
        buttonUrl={object.metadata.cta_button.url}
        buttonTitle={object.metadata.cta_button.title}        
        icon={<Phone size={24} color="#30b700" />}
      />

      <Container>
        <Services object={object} />
        <Footer object={object} />
      </Container>
    </main>
  );
}
