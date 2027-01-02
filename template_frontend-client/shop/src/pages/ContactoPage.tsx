import { Accordion, AccordionDetails, AccordionSummary, Box, Button, ButtonBase, MenuItem, TextField, Typography } from "@mui/material";
import { useEffect, useState, type FormEvent } from "react";
import { AccessTime, Email, ExpandMore, LocationOn, Send } from "@mui/icons-material";
import { brandPalette } from "../theme/palette";
import { useShop } from "../context/ShopContext";

type Campos = {
  nombre: string;
  asunto: string;
  mensaje: string;
};

const ASUNTOS = ["Consultar un producto", "Pedido a medida", "Envíos", "Otro"];

// Textos de ejemplo: ajústalos a las condiciones reales de la tienda.
const PREGUNTAS = [
  {
    pregunta: "¿Cómo hago un pedido?",
    respuesta: "Envíanos el nombre del producto y la cantidad. Te confirmamos disponibilidad y precio.",
  },
  {
    pregunta: "¿Hacen piezas a medida?",
    respuesta: "Cuéntanos las medidas, la madera y el acabado que buscas, y te diremos si podemos hacerlo.",
  },
  {
    pregunta: "¿Realizan envíos?",
    respuesta: "Indícanos tu zona y te informamos las opciones de entrega y su costo.",
  },
  {
    pregunta: "¿Qué formas de pago aceptan?",
    respuesta: "Consúltanos las formas de pago disponibles antes de confirmar tu pedido.",
  },
  {
    pregunta: "¿Cómo cuido un producto de madera?",
    respuesta: "Límpialo con un paño suave apenas húmedo, sécalo enseguida y evita el sol directo y el calor.",
  },
];

const AYUDAS = [
  {
    asunto: "Consultar un producto",
    titulo: "Un producto del catálogo",
    texto: "Pregunta por medidas, materiales, acabados o disponibilidad.",
  },
  {
    asunto: "Pedido a medida",
    titulo: "Una pieza a medida",
    texto: "Cuéntanos el espacio, las medidas y el estilo que tienes en mente.",
  },
  {
    asunto: "Envíos",
    titulo: "Entregas y envíos",
    texto: "Indícanos tu zona para informarte las opciones y el costo.",
  },
];

const PASOS = [
  { titulo: "Cuéntanos tu idea", texto: "Envía tu consulta. Si tienes fotos o medidas, compártelas en la conversación." },
  { titulo: "Acordamos los detalles", texto: "Definimos juntos el modelo, el acabado, el precio y el plazo." },
  { titulo: "Recibe tu pieza", texto: "Coordinamos la entrega o el retiro cuando esté lista." },
];

const MapaUbicacion = () => {
  // Datos de contacto desde la configuración de la tienda (fuente única).
  const { config } = useShop();
  const direccion = config.contacto.direccion ?? "";
  const url = `https://www.google.com/maps?q=${encodeURIComponent(direccion)}&output=embed&hl=es`;

  return (
    <Box component="section" sx={{ mt: { xs: 7, md: 11 }, maxWidth: 900, mx: "auto", bgcolor: "#fff", border: `1px solid ${brandPalette.border}`, borderRadius: "20px", overflow: "hidden", p: { xs: 3, md: 6 } }}>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography component="h2" sx={{ fontSize: "2rem", fontWeight: 700, color: brandPalette.textPrimary, mb: 1 }}>
          Nuestra ubicación
        </Typography>
        <Typography sx={{ color: brandPalette.textSecondary }}>{direccion}</Typography>
      </Box>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: { xs: "auto", md: 16 / 9 },
          minHeight: { xs: 260, md: 360 },
          borderRadius: "12px",
          overflow: "hidden",
          border: `1px solid ${brandPalette.border}`,
          bgcolor: brandPalette.bg,
        }}
      >
        <iframe
          src={url}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0, display: "block" }}
          title={`Ubicación de ${config.nombre}`}
        />
      </Box>
    </Box>
  );
};

