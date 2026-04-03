'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { GlowCard } from '@/components/ui/spotlight-card';

/* ── Cake data ── */
const cakes = [
  { src: '/aseets/cake1.jpg', name: 'La Mulți Ani — Trandafiri Roz', category: 'Floral & Elegant' },
  { src: '/aseets/cake2.jpg', name: 'Happy Birthday — Black & Gold',  category: 'Modern & Glamour' },
  { src: '/aseets/cake3.jpg', name: 'Stitch — Happy Birthday',         category: 'Tematic & Personalizat' },
  { src: '/aseets/cake4.jpg', name: 'Fluturi — La Mulți Ani',          category: 'Romantic & Delicat' },
  { src: '/aseets/cake5.jpg', name: 'Leo the Truck',                   category: 'Kids & Fun' },
  { src: '/aseets/cake6.jpg', name: 'Stray Kids — Fan Cake',           category: 'Fan Art & Special' },
  { src: '/aseets/cake7.jpg', name: 'Happy Birthday — Zmeură',         category: 'Fructe & Natural' },
  { src: '/aseets/cake8.jpg', name: 'Chocolate Drip — Birthday',       category: 'Ciocolată & Premium' },
  { src: '/aseets/cake9.jpg', name: 'Vintage Lace — Tort Alb',         category: 'Vintage & Clasic' },
];

