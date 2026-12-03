import { createFileRoute } from '@tanstack/react-router';
import { Treatments } from '@/components/clinic/Sections';
import { useBooking } from '@/components/clinic/Shell';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/tratamentos')({ head: () => pageHead('Tratamentos e preços', 'Conheça os seis tratamentos da Clínica Pisar Bem: podoprofilaxia, unha encravada, corte correto, revitalização e cuidados completos dos pés.'), component: TreatmentsPage });
function TreatmentsPage() { const onBook = useBooking(); return <Treatments onBook={onBook} full />; }
