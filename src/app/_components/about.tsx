"use client";
import Image from "next/image";
import about1Img from "../../../public/about-1.png";
import about2Img from "../../../public/about-2.png";
import { Check, MapPin } from "lucide-react";
import { WhatsappLogoIcon } from "@phosphor-icons/react";

export function About() {
  return (
    <section className="bg-[#FDF6ec]  py-16">
      <div className="container px-4 flex flex-col lg:flex-row gap-8 items-center">
        <div
          className="relative w-full lg:w-1/2"
          data-aos="fade-up-right"
          data-aos-delay="300"
        >
          <div className="relative h-96 rounded-3xl overflow-hidden ">
            <Image
              src={about1Img}
              alt="Foto do cao 1"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute w-32 h-32 right-4 -bottom-4 rounded-lg border-4 border-white overflow-hidden">
            <Image
              src={about2Img}
              alt="Foto do cao 2"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div
          className="space-y-6 mt-6"
          data-aos="fade-up-left"
          data-aos-delay="300"
        >
          <h2 className="text-3xl font-bold">Sobre</h2>
          <p className="text-lg">
            Até que alguém ame um animal, uma parte de sua alma permanece
            adormecida. Acreditamos nisso e acreditamos no acesso fácil a coisas
            que fazem bem à nossa mente, corpo e espírito...
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-2">
              <Check className="text-red-500" />
              Aberto desde 2006.
            </li>
            <li className="flex items-center gap-2">
              <Check className="text-red-500" />
              Equipe com mais de 10 veterinários.
            </li>
            <li className="flex items-center gap-2">
              <Check className="text-red-500" />
              Qualidade é nossa prioridade.
            </li>
          </ul>
          <div className="flex gap-2 ">
            <a
              data-aos="fade-up"
              data-aos-delay="500"
              target="_blank"
              href={`https://wa.me/351931360011?text=Olá vim pelo site do petShop e gostaria de conversar com você`}
              className="bg-[#E84C3D] text-white flex items-center gap-2 px-4 py-2 rounded-md w-fit"
            >
              <WhatsappLogoIcon className="w-5 h-5" />
              Contato via WhatsApp
            </a>
            <a
              href="#"
              className="flex items-center gap-2 px-4 py-2 rounded-md w-fit"
            >
              <MapPin className="w-5 h-5 text-black" />
              Endereço da Loja.
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
