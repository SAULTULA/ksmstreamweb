import React from 'react';
import { DollarSign, Star, Calendar, Smartphone } from 'lucide-react';
import styles from './Summary.module.css';

export default function Summary() {
  return (
    <section id="comparativa" className={styles.summary}>
      <div className={styles['summary__container']}>
        <div className={styles['summary__header']}>
          <div className={styles['summary__tag']}>
            <DollarSign size={13} />
            <span>Resumen de Primer Pago</span>
          </div>
          <h2 className={styles['summary__title']}>
            ¿Cuánto abono el{' '}
            <span className={styles['summary__title-gradient']}>primer día?</span>
          </h2>
          <p className={styles['summary__subtitle']}>
            Todas las promociones incluyen 1 año de streaming (pagás 10 meses y te llevás 2 meses GRATIS) + desarrollo web y hosting.
          </p>
        </div>

        <div className={styles['summary__grid']}>
          {/* Plan Mensual: Stream + App PWA */}
          {/* Plan Básico $10.000 */}
          <div className={`${styles['summary__card']} ${styles['summary__card--monthly']}`}>
            <div className={styles['summary__card-header']}>
              <h3 className={styles['summary__card-plan']}>Plan Básico</h3>
              <div className={`${styles['summary__card-icon']} ${styles['summary__card-icon--monthly']}`}>
                <Smartphone size={20} />
              </div>
            </div>
            <hr className={styles['summary__card-divider']} />
            <div className={styles['summary__amount-row']}>
              <span className={styles['summary__amount-label']}>1er Mes GRATIS · Luego</span>
              <span className={`${styles['summary__amount']} ${styles['summary__amount--monthly']}`}>$10.000 ARS</span>
              <span className={styles['summary__amount-sub']}>Mensual · Reproductor, soporte y software de PC</span>
            </div>
            <hr className={styles['summary__card-divider']} />
            <p className={styles['summary__includes-label']}>Incluye:</p>
            <ul className={styles['summary__includes-list']}>
              {[
                '1er mes GRATIS contratando hoy',
                'Streaming HD SonicPanel mes a mes',
                'Oyentes ilimitados y tráfico no medido',
                'Reproductor web directo + SSL Seguro',
                'Software necesario para emitir desde PC',
                'Soporte para poner a funcionar la radio',
              ].map((item, i) => (
                <li key={i} className={styles['summary__includes-item']}>
                  <span className={styles['summary__includes-dot']} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Plan Pro $15.000 */}
          <div className={styles['summary__card']}>
            <div className={styles['summary__card-header']}>
              <h3 className={styles['summary__card-plan']}>Plan Pro</h3>
              <div className={`${styles['summary__card-icon']} ${styles['summary__card-icon--basic']}`}>
                <DollarSign size={20} />
              </div>
            </div>
            <hr className={styles['summary__card-divider']} />
            <div className={styles['summary__amount-row']}>
              <span className={styles['summary__amount-label']}>Abono Mensual</span>
              <span className={styles['summary__amount']}>$15.000 ARS</span>
              <span className={styles['summary__amount-sub']}>Igual que el Básico + AutoDJ 24/7 y Reproductor Avanzado</span>
            </div>
            <hr className={styles['summary__card-divider']} />
            <p className={styles['summary__includes-label']}>Incluye:</p>
            <ul className={styles['summary__includes-list']}>
              {[
                'Todo lo del Plan Básico ($10.000)',
                'AutoDJ 24/7 para radio automática',
                'Reproductor Avanzado + App Web PWA instalable',
                'Oyentes ilimitados + Estadísticas en vivo',
                'SSL Seguro y soporte técnico continuo',
              ].map((item, i) => (
                <li key={i} className={styles['summary__includes-item']}>
                  <span className={`${styles['summary__includes-dot']} ${styles['summary__includes-dot--cyan']}`} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Promo Anual $100.000 */}
          <div className={`${styles['summary__card']} ${styles['summary__card--pro']}`}>
            <div className={styles['summary__card-header']}>
              <h3 className={styles['summary__card-plan']}>Promo Anual</h3>
              <div className={`${styles['summary__card-icon']} ${styles['summary__card-icon--pro']}`}>
                <Star size={20} />
              </div>
            </div>
            <hr className={styles['summary__card-divider']} />
            <div className={styles['summary__amount-row']}>
              <span className={styles['summary__amount-label']}>Pago Único Anual</span>
              <span className={`${styles['summary__amount']} ${styles['summary__amount--pro']}`}>$100.000 ARS</span>
              <span className={styles['summary__amount-sub']}>Lo mismo que el Plan Pro con 2 meses gratis</span>
            </div>
            <hr className={styles['summary__card-divider']} />
            <p className={styles['summary__includes-label']}>Incluye:</p>
            <ul className={styles['summary__includes-list']}>
              {[
                '1 año completo de Plan Pro (10m + 2m gratis)',
                'AutoDJ 24/7 + Reproductor Avanzado + PWA',
                'Configuración del servidor SonicPanel',
                'Software de PC y soporte incluidos',
              ].map((item, i) => (
                <li key={i} className={styles['summary__includes-item']}>
                  <span className={`${styles['summary__includes-dot']} ${styles['summary__includes-dot--cyan']}`} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Aditamento Opcional: App Android */}
          <div className={`${styles['summary__card']} ${styles['summary__card--highlight']}`}>
            <div className={styles['summary__card-header']}>
              <h3 className={styles['summary__card-plan']}>Aditamento: App Android</h3>
              <div className={`${styles['summary__card-icon']} ${styles['summary__card-icon--bundle']}`}>
                <Smartphone size={20} />
              </div>
            </div>
            <hr className={styles['summary__card-divider']} />
            <div className={styles['summary__amount-row']}>
              <span className={styles['summary__amount-label']}>Módulo Opcional</span>
              <span className={`${styles['summary__amount']} ${styles['summary__amount--accent']}`}>+$100.000 ARS</span>
              <span className={styles['summary__amount-sub']}>Sumable a cualquiera de las 3 promociones</span>
            </div>
            <hr className={styles['summary__card-divider']} />
            <p className={styles['summary__includes-label']}>Incluye:</p>
            <ul className={styles['summary__includes-list']}>
              {[
                'App Android dedicada con logo y colores',
                'Entrega de archivo APK (para compartir)',
                'Entrega de paquete AAB (para Play Store)',
                'Entrega lista en 3 días hábiles',
                'Sin cuotas mensuales de mantenimiento',
              ].map((item, i) => (
                <li key={i} className={styles['summary__includes-item']}>
                  <span className={styles['summary__includes-dot']} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
