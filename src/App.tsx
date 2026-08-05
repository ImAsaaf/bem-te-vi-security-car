import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { 
  ShieldCheck, 
  MessageSquare, 
  DollarSign, 
  Sparkles, 
  ArrowUpRight, 
  Star, 
  ChevronRight, 
  Phone, 
  Shield, 
  Menu, 
  X,
  Compass,
  CheckCircle2
} from 'lucide-react'

// WhatsApp links from requirements
const WHATSAPP_LINK = "https://wa.me/5571992214093?text=Ol%C3%A1%2C%20Bem-Te-Vi!%20Preciso%20de%20suporte.%20Gostaria%20de%20relatar%20um%20problema%20ou%20tirar%20uma%20d%C3%BAvida%20sobre%20o%20aplicativo."
const WHATSAPP_PASSAGEIRO = "https://wa.me/5571992214093?text=Ol%C3%A1%2C%20Bem-Te-Vi!%20Gostaria%20de%20me%20cadastrar%20como%20passageiro%20e%20conhecer%20melhor%20o%20aplicativo."
const WHATSAPP_MOTORISTA = "https://wa.me/5571992214093?text=Ol%C3%A1%2C%20Bem-Te-Vi!%20Tenho%20interesse%20em%20me%20cadastrar%20como%20motorista%20parceiro.%20Gostaria%20de%20receber%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20processo%20de%20cadastro."
const WHATSAPP_CONTATO_FINAL = "https://api.whatsapp.com/send/?phone=5571992214093&text=Ol%C3%A1%2C+Bem-Te-Vi%21+Gostaria+de+conhecer+melhor+o+aplicativo.&type=phone_number&app_absent=0"

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Motion variants for fade-ins
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  }

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  // Cards data
  const flags = [
    {
      icon: <MessageSquare className="w-8 h-8 text-brand-yellow" />,
      title: "Comunicabilidade",
      desc: "Atendimento rápido e próximo sempre que o usuário precisar de suporte."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-yellow" />,
      title: "Confiabilidade e Segurança",
      desc: "Motoristas e passageiros passam por critérios de seleção, reforçando ética, responsabilidade e tranquilidade nas corridas."
    },
    {
      icon: <DollarSign className="w-8 h-8 text-brand-yellow" />,
      title: "Preço Justo",
      desc: "Valores calculados com equilíbrio, considerando distância, horário e quantidade de passageiros, valorizando também o motorista."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-brand-yellow" />,
      title: "Bem-estar",
      desc: "Viagens com gentileza, conforto, respeito e postura profissional."
    }
  ]

  // Testimonials data
  const feedbacks = [
    {
      name: "Dr. Roberto Mendes",
      role: "Advogado Sênior",
      text: "Como advogado, preciso de pontualidade e discrição absoluta. O Bem-Te-Vi superou minhas expectativas. A sensação de segurança é incomparável.",
      rating: 5
    },
    {
      name: "Sofia Albuquerque",
      role: "Empresária",
      text: "O atendimento humanizado é o grande diferencial. Viajo muito à noite e agora tenho tranquilidade sabendo que os motoristas são criteriosamente selecionados. Recomendo para toda a família!",
      rating: 5
    },
    {
      name: "Dr. Marcelo Novaes",
      role: "Juiz de Direito",
      text: "Excelente postura profissional dos motoristas e suporte rápido. Um serviço de transporte de fato exclusivo e confiável para o dia a dia e deslocamentos importantes.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen font-sans selection:bg-brand-yellow selection:text-brand-black text-gray-100 flex flex-col justify-between">
      
      {/* 1. HEADER / NAVBAR (Floating premium glassmorphism effect) */}
      <header className="sticky top-0 z-50 px-4 md:px-8 py-4 w-full">
        <div className="max-w-7xl mx-auto bg-brand-black-light/70 backdrop-blur-md border border-white/5 rounded-2xl md:rounded-3xl px-6 py-4 flex items-center justify-between shadow-premium">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-brand-black border border-brand-yellow overflow-hidden p-0.5 shadow-yellow-glow">
              <img src="/logo.png" alt="Bem-Te-Vi Logo" className="w-full h-full object-contain rounded-lg" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-wider text-white font-sans uppercase">
                Bem-Te-Vi
              </span>
              <span className="text-[9px] font-semibold text-brand-yellow tracking-wider uppercase -mt-1">
                Sua Corrida, Seu Caminho
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#apresentacao" className="text-sm font-medium text-gray-300 hover:text-brand-yellow transition-colors duration-200">Apresentação</a>
            <a href="#cadastro" className="text-sm font-medium text-gray-300 hover:text-brand-yellow transition-colors duration-200">Cadastre-se</a>
            <a href="#diferenciais" className="text-sm font-medium text-gray-300 hover:text-brand-yellow transition-colors duration-200">Diferenciais</a>
            <a href="#feedbacks" className="text-sm font-medium text-gray-300 hover:text-brand-yellow transition-colors duration-200">Depoimentos</a>
          </nav>

          {/* Header Button */}
          <div className="hidden md:block">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-yellow hover:bg-brand-yellow-light text-brand-black font-bold text-sm rounded-xl transition-all duration-300 hover:scale-105 shadow-yellow-glow font-sans"
            >
              <Phone className="w-4 h-4 fill-brand-black" />
              Contatar Suporte
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-brand-yellow focus:outline-none"
            aria-label="Menu principal"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-2 p-6 bg-brand-black-light border border-white/5 rounded-2xl flex flex-col gap-4 shadow-2xl"
            >
              <a 
                href="#apresentacao" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold py-2 border-b border-white/5 text-gray-300 hover:text-brand-yellow transition-colors"
              >
                Apresentação
              </a>
              <a 
                href="#cadastro" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold py-2 border-b border-white/5 text-gray-300 hover:text-brand-yellow transition-colors"
              >
                Cadastre-se
              </a>
              <a 
                href="#diferenciais" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold py-2 border-b border-white/5 text-gray-300 hover:text-brand-yellow transition-colors"
              >
                Diferenciais
              </a>
              <a 
                href="#feedbacks" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold py-2 border-b border-white/5 text-gray-300 hover:text-brand-yellow transition-colors"
              >
                Depoimentos
              </a>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-2 inline-flex justify-center items-center gap-2 px-5 py-3 bg-brand-yellow hover:bg-brand-yellow-light text-brand-black font-extrabold rounded-xl transition-all shadow-yellow-glow"
              >
                <Phone className="w-5 h-5 fill-brand-black" />
                Falar no WhatsApp
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* 2. HERO PRINCIPAL */}
        <section className="relative px-4 md:px-8 py-12 md:py-24 max-w-7xl mx-auto overflow-hidden">
          {/* Subtle light flares */}
          <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-yellow/5 rounded-full filter blur-[80px] -z-10 pointer-events-none" />
          <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand-yellow/3 rounded-full filter blur-[80px] -z-10 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Left Content */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-7 text-left flex flex-col items-start"
            >
              {/* Premium micro badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow text-xs font-bold uppercase tracking-wider mb-6">
                <Shield className="w-3.5 h-3.5" />
                Transporte Executivo de Alta Confiança
              </div>

              {/* Main Title */}
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight font-sans text-white leading-tight uppercase">
                BEM-TE-VI <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-yellow-light to-white">
                  SUA CORRIDA
                </span>
              </h1>

              {/* Subtitle */}
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mt-4 text-brand-yellow tracking-wide uppercase">
                Sua corrida, seu caminho.
              </h2>

              {/* Description */}
              <p className="text-gray-300 text-base sm:text-lg mt-6 leading-relaxed max-w-xl font-light">
                Um aplicativo de transporte pensado para quem valoriza segurança, conforto e confiança em cada viagem. Motoristas rigorosamente selecionados para garantir tranquilidade absoluta aos seus deslocamentos.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                <a 
                  href="#cadastro"
                  className="group relative inline-flex justify-center items-center gap-3 px-8 py-4 bg-brand-yellow hover:bg-brand-yellow-light text-brand-black font-extrabold text-base rounded-2xl transition-all duration-300 hover:scale-[1.03] shadow-yellow-glow overflow-hidden"
                >
                  <span className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                  Fazer Cadastro
                  <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </a>
                
                <a 
                  href="#apresentacao"
                  className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold text-base rounded-2xl border border-white/10 transition-all duration-300 hover:border-brand-yellow/30"
                >
                  Conhecer Proposta
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/5 pt-8 w-full max-w-lg">
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white">100%</span>
                  <span className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Verificados</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-brand-yellow">Elite</span>
                  <span className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Atendimento</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white">24/7</span>
                  <span className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Tranquilidade</span>
                </div>
              </div>
            </motion.div>

            {/* Hero Right Logo Image (Floating 3D Frame) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative group p-4 sm:p-6">
                {/* Glowing Background Ring */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-yellow/20 to-transparent rounded-3xl filter blur-2xl opacity-75 group-hover:scale-105 transition-transform duration-500" />
                
                {/* Visual Image Container with golden neon border */}
                <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-3xl bg-brand-black-light border-4 border-brand-yellow/40 p-4 shadow-2xl flex items-center justify-center overflow-hidden hover:border-brand-yellow transition-all duration-500">
                  <motion.img 
                    src="/logo.png" 
                    alt="Bem-Te-Vi Logo" 
                    className="w-full h-full object-contain rounded-2xl"
                    animate={{ 
                      y: [0, -10, 0],
                    }}
                    transition={{ 
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  
                  {/* Rotating decorative arc */}
                  <div className="absolute inset-0 border-t-2 border-brand-yellow rounded-3xl animate-spin [animation-duration:12s] opacity-30 pointer-events-none" />
                </div>

                {/* Floating safety badge */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="absolute bottom-6 -left-4 bg-brand-black border border-white/10 px-5 py-3 rounded-2xl flex items-center gap-3 shadow-2xl backdrop-blur-md"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-yellow/10 flex items-center justify-center text-brand-yellow">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs text-gray-400">Padrão de Exclusividade</span>
                    <span className="text-sm font-bold text-white">Sua Corrida, Seu Caminho</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. PEQUENA APRESENTAÇÃO DO APP */}
        <section id="apresentacao" className="bg-brand-black-dark py-20 px-4 md:px-8 border-y border-white/5 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,215,0,0.02),transparent)] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="flex flex-col items-center"
            >
              <Compass className="w-12 h-12 text-brand-yellow mb-6 animate-pulse" />
              
              <h3 className="text-xs font-bold text-brand-yellow uppercase tracking-widest mb-4">
                O Conceito
              </h3>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-8">
                TRANSPORTE PENSADO PARA A SUA TRANQUILIDADE
              </h2>
              
              {/* Premium presentation quote/card */}
              <div className="p-8 sm:p-12 rounded-3xl bg-brand-black border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-brand-yellow to-brand-yellow-dark" />
                <p className="text-gray-200 text-lg sm:text-xl md:text-2xl font-light leading-relaxed text-justify sm:text-center italic">
                  "O Bem-Te-Vi conecta passageiros a motoristas selecionados, oferecendo uma experiência de transporte mais segura, humana e confiável para deslocamentos profissionais, familiares ou situações que exigem maior cuidado."
                </p>
                
                {/* Specific target group indicators */}
                <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                  <div className="px-3 py-2 bg-white/5 rounded-lg">Advogados</div>
                  <div className="px-3 py-2 bg-white/5 rounded-lg">Juízes</div>
                  <div className="px-3 py-2 bg-white/5 rounded-lg">Empresários</div>
                  <div className="px-3 py-2 bg-white/5 rounded-lg">Famílias</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3.1 VÍDEO DE APRESENTAÇÃO */}
        <section id="video-apresentacao" className="py-20 px-4 md:px-8 max-w-5xl mx-auto text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-yellow/5 rounded-full filter blur-[100px] -z-10 pointer-events-none" />
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="flex flex-col items-center"
          >
            <h3 className="text-xs font-bold text-brand-yellow uppercase tracking-widest mb-3">
              Vídeo de Apresentação
            </h3>
            
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-8">
              Veja Como Funciona o Bem-Te-Vi
            </h2>
            
            {/* YouTube Embed Container styled like a premium player frame */}
            <div className="w-full relative rounded-3xl overflow-hidden border border-white/10 bg-brand-black-light p-2 md:p-3 shadow-2xl shadow-yellow-glow/10 hover:border-brand-yellow/40 hover:shadow-yellow-glow/20 transition-all duration-500 group">
              {/* Outer decorative line resembling the brand logo's dashed road */}
              <div className="absolute inset-0 border border-dashed border-white/5 group-hover:border-brand-yellow/20 rounded-3xl pointer-events-none transition-colors duration-500" />
              
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-inner">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/fIxgRV4fIDI"
                  title="Vídeo de Apresentação Bem-Te-Vi"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm mt-6 max-w-xl font-light">
              Assista ao vídeo e conheça um pouco mais sobre nossa proposta de transporte exclusivo e humanizado.
            </p>
          </motion.div>
        </section>

        {/* 4. BANDEIRAS DO APLICATIVO (4 Cards Bonitos) */}
        <section id="diferenciais" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-xs font-bold text-brand-yellow uppercase tracking-widest mb-3">
              Diferenciais
            </h3>
            <h2 className="text-3xl md:text-5xl font-black uppercase">
              As Bandeiras do Nosso Aplicativo
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto font-light">
              Compromissos essenciais para uma viagem exclusiva, projetada para atender aos perfis mais exigentes.
            </p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {flags.map((flag, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="p-8 bg-brand-black-light border border-white/5 rounded-2xl hover:border-brand-yellow/30 transition-all duration-300 shadow-premium flex flex-col justify-between h-full group"
              >
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-brand-black flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                    {flag.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-white font-sans group-hover:text-brand-yellow transition-colors duration-200">
                    {flag.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    {flag.desc}
                  </p>
                </div>
                
                <div className="mt-8 flex items-center gap-1.5 text-xs font-bold text-brand-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Padrão Premium</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* 4.1 SEÇÃO DE CADASTRO */}
        <section id="cadastro" className="py-20 px-4 md:px-8 max-w-7xl mx-auto relative overflow-hidden">
          {/* Subtle road background path layout */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 border-t border-dashed border-white/5 -z-10" />
          
          <div className="text-center mb-16">
            <h3 className="text-xs font-bold text-brand-yellow uppercase tracking-widest mb-3">
              Cadastro
            </h3>
            <h2 className="text-3xl md:text-5xl font-black uppercase">
              Escolha seu Caminho
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto font-light">
              Cadastre-se na plataforma Bem-Te-Vi e comece hoje mesmo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            
            {/* Card Passageiro 🚖 */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              className="relative p-8 md:p-10 bg-gradient-to-br from-brand-black-light to-brand-black/90 border border-white/5 rounded-3xl hover:border-brand-yellow/30 transition-all duration-300 shadow-premium flex flex-col justify-between overflow-hidden group"
            >
              {/* Dynamic road animation inside the card background */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-gray overflow-hidden">
                <motion.div 
                  className="w-[200%] h-full bg-[linear-gradient(90deg,transparent_50%,var(--color-brand-yellow)_50%)] bg-[length:20px_100%] opacity-20"
                  animate={{ x: [0, -40] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                />
              </div>

              <div>
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center text-brand-yellow group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl select-none">🚖</span>
                  </div>
                  
                  {/* Micro-car crossing line animation */}
                  <div className="w-24 h-6 relative overflow-hidden opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/20" />
                    <motion.span 
                      className="absolute bottom-0 left-0 text-xs"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    >
                      🚗
                    </motion.span>
                  </div>
                </div>

                <h3 className="text-2xl md:text-3xl font-black text-white mb-4 group-hover:text-brand-yellow transition-colors duration-200 uppercase">
                  Quero ser Passageiro 🚖
                </h3>
                
                <p className="text-gray-300 text-base font-light leading-relaxed mb-8">
                  Viaje com mais segurança, confiança e tranquilidade.
                </p>
              </div>

              <div className="mt-auto">
                <a
                  href={WHATSAPP_PASSAGEIRO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex justify-center items-center gap-3 px-6 py-4 bg-brand-yellow hover:bg-brand-yellow-light text-brand-black font-extrabold text-base rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-yellow-glow"
                >
                  Quero me cadastrar
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Card Motorista 🚗 */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              className="relative p-8 md:p-10 bg-gradient-to-br from-brand-black-light to-brand-black/90 border border-white/5 rounded-3xl hover:border-brand-yellow/30 transition-all duration-300 shadow-premium flex flex-col justify-between overflow-hidden group"
            >
              {/* Dynamic road animation inside the card background */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-gray overflow-hidden">
                <motion.div 
                  className="w-[200%] h-full bg-[linear-gradient(90deg,transparent_50%,var(--color-brand-yellow)_50%)] bg-[length:20px_100%] opacity-20"
                  animate={{ x: [0, -40] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                />
              </div>

              <div>
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center text-brand-yellow group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl select-none">🚗</span>
                  </div>
                  
                  {/* Rotating steer wheel animation */}
                  <motion.div 
                    className="w-10 h-10 rounded-full border border-dashed border-brand-yellow/30 flex items-center justify-center text-brand-yellow/60 group-hover:text-brand-yellow"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                  >
                    <Compass className="w-5 h-5" />
                  </motion.div>
                </div>

                <h3 className="text-2xl md:text-3xl font-black text-white mb-4 group-hover:text-brand-yellow transition-colors duration-200 uppercase">
                  Quero ser Motorista 🚗
                </h3>
                
                <p className="text-gray-300 text-base font-light leading-relaxed mb-8">
                  Faça parte da equipe Bem-Te-Vi e ofereça um transporte diferenciado aos seus clientes.
                </p>
              </div>

              <div className="mt-auto">
                <a
                  href={WHATSAPP_MOTORISTA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex justify-center items-center gap-3 px-6 py-4 bg-white/5 hover:bg-white/10 text-white font-extrabold text-base rounded-2xl border border-white/10 transition-all duration-300 hover:border-brand-yellow/30 hover:scale-[1.02]"
                >
                  Quero ser parceiro
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

          </div>
        </section>

        {/* 5. FEEDBACKS (3 Cards de Depoimentos Elegantes) */}
        <section id="feedbacks" className="bg-brand-black-dark py-20 px-4 md:px-8 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-xs font-bold text-brand-yellow uppercase tracking-widest mb-3">
                Avaliações
              </h3>
              <h2 className="text-3xl md:text-5xl font-black uppercase">
                Quem viaja aprova e recomenda
              </h2>
              <p className="text-gray-400 mt-4 max-w-xl mx-auto font-light">
                Histórias reais de passageiros que escolheram a paz de espírito e o respeito em seus trajetos diários.
              </p>
            </div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {feedbacks.map((fb, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="p-8 bg-brand-black border border-white/5 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Decorative background quote symbol */}
                  <div className="absolute top-4 right-6 text-9xl font-serif text-white/5 select-none leading-none -z-1">
                    “
                  </div>

                  <div>
                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(fb.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
                      ))}
                    </div>

                    <p className="text-gray-300 text-base italic leading-relaxed font-light mb-8 relative z-10">
                      "{fb.text}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 border-t border-white/5 pt-6 mt-auto">
                    <div className="w-10 h-10 rounded-full bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center font-bold text-brand-yellow">
                      {fb.name.charAt(4)}
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-sm font-bold text-white">{fb.name}</span>
                      <span className="text-xs text-gray-500">{fb.role}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 6. CHAMADA FINAL */}
        <section className="relative px-4 md:px-8 py-20 max-w-5xl mx-auto text-center overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-yellow/5 rounded-full filter blur-[100px] -z-10 pointer-events-none" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="p-12 md:p-20 rounded-3xl bg-brand-black-light border border-white/5 shadow-2xl relative overflow-hidden flex flex-col items-center"
          >
            {/* Glowing accents */}
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-yellow/10 rounded-full filter blur-xl" />
            <div className="absolute -bottom-12 -left-12 w-24 h-24 bg-brand-yellow/10 rounded-full filter blur-xl" />

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight uppercase leading-tight mb-6">
              Viaje com mais segurança <br />
              e tranquilidade.
            </h2>
            
            <p className="text-gray-400 text-base sm:text-lg max-w-lg mb-10 font-light">
              Tenha ao seu alcance motoristas qualificados, veículos confortáveis e suporte sempre ativo. Peça sua viagem com facilidade agora.
            </p>

            <a 
              href={WHATSAPP_CONTATO_FINAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-brand-yellow hover:bg-brand-yellow-light text-brand-black font-extrabold text-lg rounded-2xl transition-all duration-300 hover:scale-[1.05] shadow-yellow-glow"
            >
              <Phone className="w-5 h-5 fill-brand-black" />
              Falar com o Bem-Te-Vi
            </a>
          </motion.div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-brand-black-dark border-t border-white/5 py-12 px-4 md:px-8 text-center text-gray-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-black border border-brand-yellow/30 overflow-hidden p-0.5">
              <img src="/logo.png" alt="Bem-Te-Vi Logo" className="w-full h-full object-contain rounded-md" />
            </div>
            <span className="font-extrabold text-sm text-white tracking-widest uppercase flex flex-col items-center md:items-start">
              BEM-TE-VI
              <span className="text-brand-yellow text-[9px] tracking-wider -mt-1 font-semibold">SUA CORRIDA, SEU CAMINHO.</span>
            </span>
          </div>

          <p className="font-light">
            &copy; {new Date().getFullYear()} Bem-Te-Vi Security Car. Todos os direitos reservados.
          </p>

          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-yellow transition-colors">Termos de Uso</a>
            <span className="text-white/5">|</span>
            <a href="#" className="hover:text-brand-yellow transition-colors">Privacidade</a>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App
