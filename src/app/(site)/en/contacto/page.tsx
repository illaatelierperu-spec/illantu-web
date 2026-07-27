import type { Metadata } from "next";
import { Mail, Phone, Clock, Globe2 } from "lucide-react";
import ContactForm from "@/components/contacto/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach us on WhatsApp, email, or the form below. We operate exclusively through our online store.",
  alternates: { canonical: "/en/contacto" },
};

export default function ContactoPageEN() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-content grid grid-cols-1 gap-16 md:grid-cols-2">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-cuero-600">
            Contact
          </p>
          <h1 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
            Let's talk
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-tinta/70">
            We don't have a physical store: we operate exclusively through
            our online store. Write to us through whichever channel you
            prefer and we'll get back to you as soon as possible.
          </p>

          <ul className="mt-10 space-y-6">
            <li className="flex items-start gap-4">
              <Phone size={20} strokeWidth={1.5} className="mt-0.5 text-cuero-600" />
              <div>
                <p className="text-sm text-tinta/50">WhatsApp</p>
                <a href="https://wa.me/51900000000" className="text-tinta hover:text-cuero-600">
                  +51 900 000 000
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Mail size={20} strokeWidth={1.5} className="mt-0.5 text-cuero-600" />
              <div>
                <p className="text-sm text-tinta/50">Email</p>
                <a href="mailto:hola@illantu.com" className="text-tinta hover:text-cuero-600">
                  hola@illantu.com
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Clock size={20} strokeWidth={1.5} className="mt-0.5 text-cuero-600" />
              <div>
                <p className="text-sm text-tinta/50">Hours</p>
                <p className="text-tinta">Monday to Saturday, 9:00 a.m. – 6:00 p.m. (Peru time)</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Globe2 size={20} strokeWidth={1.5} className="mt-0.5 text-cuero-600" />
              <div>
                <p className="text-sm text-tinta/50">Shipping</p>
                <p className="text-tinta">
                  We work with reliable carriers for domestic and international shipping.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <ContactForm locale="en" />
        </div>
      </div>
    </section>
  );
}
