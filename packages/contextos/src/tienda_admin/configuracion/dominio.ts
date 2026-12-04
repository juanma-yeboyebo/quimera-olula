import { MetaModelo } from "@olula/lib/dominio.ts";
import { CambiosConfiguracion, EdicionConfiguracion, WebsiteConfiguracion } from "./diseño.ts";

export const edicionDeWebsite = (w: WebsiteConfiguracion): EdicionConfiguracion => ({
    tpvPuntoVentaId: w.tpvPuntoVentaId ?? "",
    tpvAgenteId: w.tpvAgenteId ?? "",
    usuarioNotificacionesId: w.usuarioNotificacionesId ?? "",
    nombreUsuarioNotificaciones: w.usuarioNotificacionesId ?? "",
});

export const metaEdicionConfiguracion: MetaModelo<EdicionConfiguracion> = {
    campos: {
        tpvPuntoVentaId: { tipo: "selector" },
        tpvAgenteId: { tipo: "selector" },
        usuarioNotificacionesId: {},
        nombreUsuarioNotificaciones: {},
    },
};

export const cambiosDeEdicion = (e: EdicionConfiguracion): CambiosConfiguracion => ({
    tpvPuntoVentaId: e.tpvPuntoVentaId || null,
    tpvAgenteId: e.tpvAgenteId || null,
    usuarioNotificacionesId: e.usuarioNotificacionesId || null,
});
