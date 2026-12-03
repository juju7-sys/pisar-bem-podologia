import { createFileRoute } from '@tanstack/react-router';
import { Hero, Treatments, About, Contact } from '@/components/clinic/Sections';
import { useBooking } from '@/components/clinic/Shell';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/')({ head: () => pageHead('Clínica Pisar Bem — Podologia', 'Cuidado especializado e acolhedor para seus pés com Estefania Oliveira Vieira, em Miguel Couto, Nova Iguaçu. Conheça os tratamentos e agende sua consulta.'), component: Index });
function Index() { const onBook = useBooking(); return <><Hero onBook={onBook} /><Treatments onBook={onBook} /><About /><Contact /></>; }
