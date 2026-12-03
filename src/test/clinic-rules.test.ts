import { describe, expect, it } from 'vitest';
import { treatments, availableSlots, sessionMinutes, isWorkingDate, bookingSchema } from '@/lib/clinic';
const date = '2026-12-03';
const slots = [{ data: date, horario: '09:00' }, { data: date, horario: '10:00' }];
describe('Preços por sessão', () => {
  it.each([['Podoprofilaxia', 80], ['Tratamento em todo o pé', 100], ['Remoção de unha encravada', 120], ['Corte correto das unhas', 60], ['Revitalização das lâminas', 90], ['Lixamento e acabamento', 50]])('%s custa R$ %s', (name, price) => { expect(treatments.find(t => t.name === name)?.price).toBe(price); });
});
describe('Regras da agenda', () => {
  it('dia inteiro bloqueado não oferece nenhum horário', () => expect(availableSlots(slots, date, [], [{ data_bloqueio: date, horario: null }])).toEqual([]));
  it('um horário bloqueado não pode ser reservado', () => expect(availableSlots(slots, date, [], [{ data_bloqueio: date, horario: '09:00:00' }]).map(s => s.horario)).toEqual(['10:00']));
  it('um agendamento ocupado impede a mesma vaga', () => expect(availableSlots(slots, date, [{ data_agendamento: date, horario: '09:00:00', status: 'confirmado' }]).map(s => s.horario)).toEqual(['10:00']));
  it('cancelar libera o horário que não está bloqueado', () => expect(availableSlots(slots, date, [{ data_agendamento: date, horario: '09:00', status: 'cancelado' }])).toEqual(slots));
  it('cancelamento não sobrepõe um bloqueio de dia inteiro', () => expect(availableSlots(slots, date, [{ data_agendamento: date, horario: '09:00', status: 'cancelado' }], [{ data_bloqueio: date, horario: null }])).toEqual([]));
  it('cada sessão dura uma hora', () => expect(sessionMinutes).toBe(60));
  it('atende somente quarta, quinta, sexta e sábado', () => {
    expect(['2026-12-02','2026-12-03','2026-12-04','2026-12-05'].map(isWorkingDate)).toEqual([true,true,true,true]);
    expect(['2026-12-06','2026-12-07','2026-12-08'].map(isWorkingDate)).toEqual([false,false,false]);
  });
  it('não aceita telefone inválido', () => expect(bookingSchema.safeParse({ nome_cliente: 'Cliente Teste', whatsapp: '123', tratamento: 'Podoprofilaxia', data_agendamento: date, horario: '09:00' }).success).toBe(false));
});
