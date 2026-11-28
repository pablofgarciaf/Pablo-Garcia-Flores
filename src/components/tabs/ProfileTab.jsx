import React from 'react';
import { MapPin, ShieldCheck, Award, FileCheck, Cpu, CheckCircle2, Sparkles, BrainCircuit, Bot } from 'lucide-react';
import { cvContent } from '../../data/cvContent';
import { handleDownloadCV } from '../../utils/pdfGenerator';

export default function ProfileTab({ setActiveTab }) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 flex flex-col justify-between h-full">
      <div>
        {/* Mobile ONLY Executive Hero Card (Hidden on Desktop to prevent duplicate photo!) */}
        <div className="block lg:hidden executive-card p-6 rounded-3xl mb-6 flex flex-col items-center text-center relative overflow-hidden group border-sky-400/30">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-sky-500 via-blue-500 to-purple-500"></div>

          {/* Photo and mobile-only SinergIA shortcut */}
          <div className="flex w-full items-center justify-center mb-4">
            <button type="button" onClick={handleDownloadCV} aria-label="Descargar CV haciendo clic en la foto" className="w-32 h-32 rounded-full overflow-hidden border-4 border-dynamic-avatar shadow-[0_0_30px_rgba(56,189,248,0.35)] relative cursor-pointer hover:scale-105 transition-transform">
              <img
                src="/foto.png"
                alt="Pablo Fabricio García Flores"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/20 rounded-full"></div>
            </button>
          </div>

          <h1 className="text-2xl font-black heading-main tracking-tight mb-1">
            Pablo Fabricio<br />García Flores
          </h1>

          <p className="text-xs font-black tracking-[0.2em] uppercase text-dynamic-role mb-3">
            Ing. Administración de Empresas
          </p>

          <div className="flex flex-wrap justify-center items-center gap-1.5">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-dynamic-badge text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-dynamic-role" />
              <span>Control Operativo & Activos</span>
            </div>
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-400/30 text-purple-300 text-[11px] font-bold">
              <BrainCircuit className="w-3.5 h-3.5 text-purple-400" />
              <span>Datos & Automatización</span>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('assistant')}
              aria-label="Abrir SinergIA Asistente"
              title="Abrir SinergIA Asistente"
              className="lg:hidden h-8 w-8 inline-flex items-center justify-center rounded-xl bg-sky-500/10 border border-sky-400/30 text-sky-300 shadow-sm transition-all hover:bg-sky-500/20 active:scale-95"
            >
              <Bot className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Glassmorphism Pure Showcase Card */}
        <div className="mb-6 p-6 rounded-3xl bg-white/10 dark:bg-slate-900/40 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-400 shadow-inner">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">✨ Efecto Glassmorphism Activo</h3>
              <p className="text-xs text-sky-200/80">Vidrio auténtico translúcido con desenfoque de fondo y borde de luz.</p>
            </div>
          </div>
          <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-white font-bold">
            Frosted Glass
          </span>
        </div>

        {/* Location & AI Badges Header */}
        <div className="flex flex-wrap items-center gap-3 text-xs uppercase font-bold tracking-[0.2em] text-sky-400 mb-4">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/20">
            <MapPin className="h-3.5 w-3.5" /> Quito, Ecuador
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-400/20 text-purple-300">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" /> Automatización & Datos Operativos
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl heading-main font-black mb-6 leading-[1.15]">
          {cvContent.target.headline}
        </h2>

        {/* Bio */}
        <div className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mb-8 font-normal text-justify space-y-4">
          <p>
            {cvContent.target.summary}
          </p>
          <p>
            {cvContent.target.secondLine}
          </p>
        </div>

        {/* Executive KPI Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="executive-card p-5 lg:p-6 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-4 right-4 text-sky-400/20 group-hover:text-sky-400/40 transition-colors">
              <Award className="w-8 h-8" />
            </div>
            <div className="text-3xl lg:text-4xl font-black text-white mb-1 font-heading tracking-tight">15+</div>
            <div className="text-[11px] font-bold tracking-wider uppercase text-sky-400 mb-1">Años de Servicio</div>
            <div className="text-xs text-slate-400">Judicatura y Registro Civil del Ecuador</div>
          </div>

          <div className="executive-card p-5 lg:p-6 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-4 right-4 text-emerald-400/20 group-hover:text-emerald-400/40 transition-colors">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="text-2xl lg:text-3xl font-black text-emerald-400 mb-1 font-heading tracking-tight">Control</div>
            <div className="text-[11px] font-bold tracking-wider uppercase text-emerald-400 mb-1">Control operativo</div>
            <div className="text-xs text-slate-400">Evidencia, seguimiento y consistencia</div>
          </div>

          <div className="executive-card p-5 lg:p-6 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-4 right-4 text-purple-400/20 group-hover:text-purple-400/40 transition-colors">
              <Cpu className="w-8 h-8" />
            </div>
            <div className="pr-10 text-xl lg:text-2xl font-black text-purple-300 mb-1 font-heading tracking-tight leading-tight">Automatización</div>
            <div className="text-[11px] font-bold tracking-wider uppercase text-purple-400 mb-1">Informes & seguimiento</div>
            <div className="text-xs text-slate-400">Herramientas digitales con revisión profesional</div>
          </div>
        </div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="executive-card p-5 rounded-2xl flex items-start gap-4">
            <div className="p-3 bg-sky-500/10 border border-sky-400/20 rounded-xl text-sky-400 shrink-0">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-1">Control de activos e inventarios</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Levantamientos físicos, codificación, control de ubicaciones y asignación clara de responsables.
              </p>
            </div>
          </div>

          <div className="executive-card p-5 rounded-2xl flex items-start gap-4">
            <div className="p-3 bg-purple-500/10 border border-purple-400/20 rounded-xl text-purple-400 shrink-0">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-1">Innovación aplicada al negocio</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Automatización y asistentes de IA para ordenar información, acelerar consultas y reducir trabajo repetitivo.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
