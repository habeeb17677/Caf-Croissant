import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Star, Sparkles, Coffee, Croissant, Heart, Clock } from "lucide-react";
import heroImg from "@/assets/hero-croissant.jpg";
import interiorImg from "@/assets/cafe-interior.jpg";
import bakerImg from "@/assets/about-baker.jpg";
import { FloatingDecor } from "@/components/FloatingDecor";
import { SectionTitle } from "@/components/SectionTitle";
import { FoodCard } from "@/components/FoodCard";
import { menu } from "@/data/menu";
import { gallery } from "@/data/reviews";
import { Newsletter } from "@/components/Newsletter";
import { FAQ } from "@/components/FAQ";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";

export const Route = createFileRoute("/")({ component: Index });

const features = [
  { Icon: Croissant, title: "Authentic French Recipes", desc: "Traditions passed down from Paris boulangeries." },
  { Icon: Sparkles, title: "Freshly Baked Daily", desc: "Hand-laminated at dawn, never frozen, never reheated." },
  { Icon: Coffee, title: "Premium Coffee", desc: "Single-origin beans, expertly pulled espresso." },
  { Icon: Heart, title: "Cozy Parisian Atmosphere", desc: "Marble, brass, and the warm hum of conversation." },
  { Icon: Clock, title: "Friendly Fast Service", desc: "Smiles served with every order, every time." },
  { Icon: Star, title: "Family Friendly", desc: "A welcoming corner for every generation." },
];

function Index() {
  const bestSellers = menu.filter((m) => m.bestSeller).slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img src={heroImg} alt="Croissant and cappuccino" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-noir/40 via-noir/30 to-noir/80" />
        <FloatingDecor />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative z-10 text-center px-6 max-w-5xl"
        >
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="font-script text-3xl md:text-4xl text-gold mb-4"
          >
            Bonjour, Miami
          </motion.p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-cream leading-[1.05] mb-6">
            Authentic French <br className="hidden md:block" />
            <span className="gold-text italic">Pastries & Breakfast</span><br />
            in the Heart of Miami
          </h1>
          <p className="text-cream/85 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Fresh croissants, artisan baguettes, cappuccinos, crepes, and unforgettable brunch experiences.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/order" className="px-7 py-4 bg-gradient-gold text-noir font-display text-lg rounded-full shadow-gold hover:-translate-y-1 transition-all flex items-center gap-2">
              Order Online <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/reservations" className="px-7 py-4 glass-dark text-cream font-display text-lg rounded-full hover:bg-cream/10 transition-all">
              Reserve Your Table
            </Link>
            <Link to="/menu" className="px-7 py-4 text-cream font-display text-lg rounded-full border border-cream/30 hover:border-gold hover:text-gold transition-all">
              Explore Menu
            </Link>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/70 text-xs uppercase tracking-[0.3em] flex flex-col items-center gap-2"
        >
          Scroll <ChevronDown className="w-4 h-4" />
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="py-24 md:py-32 px-6 relative">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-luxury">
              <img src={bakerImg} alt="French baker shaping dough" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="hidden md:block absolute -bottom-10 -right-10 w-48 h-48 rounded-3xl overflow-hidden shadow-luxury border-4 border-background">
              <img src={interiorImg} alt="Café interior" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </motion.div>

          <div>
            <p className="font-script text-2xl text-gold mb-2">Notre Histoire</p>
            <h2 className="font-display text-4xl md:text-5xl mb-6">A little piece of Paris on Coral Way.</h2>
            <div className="h-px w-24 bg-gradient-gold mb-6" />
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>For years, Cafe Croissant has been Miami's quiet love letter to French baking — laminated dough folded by hand at dawn, espresso pulled with patience, and a counter that smells of butter and warm sugar from the moment we open.</p>
              <p>We believe a great morning starts with a great croissant. Whether you slide into a marble-top table for a slow brunch with friends, grab a baguette on your way home, or have a tray of pastries delivered to your door — we treat every order like the first of the day.</p>
              <p className="text-foreground font-display italic text-xl">"Made fresh. Served warm. Loved completely."</p>
            </div>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-foreground font-medium border-b border-gold pb-1 hover:gap-3 transition-all">
              Read our story <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>
        </div>
      </section>

      {/* MENU PREVIEW */}
      <section className="py-24 md:py-32 px-6 bg-secondary/40 relative overflow-hidden">
        <SectionTitle overline="Au Menu" title="Best Sellers" subtitle="The flavors our guests return for, again and again." />
        <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bestSellers.map((item) => <FoodCard key={item.id} item={item} />)}
        </div>
        <div className="text-center mt-12">
          <Link to="/menu" className="inline-flex items-center gap-2 px-8 py-4 bg-noir text-cream rounded-full font-display text-lg hover:bg-gradient-gold hover:text-noir transition-all">
            See full menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 md:py-32 px-6">
        <SectionTitle overline="Pourquoi nous" title="Why People Love Us" />
        <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group p-8 rounded-2xl bg-card border border-border/60 hover-lift"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-gold flex items-center justify-center mb-5 shadow-gold group-hover:scale-110 transition-transform">
                <Icon className="w-7 h-7 text-noir" />
              </div>
              <h3 className="font-display text-2xl mb-2">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-24 md:py-32 px-6 bg-noir text-cream">
        <SectionTitle overline="Galerie" title="A Taste, In Pictures" subtitle="Steam, gold crusts, marble, and the morning light we live for." />
        <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-3">
          {gallery.slice(0, 8).map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`relative overflow-hidden rounded-xl ${i % 3 === 0 ? "md:row-span-2 md:aspect-[1/2] aspect-square" : "aspect-square"}`}
            >
              <img src={src} alt="" className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110" loading="lazy" />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/gallery" className="text-gold hover:text-cream transition border-b border-gold pb-1">View full gallery →</Link>
        </div>
      </section>

      {/* REVIEWS */}
      <ReviewsCarousel />

      {/* FAQ */}
      <FAQ />

      {/* NEWSLETTER */}
      <Newsletter />
    </>
  );
}
