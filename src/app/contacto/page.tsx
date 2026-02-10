import { Phone, Mail, MessageCircle, MapPin, ExternalLink } from "lucide-react";

export default function Contacto() {
  const contactMethods = [
    {
      title: "WhatsApp",
      description: "Respuesta inmediata por chat.",
      icon: <MessageCircle className="w-6 h-6 text-green-500" />,
      color: "hover:border-green-500/50 hover:shadow-green-500/10",
      actions: [
        { label: "+593 0987980898", link: "https://wa.me/593987980898", bg: "bg-green-600 hover:bg-green-700" },
        { label: "+593 0987991506", link: "https://wa.me/593987991506", bg: "bg-green-600 hover:bg-green-700" },
      ]
    },
    {
      title: "Teléfono",
      description: "Llámanos para urgencias.",
      icon: <Phone className="w-6 h-6 text-blue-500" />,
      color: "hover:border-blue-500/50 hover:shadow-blue-500/10",
      actions: [
        { label: "+593 0987980898", link: "tel:+593987980898", bg: "bg-blue-600 hover:bg-blue-700" },
        { label: "+593 0987991506", link: "tel:+593987991506", bg: "bg-blue-600 hover:bg-blue-700" },
      ]
    },
    {
      title: "Email",
      value: "servicio@tuempresa.com",
      description: "Para presupuestos detallados.",
      icon: <Mail className="w-6 h-6 text-indigo-500" />,
      link: "mailto:servicio@tuempresa.com",
      color: "hover:border-indigo-500/50 hover:shadow-indigo-500/10"
    },
    {
      title: "Ubicación",
      value: "Calle Falsa 123, CABA",
      description: "Visítanos en nuestro local.",
      icon: <MapPin className="w-6 h-6 text-red-500" />,
      link: "https://maps.google.com",
      color: "hover:border-red-500/50 hover:shadow-red-500/10"
    }
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-white dark:bg-zinc-950">
      {/* Fondo decorativo optimizado */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-50/50 via-transparent to-transparent dark:from-blue-900/10"></div>
      
      <section className="mx-auto max-w-6xl px-6 py-24">
        <header className="max-w-3xl mb-16">
          <span className="mb-4 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            Contacto directo
          </span>
          <h1 className="text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
            ¿Listo para volver a <span className="text-blue-600 dark:text-blue-500">conectarte?</span>
          </h1>
          <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400">
            Estamos listos para reparar tu equipo. Elige el canal que prefieras y te daremos una solución técnica profesional.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactMethods.map((method, i) => (
            <div
              key={i}
              className={`group relative flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 dark:border-zinc-800 dark:bg-zinc-900/50 ${method.color}`}
            >
              <div>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-50 dark:bg-zinc-800 transition-transform group-hover:scale-110">
                  {method.icon}
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{method.title}</h3>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {method.description}
                </p>
              </div>

              <div className="mt-6">
                {method.actions ? (
                  <div className="flex flex-wrap gap-2">
                    {method.actions.map((action, j) => (
                      <a
                        key={j}
                        href={action.link}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-white transition-all ${action.bg}`}
                      >
                        {action.label}
                      </a>
                    ))}
                  </div>
                ) : (
                  <a
                    href={method.link}
                    target="_blank"
                    className="group/btn flex items-center justify-between rounded-xl bg-zinc-100 px-4 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700"
                  >
                    <span className="truncate">{method.value}</span>
                    <ExternalLink className="h-4 w-4 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Banner de Horarios Pro */}
        <div className="mt-20 overflow-hidden rounded-[2.5rem] bg-zinc-900 p-1 text-center dark:bg-zinc-100">
          <div className="rounded-[2.4rem] border border-white/10 px-8 py-10 dark:border-zinc-900/10">
            <h4 className="text-2xl font-bold text-white dark:text-zinc-900">Horarios de Atención</h4>
            <div className="mt-4 flex flex-col justify-center gap-4 text-zinc-400 sm:flex-row sm:gap-12 dark:text-zinc-600">
              <p><span className="font-bold text-white dark:text-zinc-900">Lun - Vie:</span> 09:00 — 18:00</p>
              <div className="hidden h-6 w-px bg-zinc-700 sm:block dark:bg-zinc-300"></div>
              <p><span className="font-bold text-white dark:text-zinc-900">Sábados:</span> 10:00 — 14:00</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}