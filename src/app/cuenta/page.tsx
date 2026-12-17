import type { Metadata } from "next";
 import { PageHero, Section, Cards, Notice } from "@/components/ui/Editorial";

 export const metadata: Metadata = {title: "Cuenta", description: "Granada PD se juega con tu cuenta de Roblox. Este portal ofrece recursos de ayuda y colaboración, pero no dispone de un sistema de autenticación propio conectado."};
 export default function Page() {
 return <><PageHero code={"Cuenta"} title={"Tu identidad"} accent={"en Roblox."} description={"Granada PD se juega con tu cuenta de Roblox. Este portal ofrece recursos de ayuda y colaboración, pero no dispone de un sistema de autenticación propio conectado."} actions={[
  {
    "label": "Ir a Roblox",
    "href": "https://www.roblox.com/",
    "secondary": false
  },
  {
    "label": "Solicitudes",
    "href": "/solicitudes",
    "secondary": true
  }
]}/>
 <Section label={"01 / SEGURIDAD"} title={"Gestiona tu acceso"}><Cards entries={[
  {
    "id": "roblox",
    "title": "Cuenta de Roblox",
    "text": "Accede a tu perfil, ajustes y opciones de seguridad desde la plataforma oficial. Nunca introduzcas tus credenciales en formularios no autorizados.",
    "action": {
      "href": "https://www.roblox.com/",
      "label": "Abrir Roblox"
    }
  },
  {
    "id": "recuperacion",
    "title": "Recuperación de cuenta",
    "text": "Si has perdido acceso, contacta con el soporte oficial de Roblox. El equipo de Granada PD no necesita conocer tus contraseñas ni tus códigos.",
    "action": {
      "href": "https://www.roblox.com/support",
      "label": "Soporte de Roblox"
    }
  },
  {
    "id": "comunidad",
    "title": "Identidad de comunidad",
    "text": "Si necesitas consultar un rol de Discord o una candidatura, utiliza los canales oficiales del proyecto. No se simulan sesiones de usuario ni se guardan credenciales.",
    "action": {
      "href": "/comunidad",
      "label": "Comunidad"
    }
  }
]}/></Section><Section label={"02 / PORTAL"} title={"Área personal"}><Notice>El inicio de sesión del portal no está configurado. No se ofrece un botón de autenticación ficticio. Las solicitudes siguen disponibles a través de su formulario externo.</Notice></Section>
 </>;
 }
