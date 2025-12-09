'use client';

import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import ConfigPanel from '@/components/ConfigPanel';
import { WatchConfig, defaultWatchConfig } from '@/types/watch';

const WatchScene = dynamic(() => import('@/components/WatchScene'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        <span className="text-white/60 text-sm tracking-[0.2em] uppercase">Chargement...</span>
      </div>
    </div>
  ),
});

export default function Home() {
  const [config, setConfig] = useState<WatchConfig>(defaultWatchConfig);
  const [scrollY, setScrollY] = useState(0);
  const [activeTab, setActiveTab] = useState<'configurator' | 'specs'>('configurator');
  const configuratorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans relative">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrollY > 50 ? 'bg-black/95 backdrop-blur-xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-white font-bold text-2xl tracking-[0.3em]">ADMA</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10">
              <button onClick={() => scrollToSection('home')} className="text-white/70 hover:text-white transition-colors text-sm tracking-wider uppercase">Accueil</button>
              <button onClick={() => scrollToSection('about')} className="text-white/70 hover:text-white transition-colors text-sm tracking-wider uppercase">À Propos</button>
              <button onClick={() => scrollToSection('configurator')} className="text-white/70 hover:text-white transition-colors text-sm tracking-wider uppercase">Personnaliser</button>
              <button onClick={() => scrollToSection('contact')} className="text-white/70 hover:text-white transition-colors text-sm tracking-wider uppercase">Contact</button>
            </div>

            {/* CTA */}
            <button
              onClick={() => scrollToSection('configurator')}
              className="hidden md:block px-6 py-2.5 border border-white text-white text-sm tracking-wider uppercase hover:bg-white hover:text-black transition-all duration-300"
            >
              Créer ma montre
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image - Fixed on desktop, scroll on mobile */}
        <div
          className="absolute inset-0 bg-[url('https://www.admawatch.com/cdn/shop/files/pexels-mutecevvil-12509749.jpg?v=1738933186&width=3840')] bg-cover bg-center md:bg-fixed"
          style={{ minHeight: '100%' }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/90" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="text-white/50 text-sm tracking-[0.4em] uppercase mb-6">Vallée de Joux, Suisse</p>

          <h2 className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-8 tracking-tight">
            Chaque seconde,
            <br />
            <span className="font-normal">à votre image</span>
          </h2>

          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Montres suisses entièrement personnalisables, assemblées à la main
            dans la Vallée de Joux avec des composants 100% suisses.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('configurator')}
              className="px-10 py-4 bg-white text-black font-medium tracking-wider uppercase hover:bg-white/90 transition-all duration-300"
            >
              Personnaliser
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="px-10 py-4 border border-white/30 text-white font-medium tracking-wider uppercase hover:border-white hover:bg-white/5 transition-all duration-300"
            >
              Découvrir
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/30 to-white/60" />
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-24 bg-black border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="text-4xl font-light text-white">100%</div>
              <div className="text-white/40 text-sm tracking-wider uppercase">Fournisseurs Suisses</div>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-light text-white">40mm</div>
              <div className="text-white/40 text-sm tracking-wider uppercase">Diamètre du Boîtier</div>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-light text-white">2 ans</div>
              <div className="text-white/40 text-sm tracking-wider uppercase">Garantie Internationale</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p className="text-white/40 text-sm tracking-[0.3em] uppercase mb-6">Notre Histoire</p>
              <h3 className="text-4xl md:text-5xl font-light leading-tight mb-8">
                L'excellence horlogère
                <br />
                <span className="text-white/60">de la Vallée de Joux</span>
              </h3>

              <div className="space-y-6 text-white/60 leading-relaxed">
                <p>
                  Nichée au cœur du Jura suisse, la Vallée de Joux est le berceau de la haute horlogerie.
                  C'est ici, dans ce terroir d'exception, que chaque montre ADMA prend vie.
                </p>
                <p>
                  Notre engagement : vous offrir une montre entièrement personnalisable, assemblée à la main
                  par nos artisans, avec des composants exclusivement suisses. Du mouvement au bracelet,
                  chaque élément peut être adapté à votre style.
                </p>
                <p>
                  Avec ADMA, votre montre évolue avec vous. Même après l'achat, vous pouvez modifier
                  les éléments de votre garde-temps pour qu'il vous accompagne au fil des années.
                </p>
              </div>

              <div className="mt-10 flex gap-8">
                <div>
                  <div className="text-3xl font-light text-white mb-1">Swiss Made</div>
                  <div className="text-white/40 text-sm">Mouvement automatique</div>
                </div>
                <div>
                  <div className="text-3xl font-light text-white mb-1">38h</div>
                  <div className="text-white/40 text-sm">Réserve de marche</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] bg-zinc-900 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.admawatch.com/cdn/shop/files/EF8097AD-AA5A-43AF-8B16-40D60FC6A5EF_8ab5a480-e223-41c5-8adb-e7bc186fd73d.jpg?v=1763303386&width=1500')] bg-cover bg-center" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-black p-8 border border-white/10">
                <p className="text-white/40 text-xs tracking-wider uppercase mb-2">Vallée de Joux</p>
                <p className="text-white text-lg">Suisse</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Configurator Section */}
      <section ref={configuratorRef} id="configurator" className="py-24 bg-gradient-to-b from-zinc-950 via-black to-zinc-950">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-white/40 text-sm tracking-[0.3em] uppercase mb-6">Configurateur</p>
            <h3 className="text-4xl md:text-5xl font-light">
              Créez votre montre <span className="text-white/60">unique</span>
            </h3>
          </div>

          <div className="flex flex-col xl:flex-row gap-8 items-stretch">
            {/* 3D Viewer - Large */}
            <div className="flex-1 relative min-h-[500px] lg:min-h-[700px] h-[500px] lg:h-[700px]">
              <WatchScene config={config} />
              {/* Instructions */}
              <div className="absolute bottom-4 left-4 text-white/30 text-sm space-y-1 pointer-events-none">
                <p>↔ Glisser pour pivoter</p>
                <p>⊕ Scroll pour zoomer</p>
              </div>
            </div>

            {/* Configuration Panel */}
            <div className="xl:w-[380px] flex flex-col bg-black/40 backdrop-blur-sm p-6 border border-white/5 rounded-xl">
              {/* Tabs */}
              <div className="flex border-b border-white/10 mb-6">
                <button
                  onClick={() => setActiveTab('configurator')}
                  className={`flex-1 py-4 text-sm tracking-wider uppercase transition-colors ${activeTab === 'configurator' ? 'text-white border-b-2 border-white' : 'text-white/40 hover:text-white/60'}`}
                >
                  Personnaliser
                </button>
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`flex-1 py-4 text-sm tracking-wider uppercase transition-colors ${activeTab === 'specs' ? 'text-white border-b-2 border-white' : 'text-white/40 hover:text-white/60'}`}
                >
                  Spécifications
                </button>
              </div>

              {activeTab === 'configurator' ? (
                <ConfigPanel config={config} onConfigChange={setConfig} />
              ) : (
                <div className="space-y-6 p-6 bg-zinc-950 border border-white/10">
                  <h4 className="text-lg font-medium tracking-wide">Caractéristiques Techniques</h4>

                  <div className="space-y-0 text-sm">
                    {/* Mouvement */}
                    <div className="py-4 border-b border-white/10">
                      <div className="flex justify-between items-center">
                        <span className="text-white/50">Mouvement</span>
                        <span className="text-white">Automatique Swiss Made</span>
                      </div>
                    </div>

                    {/* Réserve de marche */}
                    <div className="py-4 border-b border-white/10">
                      <div className="flex justify-between items-center">
                        <span className="text-white/50">Réserve de marche</span>
                        <span className="text-white">38 heures</span>
                      </div>
                    </div>

                    {/* Diamètre */}
                    <div className="py-4 border-b border-white/10">
                      <div className="flex justify-between items-center">
                        <span className="text-white/50">Diamètre du boîtier</span>
                        <span className="text-white">40 mm</span>
                      </div>
                    </div>

                    {/* Matériaux boîtier */}
                    <div className="py-4 border-b border-white/10">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white/50">Boîtier</span>
                        <span className="text-white">Acier, PVD noir ou plaqué or</span>
                      </div>
                      <p className="text-white/30 text-xs">Fond transparent</p>
                    </div>

                    {/* Verre */}
                    <div className="py-4 border-b border-white/10">
                      <div className="flex justify-between items-center">
                        <span className="text-white/50">Verre</span>
                        <span className="text-white">Saphir</span>
                      </div>
                    </div>

                    {/* Étanchéité */}
                    <div className="py-4 border-b border-white/10">
                      <div className="flex justify-between items-center">
                        <span className="text-white/50">Étanchéité</span>
                        <span className="text-white">5 ATM (~50m)</span>
                      </div>
                    </div>

                    {/* Bracelet */}
                    <div className="py-4 border-b border-white/10">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white/50">Bracelet</span>
                        <span className="text-white">Cuir ou caoutchouc croco</span>
                      </div>
                      <p className="text-white/30 text-xs">Interchangeable</p>
                    </div>

                    {/* Garantie */}
                    <div className="py-4 border-b border-white/10">
                      <div className="flex justify-between items-center">
                        <span className="text-white/50">Garantie</span>
                        <span className="text-white">2 ans</span>
                      </div>
                    </div>
                  </div>

                  {/* Modularité */}
                  <div className="pt-4 p-4 bg-white/5 border border-white/10">
                    <h5 className="text-white text-sm font-medium mb-3">Personnalisation modulaire</h5>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-2 text-white/60">
                        <span className="w-1.5 h-1.5 bg-white/40 rounded-full"></span>
                        Boîtier
                      </div>
                      <div className="flex items-center gap-2 text-white/60">
                        <span className="w-1.5 h-1.5 bg-white/40 rounded-full"></span>
                        Cadran
                      </div>
                      <div className="flex items-center gap-2 text-white/60">
                        <span className="w-1.5 h-1.5 bg-white/40 rounded-full"></span>
                        Aiguilles
                      </div>
                      <div className="flex items-center gap-2 text-white/60">
                        <span className="w-1.5 h-1.5 bg-white/40 rounded-full"></span>
                        Bracelet
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Price & CTA */}
              <div className="mt-6 p-6 bg-zinc-900 border border-white/10">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-white/50 text-sm">À partir de</span>
                  <span className="text-3xl font-light">CHF 2'490.-</span>
                </div>
                <button className="w-full py-4 bg-white text-black font-medium tracking-wider uppercase hover:bg-white/90 transition-all">
                  Commander
                </button>
                <p className="text-white/30 text-xs text-center mt-4">
                  Livraison offerte • Retours sous 14 jours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-zinc-950 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-12 h-12 mx-auto mb-4 border border-white/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
                </svg>
              </div>
              <h5 className="text-white font-medium mb-2 tracking-wide">Personnalisation</h5>
              <p className="text-white/40 text-sm">Boîtier, cadran, bracelet : tout est modifiable</p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 mx-auto mb-4 border border-white/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                </svg>
              </div>
              <h5 className="text-white font-medium mb-2 tracking-wide">Swiss Made</h5>
              <p className="text-white/40 text-sm">Composants 100% suisses certifiés</p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 mx-auto mb-4 border border-white/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
              </div>
              <h5 className="text-white font-medium mb-2 tracking-wide">Évolutive</h5>
              <p className="text-white/40 text-sm">Modifiable même après l'achat</p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 mx-auto mb-4 border border-white/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </div>
              <h5 className="text-white font-medium mb-2 tracking-wide">Garantie</h5>
              <p className="text-white/40 text-sm">2 ans de garantie internationale</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-white/40 text-sm tracking-[0.3em] uppercase mb-6">Contact</p>
          <h3 className="text-4xl md:text-5xl font-light mb-8">
            Une question ?
          </h3>
          <p className="text-white/50 text-lg mb-12 max-w-2xl mx-auto">
            Notre équipe est à votre disposition pour répondre à toutes vos questions
            concernant la personnalisation de votre montre ADMA.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="mailto:contact@admawatch.com"
              className="px-8 py-4 border border-white text-white font-medium tracking-wider uppercase hover:bg-white hover:text-black transition-all duration-300"
            >
              contact@admawatch.com
            </a>
          </div>

          <div className="mt-16 flex justify-center gap-8">
            <a href="#" className="text-white/30 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="text-white/30 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-16 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <h4 className="text-white font-bold text-2xl tracking-[0.3em] mb-4">ADMA</h4>
              <p className="text-white/40 text-sm max-w-sm leading-relaxed">
                Montres suisses personnalisables, entièrement assemblées à la main
                dans la Vallée de Joux avec des composants 100% suisses.
              </p>
            </div>

            <div>
              <h5 className="text-white/60 text-sm tracking-wider uppercase mb-4">Navigation</h5>
              <ul className="space-y-3 text-white/40 text-sm">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-white transition-colors">Accueil</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">À Propos</button></li>
                <li><button onClick={() => scrollToSection('configurator')} className="hover:text-white transition-colors">Personnaliser</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>

            <div>
              <h5 className="text-white/60 text-sm tracking-wider uppercase mb-4">Informations</h5>
              <ul className="space-y-3 text-white/40 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Conditions générales</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Livraison & Retours</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/30 text-sm">
              © 2024 ADMA Watch. Vallée de Joux, Suisse.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-white/20 text-xs">Paiements sécurisés</span>
              <div className="flex gap-2">
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-white/40 text-xs">Visa</div>
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-white/40 text-xs">MC</div>
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-white/40 text-xs">PP</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