const ContactoPage = () => {
  const [form, setForm] = useState<Campos>({ nombre: "", asunto: "", mensaje: "" });
  const [intentado, setIntentado] = useState(false);
  // Identidad y contacto desde la configuración de la tienda (fuente única).
  const { config } = useShop();

  useEffect(() => {
    document.title = `Contacto — ${config.nombre}`;
  }, [config.nombre]);

  const vacio = (valor: string) => !valor.trim();

  const propsCampo = (campo: keyof Campos) => {
    const error = intentado && vacio(form[campo]);
    return {
      id: campo,
      name: campo,
      required: true,
      fullWidth: true,
      value: form[campo],
      onChange: (e: { target: { value: string } }) =>
        setForm((actual) => ({ ...actual, [campo]: e.target.value })),
      error,
      helperText: error ? "Campo obligatorio" : undefined,
    };
  };

  const manejarEnvio = (event: FormEvent) => {
    event.preventDefault();
    setIntentado(true);

    if (Object.values(form).some(vacio)) return;

    // No hay backend: se abre WhatsApp con el mensaje ya redactado.
    const texto = `*Nuevo contacto — ${config.nombre}*\n\n*Nombre:* ${form.nombre}\n*Asunto:* ${form.asunto}\n*Mensaje:* ${form.mensaje}`;
    const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const datos = [
    { titulo: "Visítanos", icono: <LocationOn />, texto: config.contacto.direccion ?? "" },
    { titulo: "Horario", icono: <AccessTime />, texto: config.contacto.horario ?? "" },
    { titulo: "Correo", icono: <Email />, texto: config.contacto.email ?? "", href: `mailto:${config.contacto.email ?? ""}` },
  ];

  return (
    <Box sx={{ flex: 1, width: "100%", bgcolor: brandPalette.bg }}>
      <Box
        component="main"
        sx={{
          boxSizing: "border-box",
          width: "100%",
          maxWidth: 1280,
          mx: "auto",
          px: { xs: 2, md: 3 },
          py: { xs: 5, md: 8 },
        }}
      >
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
          <Typography
            component="h1"
            sx={{ fontSize: { xs: "2.25rem", md: "3.25rem" }, fontWeight: 700, lineHeight: 1.15, color: brandPalette.textPrimary, mb: 1.5 }}
          >
            Hablemos de tu próxima pieza
          </Typography>
          <Typography sx={{ fontSize: "1.125rem", color: brandPalette.textSecondary }}>
            Cuéntanos qué buscas y te ayudamos a elegirlo.
          </Typography>
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" }, gap: 3, mb: 4 }}>
          {AYUDAS.map(({ asunto, titulo, texto }) => (
            <ButtonBase
              key={asunto}
              onClick={() => {
                setForm((actual) => ({ ...actual, asunto }));
                document.getElementById("consulta")?.scrollIntoView({ behavior: "smooth" });
              }}
              sx={{
                display: "block",
                textAlign: "left",
                p: 3,
                bgcolor: "#fff",
                border: `1px solid ${form.asunto === asunto ? brandPalette.accent : brandPalette.border}`,
                borderRadius: "12px",
                "&:hover, &.Mui-focusVisible": { borderColor: brandPalette.accent },
              }}
            >
              <Typography component="span" sx={{ display: "block", fontSize: "1.125rem", fontWeight: 700, color: brandPalette.textPrimary, mb: 1 }}>
                {titulo}
              </Typography>
              <Typography component="span" sx={{ display: "block", color: brandPalette.textSecondary }}>
                {texto}
              </Typography>
            </ButtonBase>
          ))}
        </Box>

        <Box
          id="consulta"
          sx={{
            scrollMarginTop: 96,
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 2fr) minmax(0, 3fr)" },
            bgcolor: "#fff",
            border: `1px solid ${brandPalette.border}`,
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >
          <Box sx={{ bgcolor: brandPalette.textPrimary, color: "#fff", p: { xs: 3, md: 6 } }}>
            <Typography component="h2" sx={{ fontSize: "1.5rem", fontWeight: 700, mb: 4 }}>
              Madera Fina
            </Typography>
            <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 4 }}>
              {datos.map(({ titulo, icono, texto, href }) => (
                <Box component="li" key={titulo} sx={{ display: "flex", gap: 2 }}>
                  <Box sx={{ display: "grid", placeItems: "center", flexShrink: 0, width: 44, height: 44, borderRadius: "50%", bgcolor: brandPalette.accent }}>
                    {icono}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 600 }}>{titulo}</Typography>
                    <Typography
                      component={href ? "a" : "p"}
                      href={href}
                      sx={{ m: 0, color: "inherit", opacity: 0.75, overflowWrap: "anywhere" }}
                    >
                      {texto}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

          <Box
            component="form"
            noValidate
            onSubmit={manejarEnvio}
            sx={{ display: "flex", flexDirection: "column", gap: 2.5, p: { xs: 3, md: 6 } }}
          >
            <Typography component="h2" sx={{ fontSize: "1.5rem", fontWeight: 700, color: brandPalette.textPrimary }}>
              Envíanos tu consulta
            </Typography>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" }, gap: 2.5, alignItems: "start" }}>
              <TextField label="Nombre" autoComplete="name" {...propsCampo("nombre")} />
              <TextField select label="Asunto" {...propsCampo("asunto")}>
                {ASUNTOS.map((asunto) => (
                  <MenuItem key={asunto} value={asunto}>
                    {asunto}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
            <TextField label="Mensaje" multiline minRows={6} {...propsCampo("mensaje")} />
            <Button
              type="submit"
              variant="contained"
              startIcon={<Send />}
              sx={{
                alignSelf: { xs: "stretch", sm: "flex-end" },
                bgcolor: brandPalette.accent,
                color: "#fff",
                fontWeight: 600,
                textTransform: "none",
                borderRadius: 8,
                px: 4,
                py: 1.25,
                "&:hover": { bgcolor: brandPalette.accentDark },
              }}
            >
              Enviar por WhatsApp
            </Button>
          </Box>
        </Box>

        <Box component="section" sx={{ mt: { xs: 7, md: 11 } }}>
          <Typography component="h2" sx={{ fontSize: "2rem", fontWeight: 700, textAlign: "center", color: brandPalette.textPrimary, mb: 5 }}>
            Cómo hacer tu pedido
          </Typography>
          <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" }, gap: 4 }}>
            {PASOS.map(({ titulo, texto }, i) => (
              <Box component="li" key={titulo} sx={{ textAlign: "center" }}>
                <Box sx={{ display: "grid", placeItems: "center", width: 48, height: 48, mx: "auto", mb: 2, borderRadius: "50%", bgcolor: brandPalette.accent, color: "#fff", fontWeight: 700 }}>
                  {i + 1}
                </Box>
                <Typography component="h3" sx={{ fontSize: "1.125rem", fontWeight: 700, color: brandPalette.textPrimary, mb: 1 }}>
                  {titulo}
                </Typography>
                <Typography sx={{ color: brandPalette.textSecondary, maxWidth: 320, mx: "auto" }}>{texto}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <MapaUbicacion />

        <Box component="section" sx={{ maxWidth: 800, mx: "auto", mt: { xs: 7, md: 11 } }}>
          <Typography
            component="h2"
            sx={{ fontSize: "2rem", fontWeight: 700, textAlign: "center", color: brandPalette.textPrimary, mb: 4 }}
          >
            Preguntas frecuentes
          </Typography>
          {PREGUNTAS.map(({ pregunta, respuesta }) => (
            <Accordion
              key={pregunta}
              disableGutters
              elevation={0}
              sx={{
                mb: 1.5,
                bgcolor: "#fff",
                border: `1px solid ${brandPalette.border}`,
                borderRadius: "12px !important",
                "&::before": { display: "none" },
              }}
            >
              <AccordionSummary expandIcon={<ExpandMore />} sx={{ px: 3, py: 1 }}>
                <Typography component="h3" sx={{ fontWeight: 600, color: brandPalette.textPrimary }}>
                  {pregunta}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 3, pt: 0, pb: 2.5 }}>
                <Typography sx={{ color: brandPalette.textSecondary }}>{respuesta}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default ContactoPage;