import React from 'react';
import { CheckCircle2, Zap, Star, MessageCircle, ArrowRight, Layers, Sparkles, Calendar, PlusCircle, RefreshCw, Smartphone } from 'lucide-react';
import styles from './Pricing.module.css';

const PLAN_BASICO_FEATURES = [
  { text: '🔥 1er mes GRATIS contratando hoy (desde el Mes 2: $10.000 ARS/mes)', ok: true, highlight: true },
  { text: 'Servidor Icecast / Shoutcast SonicPanel HD', ok: true },
  { text: 'Oyentes Simultáneos Ilimitados + Tráfico no medido', ok: true },
  { text: 'Reproductor web directo + Certificado SSL (HTTPS)', ok: true },
  { text: 'Software necesario para emitir desde PC incluido', ok: true },
  { text: 'Soporte técnico para poner a funcionar tu radio', ok: true },
  { text: 'Opción de sumar RadioCelKSM para emitir desde el celular', ok: true },
];

const PLAN_PRO_FEATURES = [
  { text: 'Todo lo incluido en el Plan Básico ($10.000)', ok: true, highlight: true },
  { text: 'AutoDJ 24/7 para programar música automática sin PC encendida', ok: true, highlight: true },
  { text: 'Reproductor Avanzado + App Web PWA instalable (Android, iOS, PC)', ok: true, highlight: true },
  { text: 'Servidor Icecast / Shoutcast SonicPanel HD + SSL (HTTPS)', ok: true },
  { text: 'Oyentes Simultáneos Ilimitados + Estadísticas en tiempo real', ok: true },
  { text: 'Soporte técnico y software para emitir desde PC incluidos', ok: true },
];

const PROMO_ANUAL_FEATURES = [
  { text: 'Exactamente lo mismo que el Plan Pro ($15.000/mes)', ok: true, highlight: true },
  { text: '1 Año de Streaming HD (Pagás 10 meses + 2 meses GRATIS)', ok: true, highlight: true },
  { text: 'AutoDJ 24/7 + Reproductor Avanzado + App Web PWA instalable', ok: true, highlight: true },
  { text: 'Servidor Icecast / Shoutcast SonicPanel HD + SSL (HTTPS)', ok: true },
  { text: 'Oyentes Simultáneos Ilimitados + Estadísticas en tiempo real', ok: true },
  { text: 'Soporte técnico y software para emitir desde PC incluidos', ok: true },
];

const PROMO1_FEATURES = [
  { text: '1 Año de Streaming HD (Pagás 10 meses + 2 meses GRATIS)', ok: true, highlight: true },
  { text: 'Se abona 70% al iniciar y el resto al finalizar con la entrega de la URL real y todo conectado', ok: true, highlight: true },
  { text: 'Servidor Icecast / Shoutcast SonicPanel', ok: true },
  { text: 'Oyentes Simultáneos Ilimitados', ok: true },
  { text: 'Desarrollo Web Personalizado a Medida GRATIS', ok: true },
  { text: 'App Web PWA instalable GRATIS', ok: true },
  { text: 'Dominio por cuenta del cliente (nosotros lo delegamos y vinculamos)', ok: true },
  { text: 'Botón directo de WhatsApp y enlaces a redes', ok: true },
  { text: 'Subida y Hosting incluido', ok: true },
  { text: 'Mantenimiento técnico del primer año incluido', ok: true },
  { text: 'Estructura Web Modular (permite módulos opcionales)', ok: true, highlight: true },
  { text: 'Renovación al 2° año: Stream ajustado + $50.000 mantenimiento', ok: true, highlight: true },
  { text: 'Estadísticas Gráficas en tiempo real + SSL', ok: true },
];

const OPTIONAL_MODULES = [
  {
    name: 'Módulo Contador de Visitas',
    desc: 'Muestra en vivo la cantidad de oyentes y visitas a tu plataforma web.',
    promo1: '+$50.000 ARS',
    promo3: '+$80.000 ARS',
  },
  {
    name: 'Módulo Sectores para Publicidad',
    desc: 'Banners y espacios exclusivos para monetizar tu radio con anunciantes locales.',
    promo1: '+$50.000 ARS',
    promo3: '+$80.000 ARS',
  },
  {
    name: 'Módulo Feeds Facebook / Ventana YouTube',
    desc: 'Integración de publicaciones de Facebook o ventana de video en vivo de tu canal de YouTube.',
    promo1: '+$150.000 ARS',
    promo3: '+$180.000 ARS',
  },
];

