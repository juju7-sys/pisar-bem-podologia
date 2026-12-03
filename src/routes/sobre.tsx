import { createFileRoute } from '@tanstack/react-router';
import { About } from '@/components/clinic/Sections';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/sobre')({ head: () => pageHead('Estefania Oliveira Vieira — Sobre a clínica', 'Conheça Estefania Oliveira Vieira, graduada em Podologia e técnica na área, e o espaço reservado e higienizado da Clínica Pisar Bem.'), component: About });
