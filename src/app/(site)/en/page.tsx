import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Historia from "@/components/home/Historia";
import ProductosDestacados from "@/components/home/ProductosDestacados";
import PorQueElegirnos from "@/components/home/PorQueElegirnos";
import ProcesoArtesanal from "@/components/home/ProcesoArtesanal";
import VideoMuestra from "@/components/home/VideoMuestra";
import Opiniones from "@/components/home/Opiniones";
import CTA from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "ILLANTU — Handmade leather and alpaca fiber pieces",
  description:
    "Handmade pieces in natural leather and alpaca fiber, inspired by Cusco. Limited production, made by hand, for customers in Peru and around the world.",
  alternates: { canonical: "/en" },
};

export default function HomePageEN() {
  return (
    <>
      <Hero locale="en" />
      <Historia locale="en" />
      <ProductosDestacados locale="en" />
      <PorQueElegirnos locale="en" />
      <ProcesoArtesanal locale="en" />
      <VideoMuestra locale="en" />
      <Opiniones locale="en" />
      <CTA locale="en" />
    </>
  );
}