const WA_MSG_BASICO = encodeURIComponent('Hola KSM Servicios! Quiero contratar el Plan Básico de Streaming ($10.000/mes con 1er mes GRATIS). ¿Me pueden asesorar?');
const WA_MSG_PRO = encodeURIComponent('Hola KSM Servicios! Quiero contratar el Plan Pro de Streaming ($15.000/mes con AutoDJ y Reproductor Avanzado). ¿Me pueden asesorar?');
const WA_MSG_ANUAL = encodeURIComponent('Hola KSM Servicios! Quiero contratar la Promo Anual de Streaming ($100.000 ARS - Plan Pro completo con 2 meses gratis). ¿Me pueden asesorar?');
const WA_MSG_PROMO1 = encodeURIComponent('Hola KSM Servicios! Quiero contratar la Promo 1: Web Modular Personalizada ($200.000 ARS - 70% al iniciar y resto contra entrega con URL real). ¿Me pueden asesorar?');
const WA_BASE = 'https://wa.me/5491166508379?text=';

export default function Pricing() {
  return (
    <section id="planes" className={styles.pricing}>
      <div className={styles['pricing__container']}>
        <div className={styles['pricing__header']}>
          <div className={styles['pricing__tag']}>
            <Zap size={13} />
            <span>Streaming de Audio Profesional</span>
          </div>
          <h2 className={styles['pricing__title']}>
            Plan Mensual y{' '}
            <span className={styles['pricing__title-gradient']}>Promociones Anuales</span>
          </h2>
          <p className={styles['pricing__subtitle']}>
            Elegí entre nuestro Plan Mensual con App Web PWA instalable en cualquier dispositivo o las Promociones Anuales con desarrollo web bonificado y 2 meses gratis.
          </p>
        </div>

        {/* ===== CARDS GRID ===== */}
        <div className={styles['pricing__grid']}>
          {/* ===== PLAN BÁSICO: $10.000/MES ===== */}
          <article className={`${styles['pricing__card']} ${styles['pricing__card--monthly']}`}>
            <div className={styles['pricing__plan-badge--monthly']}>
              <Zap size={12} />
              <span>1er Mes Gratis</span>
            </div>

            <div>
              <p className={`${styles['pricing__plan-name']} ${styles['pricing__plan-name--monthly']}`}>
                Plan Básico Streaming
              </p>
              <p className={styles['pricing__plan-desc']}>
                1er mes GRATIS contratando hoy. Incluye reproductor web, soporte y software para emitir desde PC.
              </p>
            </div>

            <div className={styles['pricing__price-block']}>
              <p className={styles['pricing__first-payment-label']}>Desde el Mes 2</p>
              <div className={styles['pricing__first-payment-amount']}>
                <span className={styles['pricing__currency']}>$</span>
                <span className={styles['pricing__amount']}>10.000</span>
              </div>
              <p className={styles['pricing__period']}>ARS / mes · 1er mes bonificado $0</p>
              <p className={styles['pricing__monthly-note']}>🎙️ Software PC incluido · Opción de sumar RadioCelKSM</p>
            </div>

            <ul className={styles['pricing__feature-list']}>
              {PLAN_BASICO_FEATURES.map((f, i) => (
                <li key={i} className={`${styles['pricing__feature-item']} ${f.highlight ? styles['pricing__feature-item--highlight'] : ''}`}>
                  <CheckCircle2 size={16} className={styles['pricing__feature-icon']} />
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>

            <a
              href={`${WA_BASE}${WA_MSG_BASICO}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles['pricing__cta']} ${styles['pricing__cta--monthly']}`}
            >
              <MessageCircle size={17} />
              <span>Contratar Plan Básico ($10.000)</span>
            </a>
          </article>

          {/* ===== PLAN PRO: $15.000/MES ===== */}
          <article className={styles['pricing__card']}>
            <div className={styles['pricing__plan-badge']}>
              <Smartphone size={12} />
              <span>AutoDJ + Repro Avanzado</span>
            </div>

            <div>
              <p className={styles['pricing__plan-name']}>Plan Pro Streaming</p>
              <p className={styles['pricing__plan-desc']}>
                Igual que el Plan Básico, sumando AutoDJ 24/7 y Reproductor Avanzado con App Web PWA.
              </p>
            </div>

            <div className={styles['pricing__price-block']}>
              <p className={styles['pricing__first-payment-label']}>Abono Mensual</p>
              <div className={styles['pricing__first-payment-amount']}>
                <span className={styles['pricing__currency']}>$</span>
                <span className={styles['pricing__amount']}>15.000</span>
              </div>
              <p className={styles['pricing__period']}>ARS / mes · Sin permanencia obligatoria</p>
              <p className={styles['pricing__monthly-note']}>🤖 Incluye AutoDJ 24/7 y Reproductor Avanzado PWA</p>
            </div>

            <ul className={styles['pricing__feature-list']}>
              {PLAN_PRO_FEATURES.map((f, i) => (
                <li key={i} className={`${styles['pricing__feature-item']} ${f.highlight ? styles['pricing__feature-item--highlight'] : ''}`}>
                  <CheckCircle2 size={16} className={styles['pricing__feature-icon']} />
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>

            <a
              href={`${WA_BASE}${WA_MSG_PRO}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles['pricing__cta']} ${styles['pricing__cta--basic']}`}
            >
              <MessageCircle size={17} />
              <span>Contratar Plan Pro ($15.000)</span>
            </a>
          </article>

          {/* ===== PROMO ANUAL: $100.000/AÑO ===== */}
          <article className={`${styles['pricing__card']} ${styles['pricing__card--pro']}`}>
            <div className={styles['pricing__recommended-badge']}>
              <Star size={12} fill="currentColor" />
              <span>2 Meses Gratis · Anual</span>
            </div>

            <div>
              <p className={`${styles['pricing__plan-name']} ${styles['pricing__plan-name--pro']}`}>
                Promo Anual (Plan Pro)
              </p>
              <p className={styles['pricing__plan-desc']}>
                Exactamente lo mismo que el Plan Pro ($15.000/mes), con 2 meses gratis en pago único anual.
              </p>
            </div>

            <div className={styles['pricing__price-block']}>
              <p className={styles['pricing__first-payment-label']}>Pago Único Anual</p>
              <div className={styles['pricing__first-payment-amount']}>
                <span className={styles['pricing__currency']}>$</span>
                <span className={styles['pricing__amount']}>100.000</span>
              </div>
              <p className={styles['pricing__period']}>ARS · 1 año completo (10 meses + 2 meses gratis)</p>
              <p className={styles['pricing__monthly-note']}>🎁 Incluye AutoDJ 24/7 + Reproductor Avanzado + App PWA</p>
            </div>

            <ul className={styles['pricing__feature-list']}>
              {PROMO_ANUAL_FEATURES.map((f, i) => (
                <li key={i} className={`${styles['pricing__feature-item']} ${f.highlight ? styles['pricing__feature-item--highlight'] : ''}`}>
                  <CheckCircle2 size={16} className={styles['pricing__feature-icon']} />
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>

            <a
              href={`${WA_BASE}${WA_MSG_ANUAL}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles['pricing__cta']} ${styles['pricing__cta--pro']}`}
            >
              <ArrowRight size={17} />
              <span>Contratar Promo Anual ($100.000)</span>
            </a>
          </article>

          {/* ===== PROMO 1: WEB MODULAR PERSONALIZADA ===== */}
          <article className={`${styles['pricing__card']} ${styles['pricing__card--pro']}`}>
            <div className={styles['pricing__recommended-badge']}>
              <Sparkles size={12} />
              <span>Web + Stream · Contado</span>
            </div>

            <div>
              <p className={`${styles['pricing__plan-name']} ${styles['pricing__plan-name--pro']}`}>
                Promo Web Modular Personalizada
              </p>
              <p className={styles['pricing__plan-desc']}>
                Diseño web a medida con identidad propia + 1 año de stream, listo para sumar módulos avanzados.
              </p>
            </div>

            <div className={styles['pricing__price-block']}>
              <p className={styles['pricing__first-payment-label']}>Inversión Total Contado</p>
              <div className={styles['pricing__first-payment-amount']}>
                <span className={styles['pricing__currency']}>$</span>
                <span className={styles['pricing__amount']}>200.000</span>
              </div>
              <p className={styles['pricing__period']}>ARS · 1 año completo de stream + web personalizada</p>
              <p className={styles['pricing__monthly-note']}>🤝 Se abona 70% al iniciar y el resto al finalizar con URL real y todo conectado</p>
            </div>

            <ul className={styles['pricing__feature-list']}>
              {PROMO1_FEATURES.map((f, i) => (
                <li key={i} className={`${styles['pricing__feature-item']} ${f.highlight ? styles['pricing__feature-item--highlight'] : ''}`}>
                  <CheckCircle2 size={16} className={styles['pricing__feature-icon']} />
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>

            <a
              href={`${WA_BASE}${WA_MSG_PROMO1}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles['pricing__cta']} ${styles['pricing__cta--pro']}`}
            >
              <ArrowRight size={17} />
              <span>Contratar Web Modular ($200.000)</span>
            </a>
          </article>
        </div>

        {/* ===== MÓDULOS OPCIONALES WEB MODULAR ===== */}
        <div className={styles['pricing__modules-section']}>
          <div className={styles['pricing__modules-header']}>
            <div className={styles['pricing__modules-tag']}>
              <Layers size={14} />
              <span>Web Modular — Personalizá tu Radio</span>
            </div>
            <h3 className={styles['pricing__modules-title']}>
              Módulos Opcionales Disponibles (Promos 1 y 3)
            </h3>
            <p className={styles['pricing__modules-desc']}>
              Los módulos opcionales se abonan en <strong>1 solo pago al contratar</strong> (en Promo 3 no se financian en cuotas):
            </p>
          </div>

          <div className={styles['pricing__modules-grid']}>
            {OPTIONAL_MODULES.map((m, idx) => (
              <div key={idx} className={styles['pricing__module-card']}>
                <div className={styles['pricing__module-icon-wrap']}>
                  <PlusCircle size={20} />
                </div>
                <h4 className={styles['pricing__module-name']}>{m.name}</h4>
                <p className={styles['pricing__module-text']}>{m.desc}</p>
                <div className={styles['pricing__module-pricing']}>
                  <div className={styles['pricing__module-price-item']}>
                    <span className={styles['pricing__module-price-label']}>Con Promo 1 (Contado):</span>
                    <strong className={styles['pricing__module-price-val']}>{m.promo1}</strong>
                  </div>
                  <div className={styles['pricing__module-price-item']}>
                    <span className={styles['pricing__module-price-label']}>Con Promo 3 (1 solo pago):</span>
                    <strong className={styles['pricing__module-price-val']}>{m.promo3}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== RENOVACIÓN 2DO AÑO ===== */}
        <div className={styles['pricing__renewal-box']}>
          <div className={styles['pricing__renewal-icon']}>
            <RefreshCw size={24} />
          </div>
          <div className={styles['pricing__renewal-content']}>
            <h4 className={styles['pricing__renewal-title']}>
              Renovación a partir del Segundo Año (Aplica a Promo 1, Promo 3 y Promo 2)
            </h4>
            <p className={styles['pricing__renewal-desc']}>
              Al vencer el primer año de servicio bonificado, tanto en la Opción 1 como en la Opción 3 y 2, el cliente abona:
            </p>
            <div className={styles['pricing__renewal-items']}>
              <div className={styles['pricing__renewal-item']}>
                <strong>Stream anual completo (12 meses):</strong> Valor ajustado anualmente según inflación (estimado entre $60.000 y $80.000 ARS).
              </div>
              <div className={styles['pricing__renewal-item']}>
                <strong>Costo de mantenimiento anual:</strong> $50.000 ARS por año (soporte técnico prioritario, hosting y actualizaciones).
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
