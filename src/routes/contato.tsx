import { createFileRoute } from '@tanstack/react-router';
import { Contact } from '@/components/clinic/Sections';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/contato')({ head: () => pageHead('Localização e contato', 'Visite a Clínica Pisar Bem na R. Profa. Marli Pereira de Carvalho, 58, Miguel Couto, Nova Iguaçu - RJ. Consulte a rota e agende seu atendimento.'), component: Contact });