/* ── Scroll reveal hook ── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* ── Navbar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] h-[72px]
          bg-[#FDF6F0]/85 backdrop-blur-md border-b border-[#E8A4B0]/25
          transition-shadow duration-300 ${scrolled ? 'shadow-[0_4px_24px_rgba(139,34,82,0.10)]' : ''}`}
      >
        <Image src="/aseets/logo.jpg" alt="Sweets by Lăcri" width={52} height={52}
          className="rounded-full border-2 border-[#E8A4B0] object-cover" />

        <ul className={`font-body gap-9 list-none items-center
          max-md:hidden md:flex`}>
          <li><NavLink href="#about">Despre</NavLink></li>
          <li><NavLink href="#products">Produse</NavLink></li>
          <li><NavLink href="#features">De ce noi</NavLink></li>
          <li>
            <a href="#contact"
              className="bg-[#8B2252] text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest
                hover:bg-[#C9758A] hover:-translate-y-0.5 hover:scale-[1.05] hover:shadow-[0_4px_16px_rgba(139,34,82,0.35)]
                transition-[transform,box-shadow,background-color] duration-300 ease-out">
              Comandă
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button className="md:hidden flex flex-col gap-[5px] p-2" onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Meniu">
          <span className="block w-6 h-[2px] bg-[#8B2252] rounded" />
          <span className="block w-6 h-[2px] bg-[#8B2252] rounded" />
          <span className="block w-6 h-[2px] bg-[#8B2252] rounded" />
        </button>

        {menuOpen && (
          <ul className="absolute top-[72px] left-0 right-0 bg-[#FDF6F0]/97 backdrop-blur-md
            border-b border-[#E8A4B0] flex flex-col gap-6 p-8 list-none md:hidden"
            onClick={() => setMenuOpen(false)}>
            <li><NavLink href="#about">Despre</NavLink></li>
            <li><NavLink href="#products">Produse</NavLink></li>
            <li><NavLink href="#features">De ce noi</NavLink></li>
            <li><NavLink href="#contact">Comandă</NavLink></li>
          </ul>
        )}
      </nav>

      {/* ── Hero ── */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-[72px] overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, #F2C4CE 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 20% 100%, #E8C98A33 0%, transparent 60%), #FDF6F0'
        }}>
        {/* Decorative rings */}
        <div className="absolute top-[10%] right-[-8%] w-[480px] h-[480px] rounded-full border border-[#E8A4B0]/40 pointer-events-none" />
        <div className="absolute bottom-[5%] left-[-10%] w-[360px] h-[360px] rounded-full border border-[#C9913D]/20 pointer-events-none" />
        {/* Soft blurred blobs for depth */}
        <div className="absolute top-[18%] right-[8%] w-[320px] h-[320px] rounded-full bg-[#F2C4CE]/45 blur-[90px] pointer-events-none animate-[float_9s_ease-in-out_infinite]" />
        <div className="absolute bottom-[15%] left-[4%] w-[260px] h-[260px] rounded-full bg-[#E8C98A]/22 blur-[70px] pointer-events-none animate-[float_11s_ease-in-out_2s_infinite]" />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#F2C4CE]/8 blur-[120px] pointer-events-none" />

        <div className="text-center relative z-10 px-8 max-w-3xl">
          <div className="inline-block mb-8 animate-[float_6s_ease-in-out_infinite]">
            <Image src="/aseets/logo.jpg" alt="Sweets by Lăcri logo" width={160} height={160}
              priority loading="eager"
              className="rounded-full border-4 border-white shadow-[0_12px_48px_rgba(139,34,82,0.22)] object-cover" />
          </div>
          <p className="font-script text-xl text-[#C9758A] mb-1 opacity-0 animate-[fadeUp_0.7s_ease-out_0.4s_forwards]">
            Bine ai venit la
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-[#3A2030] leading-tight mb-5
            opacity-0 animate-[fadeUp_0.7s_ease-out_0.6s_forwards]">
            Sweets <em className="italic text-[#8B2252]">by Lăcri</em>
          </h1>
          <p className="font-body text-[#6B4C5E] text-lg font-light max-w-lg mx-auto mb-10
            opacity-0 animate-[fadeUp_0.7s_ease-out_0.8s_forwards]">
            Torturi și prăjituri personalizate, făcute cu dragoste și ingrediente atent alese —
            pentru fiecare moment special din viața ta.
          </p>
          <div className="flex gap-4 justify-center flex-wrap opacity-0 animate-[fadeUp_0.7s_ease-out_1s_forwards]">
            <a href="#products" className="inline-flex items-center gap-2 bg-[#8B2252] text-white
              px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-widest
              shadow-[0_4px_20px_rgba(139,34,82,0.3)] hover:bg-[#C9758A] hover:-translate-y-1.5 hover:scale-[1.04]
              hover:shadow-[0_12px_36px_rgba(139,34,82,0.45)]
              transition-[transform,box-shadow,background-color] duration-300 ease-out">
              🎂 Vezi Torturile
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 bg-transparent text-[#8B2252]
              px-8 py-3.5 rounded-full border-2 border-[#E8A4B0] font-bold text-sm uppercase tracking-widest
              hover:border-[#8B2252] hover:bg-[#8B2252]/5 hover:-translate-y-1.5 hover:scale-[1.04]
              transition-[transform,background-color,border-color] duration-300 ease-out">
              Comandă acum
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="w-px h-10 bg-gradient-to-b from-[#E8A4B0] to-transparent animate-[scrollPulse_2s_ease-in-out_infinite]" />
          <span className="text-[10px] tracking-[0.18em] uppercase text-[#A88898]">Scroll</span>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="relative bg-white py-24 px-[5%] overflow-hidden">
        <div className="absolute top-[-80px] right-[-80px] w-[360px] h-[360px] rounded-full
          bg-[radial-gradient(circle,rgba(242,196,206,0.35)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="reveal">
            <span className="font-script text-lg text-[#C9758A] block mb-2">Povestea noastră</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#3A2030] leading-tight mb-5">
              Fiecare tort,<br />o <em className="italic text-[#8B2252]">capodoperă</em>
            </h2>
            <p className="font-body text-[#6B4C5E] font-light text-lg leading-relaxed mb-4">
              Sweets by Lăcri s-a născut din pasiunea pentru cofetărie și dorința de a transforma
              fiecare ocazie specială într-o amintire dulce. Folosim ingrediente naturale de calitate,
              frișcă proaspătă și decoruri realizate manual.
            </p>
            <p className="font-body text-[#6B4C5E] font-light text-lg leading-relaxed">
              Fiecare comandă este unică. Discutăm ideile tale, propunem design-ul potrivit
              și livrăm exact ce ai visat — sau și mai frumos.
            </p>
            <div className="flex flex-wrap gap-3 mt-7 reveal reveal-delay-2">
              {['🌸 Ingrediente naturale', '✏️ Design personalizat', '🚚 Livrare în Cluj', '🎨 Tematice'].map((b) => (
                <span key={b} className="bg-[#FDF6F0] border border-[#F2C4CE] text-[#8B2252]
                  px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Stats ring */}
          <div className="reveal reveal-delay-2 hidden md:flex items-center justify-center relative">
            <div className="w-[340px] h-[340px] rounded-full flex items-center justify-center relative
              bg-gradient-to-br from-[#F2C4CE] to-[#E8C98A] shadow-[0_8px_32px_rgba(139,34,82,0.10)]">
              <div className="absolute inset-3 rounded-full border-2 border-dashed border-white/60" />
              <div className="text-center text-white">
                <span className="font-display text-6xl font-bold block leading-none">500+</span>
                <span className="font-script text-xl">torturi create</span>
              </div>
            </div>
            <div className="absolute top-[-20px] right-[-20px] w-20 h-20 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, #E8A4B0 2px, transparent 2px)',
                backgroundSize: '14px 14px',
              }} />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── Products ── */}
      <section id="products" className="py-24 px-[5%] bg-[#FDF6F0]">
        <div className="text-center mb-14 max-w-xl mx-auto reveal">
          <span className="font-script text-lg text-[#C9758A] block mb-2">Creațiile noastre</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#3A2030] leading-tight mb-4">
            Galeria de <em className="italic text-[#8B2252]">Torturi</em>
          </h2>
          <p className="font-body text-[#6B4C5E] font-light text-lg">
            De la torturi florale elegante la tematice personalizate — fiecare piesă creată special pentru tine.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {cakes.map((cake, i) => (
            <div key={cake.src}
              className={`group reveal ${i % 3 === 0 ? 'reveal-delay-1' : i % 3 === 1 ? 'reveal-delay-2' : 'reveal-delay-3'}
                hover:-translate-y-3 transition-transform duration-500 ease-out`}>
              <GlowCard
                customSize
                glowColor="red"
                className="w-full h-[360px] group-hover:shadow-[0_24px_60px_rgba(139,34,82,0.28)]"
              >
                {/* Image row — takes 1fr */}
                <div className="relative w-full rounded-xl overflow-hidden min-h-0">
                  <Image
                    src={cake.src}
                    alt={cake.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-t
                    from-[#8B2252]/55 via-[#C9758A]/15 to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
                {/* Text row — auto height */}
                <div className="px-1 pb-1">
                  <p className="font-script text-sm text-[#E8C98A] leading-none mb-1">{cake.category}</p>
                  <p className="font-display text-white text-base font-semibold leading-tight">{cake.name}</p>
                  <a href="#contact"
                    className="inline-block mt-2 px-4 py-1 border border-white/30 rounded-full
                      text-white text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm
                      hover:bg-white/25 hover:border-white/50 transition-all duration-300">
                    Comandă similar
                  </a>
                </div>
              </GlowCard>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-[5%] bg-[#8B2252] relative overflow-hidden">
        <div className="absolute top-[-60%] left-[-20%] w-[700px] h-[700px] rounded-full bg-white/[0.04] pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center">
          <span className="font-script text-lg text-[#E8C98A] block mb-2 reveal">De ce Sweets by Lăcri?</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-14 reveal reveal-delay-1">
            Calitate pe care <em className="italic text-[#E8C98A]">o simți</em>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🌿', title: 'Ingrediente Naturale', desc: 'Frișcă proaspătă, fructe de sezon și arome naturale. Fără coloranți artificiali, fără compromisuri.', grad: 'from-emerald-400/30 to-teal-500/10' },
              { icon: '✏️', title: 'Design Personalizat',  desc: 'Fiecare tort este proiectat de la zero, în funcție de tema și preferințele tale. Nicio piesă nu se repetă.', grad: 'from-[#E8C98A]/30 to-[#C9913D]/10' },
              { icon: '🚚', title: 'Livrare Atentă',      desc: 'Livrăm personal, cu grijă, direct la locul evenimentului tău din Cluj-Napoca și împrejurimi.', grad: 'from-[#F2C4CE]/30 to-[#E8A4B0]/10' },
            ].map((f, i) => (
              <div key={f.title}
                className={`group p-10 rounded-2xl bg-white/[0.08] border border-white/10 cursor-default
                  hover:bg-white/[0.14] hover:-translate-y-2
                  hover:shadow-[0_12px_40px_rgba(0,0,0,0.18)] hover:border-white/20
                  transition-all duration-500 ease-out
                  reveal ${i === 0 ? 'reveal-delay-1' : i === 1 ? 'reveal-delay-2' : 'reveal-delay-3'}`}>
                {/* Styled icon circle */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${f.grad}
                  border border-white/20 flex items-center justify-center mx-auto mb-7 text-2xl
                  shadow-[0_4px_20px_rgba(0,0,0,0.12)]
                  group-hover:scale-110 group-hover:shadow-[0_6px_28px_rgba(0,0,0,0.2)]
                  transition-all duration-400 ease-out`}>
                  {f.icon}
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-3 group-hover:text-[#E8C98A] transition-colors duration-300">{f.title}</h3>
                <p className="font-body text-white/65 font-light leading-relaxed group-hover:text-white/80 transition-colors duration-300">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-24 px-[5%] bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="font-script text-lg text-[#C9758A] block mb-2 reveal">Ce spun clienții</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#3A2030] leading-tight reveal reveal-delay-1">
              Momente <em className="italic text-[#8B2252]">de neuitat</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                text: 'Am comandat un tort pentru ziua fiicei mele și a ieșit superb! Exact cum am visat — cu fluturi roz și macarons. Toți invitații l-au admirat înainte să îl mănânce. Cu siguranță recomand!',
                name: 'Andreea M.', role: 'Cluj-Napoca', initial: 'A', featured: true,
              },
              {
                text: 'Tortul pentru aniversarea noastră a depășit toate așteptările. Frișca era proaspătă, decorurile impecabile, iar gustul... de neuitat. Lăcri este cu adevărat o artistă în ceea ce face!',
                name: 'Mihai & Cristina', role: 'Aniversare 5 ani', initial: 'M', featured: false,
              },
            ].map((t, i) => (
              <div key={t.name}
                className={`relative p-10 rounded-2xl transition-all duration-500 ease-out
                  reveal ${i === 0 ? 'reveal-delay-1' : 'reveal-delay-2'}
                  ${t.featured
                    ? 'bg-[#FDF0F4] border-2 border-[#E8A4B0]/60 shadow-[0_4px_28px_rgba(139,34,82,0.10)] hover:shadow-[0_12px_40px_rgba(139,34,82,0.20)] hover:-translate-y-2'
                    : 'bg-[#FDF6F0] border border-[#F2C4CE]/40 hover:shadow-[0_8px_32px_rgba(139,34,82,0.12)] hover:-translate-y-1'
                  }`}>
                {/* Featured badge */}
                {t.featured && (
                  <span className="absolute top-5 right-6 text-[11px] font-bold uppercase tracking-widest
                    text-[#8B2252] bg-[#F2C4CE]/50 px-3 py-1 rounded-full border border-[#E8A4B0]/40">
                    ✦ Recomandat
                  </span>
                )}
                <span className="font-display text-7xl text-[#F2C4CE] leading-none block mb-3">"</span>
                <p className="font-display italic text-[#3A2030] text-lg leading-relaxed mb-7">{t.text}</p>
                <div className="flex items-center gap-4">
                  <div className={`rounded-full bg-gradient-to-br from-[#E8A4B0] to-[#8B2252]
                    flex items-center justify-center font-display font-bold text-white shrink-0
                    shadow-[0_4px_16px_rgba(139,34,82,0.25)]
                    ${t.featured ? 'w-14 h-14 text-xl' : 'w-12 h-12 text-lg'}`}>
                    {t.initial}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-[#3A2030]">{t.name}</div>
                    <div className="text-xs text-[#A88898] font-light mt-0.5">{t.role}</div>
                    <div className="text-[#C9913D] tracking-widest mt-1">★★★★★</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-24 px-[5%] relative overflow-hidden text-center"
        style={{ background: 'linear-gradient(135deg, #FDF6F0 0%, #F7E8EE 100%)' }}>
        <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full
          bg-[radial-gradient(circle,rgba(232,164,176,0.3)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="font-script text-lg text-[#C9758A] block mb-2 reveal">Hai să creăm împreună</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#3A2030] leading-tight mb-4 reveal reveal-delay-1">
            Comandă tortul <em className="italic text-[#8B2252]">perfect</em>
          </h2>
          <p className="font-body text-[#6B4C5E] font-light text-lg max-w-lg mx-auto mb-10 reveal reveal-delay-2">
            Spune-ne despre evenimentul tău — dată, temă, număr de porții și orice idee ai în minte.
            Îți răspundem în cel mai scurt timp.
          </p>
          <div className="flex justify-center gap-12 mb-10 flex-wrap reveal reveal-delay-2">
            {[
              { icon: '📱', label: 'Telefon / WhatsApp', value: '+40 700 000 000', href: 'tel:+40700000000' },
              { icon: '📍', label: 'Locație',            value: 'Cluj-Napoca',     href: '#' },
              { icon: '📸', label: 'Instagram',          value: '@sweetsbylacri', href: '#' },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F2C4CE] flex items-center justify-center text-lg shrink-0">
                  {c.icon}
                </div>
                <div className="text-left">
                  <strong className="block text-[10px] uppercase tracking-widest text-[#A88898]">{c.label}</strong>
                  <a href={c.href} className="font-bold text-[#3A2030] hover:text-[#8B2252] transition-colors">
                    {c.value}
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="reveal reveal-delay-3">
            <a href="https://wa.me/40700000000"
              className="inline-flex items-center gap-2 bg-[#8B2252] text-white
                px-10 py-4 rounded-full font-bold uppercase tracking-widest
                shadow-[0_4px_20px_rgba(139,34,82,0.3)] hover:bg-[#C9758A] hover:-translate-y-1.5 hover:scale-[1.04]
                hover:shadow-[0_14px_40px_rgba(139,34,82,0.45)]
                transition-[transform,box-shadow,background-color] duration-300 ease-out">
              💬 Comandă pe WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#3A2030] py-14 px-[5%]">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <Image src="/aseets/logo.jpg" alt="Sweets by Lăcri" width={48} height={48}
              className="rounded-full border-2 border-[#E8A4B0] object-cover" />
            <span className="font-script text-2xl text-white">Sweets by Lăcri</span>
          </div>
          <ul className="flex gap-7 list-none flex-wrap justify-center">
            {[['Despre', '#about'], ['Produse', '#products'], ['Contact', '#contact']].map(([label, href]) => (
              <li key={label}>
                <a href={href} className="text-white/40 text-xs font-bold uppercase tracking-widest hover:text-[#E8A4B0] transition-colors">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            {[['📸', 'Instagram'], ['👍', 'Facebook'], ['🎵', 'TikTok']].map(([icon, label]) => (
              <a key={label} href="#" aria-label={label}
                className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/10 flex items-center justify-center
                  text-white/60 hover:bg-[#C9758A] hover:text-white hover:-translate-y-0.5 transition-all duration-300">
                {icon}
              </a>
            ))}
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-8 pt-6 border-t border-white/[0.08] text-center text-xs text-white/30">
          © 2026 <span className="text-[#E8A4B0]">Sweets by Lăcri</span>. Toate drepturile rezervate.
          Făcut cu 🤍 în Cluj-Napoca.
        </div>
      </footer>

    </div>
  );
}

/* ── Inline NavLink ── */
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href}
      className="relative font-body text-[#6B4C5E] text-xs font-bold uppercase tracking-widest
        after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#8B2252]
        after:rounded after:transition-all after:duration-300
        hover:text-[#8B2252] hover:after:w-full transition-colors duration-300">
      {children}
    </a>
  );
}
