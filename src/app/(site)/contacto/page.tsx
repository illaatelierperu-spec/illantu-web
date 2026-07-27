import type { Metadata } from "next";
import { Mail, Phone, Clock, Globe2 } from "lucide-react";
import ContactForm from "@/components/contacto/ContactForm";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbenos por WhatsApp, correo o el formulario. Atendemos exclusivamente a través de nuestra tienda online.",
};

export default function ContactoPage() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-content grid grid-cols-1 gap-16 md:grid-cols-2">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-cuero-600">
            Contacto
          </p>
          <h1 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
            Hablemos
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-tinta/70">
            Atendemos pedidos a través de nuestra tienda online. Realizamos envíos a todo el Perú y coordinamos envíos internacionales según el país de destino. Contáctanos por WhatsApp, correo electrónico o nuestras redes sociales; responderemos a la brevedad.
          </p>

          <ul className="mt-10 space-y-6">
            <li className="flex items-start gap-4">
              <Phone size={20} strokeWidth={1.5} className="mt-0.5 text-cuero-600" />
              <div>
                <p className="text-sm text-tinta/50">WhatsApp</p>
                <a href="https://wa.me/51943149387" className="text-tinta hover:text-cuero-600">
                  +51 943 149 387
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Mail size={20} strokeWidth={1.5} className="mt-0.5 text-cuero-600" />
              <div>
                <p className="text-sm text-tinta/50">Correo</p>
                <a href="mailto:hola@illantu.com" className="text-tinta hover:text-cuero-600">
                  illaatelier.peru@gmail.com

                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Clock size={20} strokeWidth={1.5} className="mt-0.5 text-cuero-600" />
              <div>
                <p className="text-sm text-tinta/50">Horario de atención</p>
                <p className="text-tinta">Lunes a sábado, 9:00 a.m. – 6:00 p.m. (hora de Perú)</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Globe2 size={20} strokeWidth={1.5} className="mt-0.5 text-cuero-600" />
              <div>
                <p className="text-sm text-tinta/50">Envíos</p>
                <p className="text-tinta">
                  Ofrecemos envíos nacionales e internacionales. Cada envío internacional 
                  se coordina con empresas de transporte confiables para garantizar una entrega segura y eficiente.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
