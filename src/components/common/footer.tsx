"use client";

import { MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { useAboutModal } from "@/src/contexts/about-modal-context";

import Logo from "./logo";
import { SocialMediaIcons } from "./social-media-icons";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { openModal } = useAboutModal();

  return (
    <footer className="mt-35 border-t border-gray-200 bg-linear-to-b from-gray-50 to-gray-100 dark:border-gray-800 dark:from-gray-900 dark:to-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Estilo que veste você. Qualidade premium, preços acessíveis e moda
              que transforma.
            </p>
            {/* Social Media */}
            <div className="pt-2">
              <SocialMediaIcons size="sm" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-gray-900 dark:text-white">
              Links Rápidos
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="group flex items-center gap-2 text-sm text-gray-600 transition-colors duration-200 hover:text-black dark:text-gray-400 dark:hover:text-white"
                >
                  <span className="h-0.5 w-0 bg-black transition-all duration-200 group-hover:w-4 dark:bg-white"></span>
                  Início
                </Link>
              </li>

              <li>
                <Link
                  href="/my-orders"
                  className="group flex items-center gap-2 text-sm text-gray-600 transition-colors duration-200 hover:text-black dark:text-gray-400 dark:hover:text-white"
                >
                  <span className="h-0.5 w-0 bg-black transition-all duration-200 group-hover:w-4 dark:bg-white"></span>
                  Meus Pedidos
                </Link>
              </li>
              <li>
                <button
                  onClick={openModal}
                  className="group flex w-full items-center gap-2 text-left text-sm text-gray-600 transition-colors duration-200 hover:text-black dark:text-gray-400 dark:hover:text-white"
                >
                  <span className="h-0.5 w-0 bg-black transition-all duration-200 group-hover:w-4 dark:bg-white"></span>
                  Sobre Nós
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-gray-900 dark:text-white">
              Atendimento
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/shipping"
                  className="group flex items-center gap-2 text-sm text-gray-600 transition-colors duration-200 hover:text-black dark:text-gray-400 dark:hover:text-white"
                >
                  <span className="h-0.5 w-0 bg-black transition-all duration-200 group-hover:w-4 dark:bg-white"></span>
                  Envio e Entrega
                </Link>
              </li>

              <li>
                <Link
                  href="/privacy"
                  className="group flex items-center gap-2 text-sm text-gray-600 transition-colors duration-200 hover:text-black dark:text-gray-400 dark:hover:text-white"
                >
                  <span className="h-0.5 w-0 bg-black transition-all duration-200 group-hover:w-4 dark:bg-white"></span>
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-gray-900 dark:text-white">
              Contato
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gray-600 dark:text-gray-400" />
                <a
                  href="tel:+5511999999999"
                  className="text-sm text-gray-600 transition-colors duration-200 hover:text-black dark:text-gray-400 dark:hover:text-white"
                >
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gray-600 dark:text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Belo Horizonte, MG
                  <br />
                  Brasil
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 py-6 dark:border-gray-800">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-xs text-gray-600 dark:text-gray-400">
              © {currentYear} <span className="font-semibold">BEWEAR</span>.
              Todos os direitos reservados.
            </p>
            <div className="flex gap-6">
              <Link
                href="/terms"
                className="text-xs text-gray-600 transition-colors duration-200 hover:text-black dark:text-gray-400 dark:hover:text-white"
              >
                Termos de Uso
              </Link>
              <Link
                href="/privacy"
                className="text-xs text-gray-600 transition-colors duration-200 hover:text-black dark:text-gray-400 dark:hover:text-white"
              >
                Privacidade
              </Link>
              <Link
                href="/cookies"
                className="text-xs text-gray-600 transition-colors duration-200 hover:text-black dark:text-gray-400 dark:hover:text-white"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
