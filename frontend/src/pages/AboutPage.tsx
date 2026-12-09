import React, { useEffect, useState } from 'react';
import { Factory, Layers, BadgeCheck } from 'lucide-react';
import ceoImg from '../assets/ceo.png';
import sinceImg from '../assets/about/fact-since-1996.jpg';
import surfacesImg from '../assets/about/fact-every-surface.jpg';
import careImg from '../assets/about/fact-made-with-care.jpg';
import emulsionImg from '../assets/products/pack-wall-emulsion.jpg';
import densityClip from '../assets/products/wall-emulsion-density-open.mp4';
import FAQ from '../components/FAQ';

const facts = [
  {
    label: 'Since 1996',
    text: 'From a local works to a full range of finishes.',
    image: sinceImg,
    alt: 'Paint mixing tanks and tins in the Selecto plant',
    icon: Factory,
  },
  {
    label: 'Every surface',
    text: 'Interior, exterior, wood, and metal.',
    image: surfacesImg,
    alt: 'Painted walls, a wooden door, and a metal railing',
    icon: Layers,
  },
  {
    label: 'Made with care',
    text: 'Checked batches and lower-impact formulas.',
    image: careImg,
    alt: 'Open tins of paint beside colour swatches',
    icon: BadgeCheck,
  },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  return reduced;
}

const AboutPage = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="about-page bg-gradient-to-r from-blue-50 to-gray-50 pt-28">
      <section className="mx-auto max-w-5xl px-4 pb-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 md:text-5xl">
            About{' '}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Selecto Paints
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-gray-700 md:text-lg">
            Selecto makes paint that protects a surface and keeps the colour honest for years. The work is simple: a dependable finish, mixed and checked before it leaves the plant.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-10 sm:grid-cols-3 md:px-8" aria-label="Selecto at a glance">
        {facts.map((fact) => {
          const Icon = fact.icon;
          return (
            <article key={fact.label} className="about-fact overflow-hidden rounded-xl bg-white shadow-md">
              <div className="relative h-44">
                <img src={fact.image} alt={fact.alt} className="h-full w-full object-cover" />
                <span className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-white text-blue-600 shadow-md">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <div className="px-5 py-5 text-center">
                <h2 className="text-lg font-semibold text-gray-900">{fact.label}</h2>
                <p className="mt-1 text-sm leading-relaxed text-gray-700">{fact.text}</p>
              </div>
            </article>
          );
        })}
      </section>

      <section className="mx-auto max-w-5xl px-4 py-6 md:px-8">
        <div className="about-mission rounded-xl bg-white px-6 py-10 text-center shadow-md md:px-16 md:py-14">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">Our mission</h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-gray-900 md:text-2xl md:leading-snug">
            The aim is to give people colour they can live with, and a coating that stands up to weather, washing, and time.
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-700 md:text-lg">
            Quality, a lighter footprint, and a clear answer when someone asks for advice are the standards the team works to. The range covers rooms, outside walls, woodwork, and metal. Each batch is made in controlled conditions so the colour in the tin matches the colour on the wall.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 md:px-8">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">Research &amp; development</h2>
            <p className="mt-4 text-base leading-relaxed text-gray-700 md:text-lg">
              Each finish is formulated, then checked for density and consistency before it is packed. Those checks keep a batch even from the first tin to the last, so the coating on the wall matches the one that left the plant.
            </p>
          </div>
          <figure className="overflow-hidden rounded-xl bg-white shadow-md">
            {reducedMotion ? (
              <img
                src={emulsionImg}
                alt="Selecto Premium Wall Emulsion bucket"
                className="aspect-square w-full object-contain"
              />
            ) : (
              <video
                className="aspect-square w-full object-contain"
                autoPlay
                muted
                loop
                playsInline
                poster={emulsionImg}
                aria-label="A density rod dips into an open tin of Selecto Premium Wall Emulsion and lifts out"
              >
                <source src={densityClip} type="video/mp4" />
              </video>
            )}
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-6 md:px-8">
        <div className="rounded-xl bg-white px-6 py-8 shadow-md md:px-10">
          <div className="flex items-center gap-5">
            <img
              src={ceoImg}
              alt="Khawaja Umer Farooq Sikka"
              width={88}
              height={88}
              className="h-[88px] w-[88px] shrink-0 rounded-full object-cover shadow-md"
            />
            <div>
              <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">Khawaja Umer Farooq Sikka</h2>
              <p className="mt-1 text-sm font-medium text-blue-600">Chief Executive Officer</p>
            </div>
          </div>
          <blockquote className="mt-6 max-w-3xl text-base leading-relaxed text-gray-700 md:text-lg">
            For more than three decades, Selecto has stayed with one idea: colour that lasts, made with care for the people who use it and for the places it covers. Thank you for trusting us with your walls.
          </blockquote>
        </div>
      </section>

      <FAQ />
    </div>
  );
};

export default AboutPage;
