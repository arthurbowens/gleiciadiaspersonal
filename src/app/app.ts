import { Component, HostListener, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly document = inject(DOCUMENT);

  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly currentYear = new Date().getFullYear();

  protected readonly whatsappBase = 'https://wa.me/5561982100227';

  protected readonly navLinks = [
    { label: 'Especialidades', href: '#especialidades' },
    { label: 'Método', href: '#metodo' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Contato', href: '#contato' },
  ] as const;

  protected readonly specialties = [
    {
      title: 'Treinamento feminino',
      description:
        'Planos pensados para o corpo e a rotina da mulher — força, postura e bem-estar com acompanhamento de perto.',
      message: 'Olá Gleicia! Quero saber mais sobre o treinamento feminino.',
      icon: 'women' as const,
    },
    {
      title: 'Terceira idade',
      description:
        'Condicionamento físico seguro para manter autonomia, equilíbrio e qualidade de vida com progressão cuidadosa.',
      message: 'Olá Gleicia! Tenho interesse no condicionamento para terceira idade.',
      icon: 'senior' as const,
    },
    {
      title: 'Resultados com segurança',
      description:
        'Evolução real sem atalhos: técnica correta, carga adequada e acompanhamento contínuo em cada etapa.',
      message: 'Olá Gleicia! Quero resultados com segurança e acompanhamento.',
      icon: 'shield' as const,
    },
  ] as const;

  protected readonly steps = [
    {
      title: 'Conversa inicial',
      description: 'Você conta objetivos, rotina e limitações. Eu entendo o ponto de partida.',
    },
    {
      title: 'Plano sob medida',
      description: 'Montamos o treino certo para o seu momento — sem fórmula genérica.',
    },
    {
      title: 'Acompanhamento',
      description: 'Ajustes constantes, foco na execução e evolução com segurança.',
    },
  ] as const;

  @HostListener('window:scroll')
  onScroll(): void {
    const y = this.document.defaultView?.scrollY ?? 0;
    this.scrolled.set(y > 24);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => {
      const next = !open;
      this.document.body.style.overflow = next ? 'hidden' : '';
      return next;
    });
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    this.document.body.style.overflow = '';
  }

  whatsappUrl(message: string): string {
    return `${this.whatsappBase}?text=${encodeURIComponent(message)}`;
  }
}
