import React from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Brush,
  Clock,
  CloudRain,
  Droplets,
  Home,
  Layers,
  Lock,
  Printer,
  Shield,
  Sparkles,
  Sun,
  Wind,
} from 'lucide-react';
import { Product } from '../../types';
import { SheetIcon, TechnicalSheet } from '../../data/technicalSheets';
import { downloadTechnicalSheetPdf } from '../../utils/downloadTdsPdf';
import logo from '../../assets/Logo-white-selecto.png';

const icons: Record<SheetIcon, React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
  shield: Shield,
  droplets: Droplets,
  badge: BadgeCheck,
  wind: Wind,
  home: Home,
  spark: Sparkles,
  clock: Clock,
  sun: Sun,
  rain: CloudRain,
  lock: Lock,
  layers: Layers,
  brush: Brush,
};

interface TechnicalSheetViewProps {
  product: Product;
  sheet: TechnicalSheet;
}

const TechnicalSheetView: React.FC<TechnicalSheetViewProps> = ({ product, sheet }) => {
  const printSheet = () => window.print();

  return (
    <div className="bg-white px-4 pb-16 pt-28 md:px-8">
      <div className="no-print mx-auto mb-6 flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/products"
          className="inline-flex items-center justify-center rounded-md border bg-white px-4 py-2 text-sm font-medium text-gray-900"
          style={{ borderColor: sheet.accent }}
        >
          Back to Products
        </Link>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={printSheet}
            className="inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-white shadow-md"
            style={{ backgroundColor: sheet.accent }}
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print TDS
          </button>
          <button
            type="button"
            onClick={() => downloadTechnicalSheetPdf(product, sheet)}
            className="inline-flex items-center justify-center rounded-md border bg-white px-4 py-2 text-sm font-medium text-gray-900"
            style={{ borderColor: sheet.accent }}
          >
            Download PDF
          </button>
        </div>
      </div>

      <article className="tds-sheet mx-auto max-w-5xl overflow-hidden rounded-xl bg-white shadow-md">
        <header className="grid items-center gap-6 px-5 py-8 text-white md:grid-cols-[minmax(0,1.2fr)_minmax(220px,0.8fr)] md:px-8" style={{ backgroundColor: sheet.accent }}>
          <div>
            <img src={logo} alt="Selecto Paints" className="h-12 w-auto" />
            <h1 className="mt-2 text-3xl font-bold leading-tight md:text-4xl">{product.name}</h1>
            <p className="mt-3 text-base font-medium md:text-lg">{sheet.headline}</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/95 md:text-base">{sheet.summary}</p>
          </div>
          <img
            src={product.imageUrl}
            alt={`${product.name} pack`}
            className="mx-auto h-56 w-full max-w-xs rounded-lg bg-white object-contain p-3 md:h-64"
          />
        </header>

        {!sheet.supplied && (
          <p className="border-y bg-gray-50 px-5 py-3 text-sm leading-relaxed text-gray-800 md:px-8" style={{ borderColor: sheet.accent }}>
            Recommended practice below follows the same technical table used for this range. Specific gravity, drying time, and re-coating time are the figures given for these products. Application, cleaner, covering, coats, and colour follow the product.
          </p>
        )}

        {sheet.features.length > 0 && (
          <section className="grid gap-4 px-5 py-6 sm:grid-cols-2 lg:grid-cols-3 md:px-8">
            {sheet.features.map((feature) => {
              const Icon = feature.icon ? icons[feature.icon] : null;
              return (
                <div key={feature.title} className="flex gap-3">
                  {Icon && (
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: sheet.accent }}>
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                  )}
                  <div>
                    <h2 className="text-sm font-semibold text-gray-900">{feature.title}</h2>
                    {feature.detail && <p className="mt-1 text-sm leading-relaxed text-gray-700">{feature.detail}</p>}
                  </div>
                </div>
              );
            })}
          </section>
        )}

        <section className="px-5 pb-8 md:px-8">
          <h2 className="rounded-md px-4 py-2 text-sm font-bold uppercase tracking-wide text-white" style={{ backgroundColor: sheet.accent }}>
            Technical data sheet
          </h2>
          {sheet.scope && (
            <div className="mt-5">
              <h3 className="text-base font-semibold text-gray-900">Product scope</h3>
              <p className="mt-2 max-w-4xl text-sm leading-relaxed text-gray-700 md:text-base">{sheet.scope}</p>
            </div>
          )}
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[320px] border-collapse text-left text-sm">
              <caption className="mb-2 text-left text-base font-semibold text-gray-900">Technical information</caption>
              <tbody>
                {sheet.specs.map((spec) => (
                  <tr key={spec.label} className="border-b" style={{ borderColor: sheet.accent }}>
                    <th scope="row" className="w-2/5 px-3 py-2 font-semibold text-white" style={{ backgroundColor: sheet.accent }}>
                      {spec.label}
                    </th>
                    <td className="px-3 py-2 text-gray-800">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="px-5 pb-8 md:px-8">
          <h2 className="rounded-md px-4 py-2 text-sm font-bold uppercase tracking-wide text-white" style={{ backgroundColor: sheet.accent }}>
            Surface preparation
          </h2>
          {sheet.surfaceIntro && <p className="mt-4 max-w-4xl text-sm leading-relaxed text-gray-700 md:text-base">{sheet.surfaceIntro}</p>}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {sheet.surfaceSections.map((section) => (
              <div key={section.title} className="rounded-lg border p-4" style={{ borderColor: sheet.accent }}>
                <h3 className="text-base font-semibold text-gray-900">{section.title}</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700">
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 pb-8 md:px-8">
          <h2 className="rounded-md px-4 py-2 text-sm font-bold uppercase tracking-wide text-white" style={{ backgroundColor: sheet.accent }}>
            Application
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700 md:text-base">
            {sheet.application.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          {sheet.applicationCues && (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {sheet.applicationCues.map((cue) => (
                <li key={cue} className="rounded-lg border px-3 py-3 text-center text-sm font-medium text-gray-800" style={{ borderColor: sheet.accent }}>
                  {cue}
                </li>
              ))}
            </ul>
          )}
        </section>

        {sheet.tools && sheet.tools.length > 0 && (
          <section className="px-5 pb-8 md:px-8">
            <h2 className="rounded-md px-4 py-2 text-sm font-bold uppercase tracking-wide text-white" style={{ backgroundColor: sheet.accent }}>
              Tools
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700 md:text-base">
              {sheet.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="grid gap-6 px-5 pb-8 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="rounded-md px-4 py-2 text-sm font-bold uppercase tracking-wide text-white" style={{ backgroundColor: sheet.accent }}>
              Safety and handling precautions
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700">
              {sheet.safety.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="rounded-md px-4 py-2 text-sm font-bold uppercase tracking-wide text-white" style={{ backgroundColor: sheet.accent }}>
              Storage
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700">
              {sheet.storage.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
        </section>

        {sheet.footerNotes.length > 0 && (
          <ul className="grid gap-2 px-5 pb-6 text-sm font-semibold text-white sm:grid-cols-2 lg:grid-cols-4 md:px-8" style={{ backgroundColor: sheet.accent }}>
            {sheet.footerNotes.map((note) => (
              <li key={note} className="py-4 text-center">
                {note}
              </li>
            ))}
          </ul>
        )}
      </article>
    </div>
  );
};

export default TechnicalSheetView;
