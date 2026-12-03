import React, { useCallback, useState } from 'react';
import BrowserPreview from './BrowserPreview';
import Icon from './Icon';
import Reveal from './Reveal';
import TechIcon from './TechIcon';
import { yayplayProject as project } from '../data';
import { burst } from '../lib/confetti';

const modeTone = {
  Party: 'bg-sunshine',
  Duel: 'bg-pink',
  'Co-op': 'bg-mint-pop',
};

/** Spotlight for YayPlay: a playlist of real gameplay clips, one per mini-game. */
const FeaturedYayPlay = () => {
  const [index, setIndex] = useState(0);
  const [onesie, setOnesie] = useState(0);
  const game = project.games[index];

  const next = useCallback(() => setIndex((i) => (i + 1) % project.games.length), []);

  // A nod to the lobby, where every player picks an animal onesie on their phone.
  const swapOnesie = (e) => {
    setOnesie((i) => (i + 1) % project.onesies.length);
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 10);
  };

  const picker = (
    <div className="border-t border-slate700 px-4 py-3">
      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Choose a game clip">
        {project.games.map((g, i) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-pressed={i === index}
            className={`shrink-0 rounded-full px-3 py-1 text-caption font-medium transition-colors duration-150 ${
              i === index ? 'bg-mint-pop text-ink' : 'bg-charcoal text-fog hover:text-paper'
            }`}
          >
            {g.title}
          </button>
        ))}
      </div>
      <p className="mt-2 flex flex-wrap items-center gap-2 text-caption text-fog" aria-live="polite">
        <span className={`rounded-full px-2 py-0.5 font-medium text-ink ${modeTone[game.mode]}`}>{game.mode}</span>
        <span>{game.players} players</span>
        <span className="text-steel">·</span>
        <span className="text-cloud">{game.blurb}</span>
      </p>
    </div>
  );

  return (
    <Reveal>
      <article aria-labelledby="yayplay-title" className="relative mt-10 rounded-hero bg-wash p-6 text-ink sm:p-10 lg:p-12">
        <span className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-sunshine opacity-40 blur-3xl" />
        <span className="pointer-events-none absolute -bottom-20 right-10 h-56 w-56 rounded-full bg-pink opacity-20 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
          <div className="relative min-w-0 lg:order-2">
            <BrowserPreview
              url="yayplay.fajrsyauqi.com"
              videoKey={game.id}
              poster={game.poster}
              sources={[{ src: game.video, type: 'video/mp4' }]}
              onEnded={next}
              label={`Gameplay clip of ${game.title}, one of the YayPlay party games. ${game.blurb}`}
              footer={picker}
            />
            <button
              type="button"
              onClick={swapOnesie}
              aria-label="Pick another animal onesie"
              className="absolute -right-3 -top-5 z-10 hidden h-16 w-11 animate-float flex-col items-center justify-center gap-1 rounded-card border-2 border-ink bg-paper text-[22px] leading-none shadow-subtle transition-transform duration-150 ease-spring hover:-rotate-6 hover:scale-110 active:scale-90 sm:flex md:-right-6"
            >
              <span aria-hidden="true">{project.onesies[onesie]}</span>
              <span className="h-1 w-4 rounded-full bg-ink/30" />
            </button>
          </div>

          <div className="min-w-0 lg:order-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-caption font-medium text-paper">
                <span className="inline-block animate-wiggle">★</span> Featured project
              </span>
              <span className="relative inline-flex items-center gap-1.5 rounded-full bg-mint-pop px-3 py-1 text-caption font-medium text-ink">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
                </span>
                {project.badge ? `${project.badge} · Live` : 'Live'}
              </span>
            </div>

            <h3 id="yayplay-title" className="mt-5 text-heading-sm text-ink md:text-heading">
              {project.title}
            </h3>
            <p className="mt-2 font-display text-subheading font-medium text-teal">{project.tagline}</p>
            <p className="mt-4 text-body text-steel">{project.description}</p>

            <ul className="mt-6 space-y-3">
              {project.highlights.map((h) => (
                <li key={h.label} className="flex items-center gap-3 text-body-sm text-ink">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-button bg-paper text-teal">
                    <Icon name={h.icon} size={16} />
                  </span>
                  {h.label}
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li key={t} className="chip gap-1.5">
                  <TechIcon name={t} size={14} />
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary btn-lg group">
                {project.linkLabel}
                <Icon
                  name="arrowUpRight"
                  size={18}
                  className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <span className="inline-flex items-center gap-2 text-body-sm text-steel">
                <Icon name="smartphone" size={18} className="text-teal" />
                {project.note}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
};

export default FeaturedYayPlay;
