import Hero from "@/components/home/Hero";
import Historia from "@/components/home/Historia";
import ProductosDestacados from "@/components/home/ProductosDestacados";
import PorQueElegirnos from "@/components/home/PorQueElegirnos";
import ProcesoArtesanal from "@/components/home/ProcesoArtesanal";
import VideoMuestra from "@/components/home/VideoMuestra";
import Opiniones from "@/components/home/Opiniones";
import CTA from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Historia />
      <ProductosDestacados />
      <PorQueElegirnos />
      <ProcesoArtesanal />
      <VideoMuestra />
      <Opiniones />
      <CTA />
    </>
  );
}
