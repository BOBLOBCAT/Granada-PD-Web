import {siteConfig} from "@/config/site";
import {ActionLink} from "./Editorial";
export function GameAccess(){
 return <div id="acceso-roblox" className="gp-next"><div><p className="gp-kicker">PLATAFORMA / ROBLOX</p><h2>{siteConfig.links.game ? "Entra en Granada PD" : "Acceso al juego"}</h2><p>{siteConfig.links.game ? "Abre la ficha de la experiencia en Roblox y utiliza su botón de juego." : "El enlace directo de la experiencia todavía no está configurado en este portal. Puedes abrir Roblox o consultar la comunidad para localizar la ficha oficial."}</p></div><div className="gp-actions"><ActionLink label={siteConfig.links.game ? "Jugar en Roblox" : "Abrir Roblox"} href={siteConfig.links.game || "https://www.roblox.com/"}/><ActionLink label="Comunidad" href="/comunidad" secondary/></div></div>;
}
