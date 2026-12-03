import { z } from 'zod';

export const treatments = [
  { name: 'Podoprofilaxia', description: 'Higienização e prevenção completa dos pés.', price: 80, icon: 'sparkles' },
  { name: 'Tratamento em todo o pé', description: 'Cuidado completo, da sola aos dedos.', price: 100, icon: 'footprints' },
  { name: 'Remoção de unha encravada', description: 'Técnica segura, com ou sem órtese.', price: 120, icon: 'heart' },
  { name: 'Corte correto das unhas', description: 'Corte adequado para prevenir encravamentos.', price: 60, icon: 'scissors' },
  { name: 'Revitalização das lâminas', description: 'Recuperação da unha enfraquecida ou danificada.', price: 90, icon: 'leaf' },
  { name: 'Lixamento e acabamento', description: 'Finalização lisa e cuidadosa para os pés.', price: 50, icon: 'flower' },
] as const;
export const address = 'R. Profa. Marli Pereira de Carvalho, 58, Miguel Couto, Nova Iguaçu - RJ, 26070-452';
export const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
export const clinicWhatsapp = '[NUMERO_WHATSAPP_AQUI]';
export const money = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
export const dateKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
export const phoneUrl = (phone: string) => {
  const digits = phone.replace(/\D/g, '');
  if (!/^\d{10,13}$/.test(digits)) return undefined;
  return `https://wa.me/${digits.startsWith('55') && digits.length > 11 ? digits : `55${digits}`}`;
};
export const slotSchema = z.object({ data: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), horario: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/) });
export type Slot = z.infer<typeof slotSchema>;
export const sessionMinutes = 60;
export const isWorkingDate = (date: string) => {
  const weekday = new Date(`${date}T12:00:00`).getDay();
  return weekday >= 3 && weekday <= 6;
};
export type Block = { id: string | number; data_bloqueio: string; horario: string | null; motivo?: string | null };
export type Appointment = { id: string | number; nome_cliente: string; whatsapp: string; tratamento: string; data_agendamento: string; horario: string; status: string };
export function availableSlots(slots: Slot[], date: string, appointments: Pick<Appointment, 'data_agendamento' | 'horario' | 'status'>[] = [], blocks: Pick<Block, 'data_bloqueio' | 'horario'>[] = []) {
  if (!isWorkingDate(date)) return [];
  if (blocks.some(b => b.data_bloqueio === date && b.horario === null)) return [];
  return slots.filter(s => s.data === date && !blocks.some(b => b.data_bloqueio === date && b.horario?.slice(0, 5) === s.horario.slice(0, 5)) && !appointments.some(a => a.data_agendamento === date && a.status !== 'cancelado' && a.horario.slice(0, 5) === s.horario.slice(0, 5)));
}
export const bookingSchema = z.object({
  nome_cliente: z.string().trim().min(5, 'Informe seu nome completo.').max(120),
  whatsapp: z.string().transform(v => v.replace(/\D/g, '')).refine(v => /^\d{10,13}$/.test(v), 'Informe um telefone válido com DDD.'),
  tratamento: z.string().refine(v => treatments.some(t => t.name === v), 'Selecione um tratamento.'),
  data_agendamento: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Selecione uma data.'),
  horario: z.string().regex(/^\d{2}:\d{2}$/, 'Selecione um horário.'),
});
