import golden from "../../../public/golden.png";
import royal from "../../../public/royal.png";
import primier from "../../../public/primier.png";
import whiskas from "../../../public/whiskas.png";
import natural from "../../../public/natural.png";
import Image from "next/image";
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  WhatsappLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/dist/ssr";

const brands = [
  { name: "Royal Canin", logo: royal },
  { name: "Golden", logo: golden },
  { name: "Primier", logo: primier },
  { name: "Formula Natural", logo: natural },
  { name: "Whiskas", logo: whiskas },
  { name: "Golden", logo: golden },
];

export function Footer() {
  return (
    <>
      <section className="bg-[#E84c3d] py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="border-b border-white/20 pb-8">
            <h4 className="text-3xl font-semibold mb-8 text-center">
              Marcas que trabalhamos
            </h4>
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-8">
              {brands.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded-lg flex items-center justify-center"
                >
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={100}
                    height={50}
                    className="object-contain"
                    style={{
                      width: "auto",
                      height: "auto",
                    }}
                  />
                </div>
              ))}
            </div>
            <footer className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12 mt-5">
              <div>
                <h3 className="text-2xl font-semibold mb-2">PetShop</h3>
                <p className="mb-4">
                  Cuidando do seu melhor amigo com amor e dedicação.
                </p>
                <a
                  data-aos="fade-up"
                  data-aos-delay="500"
                  target="_blank"
                  href={`https://wa.me/351931360011?text=Olá vim pelo site do petShop e gostaria de conversar com você`}
                  className="bg-green-500 px-5 py-2 rounded-md font-semibold flex items-center justify-center w-fit gap-2"
                >
                  <WhatsappLogoIcon className=" w-5 h-5" />
                  Entre em contacto via Whatsapp{" "}
                </a>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2">Contactos</h3>
                <p>Email: flaviocarvlh1@gmail.com</p>
                <p>Telefone: (351)- 931 360 011 </p>
                <p>Rua X, Marques, Porto</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2">Redes Sociais</h3>
                <div className="flex gap-4">
                  <a href="#">
                    <FacebookLogoIcon className="w-8 h-8" />
                  </a>
                  <a href="#">
                    <InstagramLogoIcon className="w-8 h-8" />
                  </a>
                  <a href="#">
                    <LinkedinLogoIcon className="w-8 h-8" />
                  </a>
                  <a href="#">
                    <YoutubeLogoIcon className="w-8 h-8" />
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </section>
    </>
  );
}
