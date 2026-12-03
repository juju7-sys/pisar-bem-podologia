import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { endOfMonth, startOfMonth, addMonths } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CalendarDays, CheckCircle2, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { treatments, money, dateKey, bookingSchema } from '@/lib/clinic';
import { book, loadAvailability } from '@/lib/clinic-api';

export function Booking({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [month, setMonth] = useState(new Date());
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const queryClient = useQueryClient();
  const start = dateKey(startOfMonth(month));
  const end = dateKey(endOfMonth(month));
  const availability = useQuery({ queryKey: ['availability', start, end], queryFn: () => loadAvailability(start, end), enabled: open, retry: false, staleTime: 0, refetchInterval: open ? 15000 : false });
  const slots = availability.data ?? [];
  const chosenDate = date ? dateKey(date) : '';
  const choices = slots.filter(s => s.data === chosenDate);
  const mutation = useMutation({ mutationFn: book, onSuccess: () => { setConfirmed(true); void queryClient.invalidateQueries({ queryKey: ['availability'] }); }, onError: (e) => { setError(e.message); setTime(''); void availability.refetch(); } });
  function submit(event: React.FormEvent) {
    event.preventDefault(); setError('');
    const parsed = bookingSchema.safeParse({ nome_cliente: name, whatsapp: phone, tratamento: treatment, data_agendamento: chosenDate, horario: time });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? 'Verifique os dados.'); return; }
    if (!slots.some(s => s.data === chosenDate && s.horario.slice(0, 5) === time)) { setError('Selecione um horário disponível.'); return; }
    mutation.mutate(parsed.data);
  }
  function close(value: boolean) {
    onOpenChange(value);
    if (!value && confirmed) { setConfirmed(false); setName(''); setPhone(''); setTreatment(''); setDate(undefined); setTime(''); }
  }
  return <Dialog open={open} onOpenChange={close}><DialogContent className="booking-dialog">
    {confirmed ? <div className="py-8 text-center"><CheckCircle2 className="mx-auto mb-5 size-12 text-primary" /><DialogTitle className="font-display text-3xl">Agendamento confirmado!</DialogTitle><DialogDescription className="mt-4">{name}, seu horário foi reservado com sucesso.</DialogDescription><p className="my-5 text-sm">{treatment}<br />{date?.toLocaleDateString('pt-BR')} às {time}</p><Button onClick={() => close(false)}>Concluir <CheckCircle2 /></Button></div> : <>
      <span className="eyebrow"><CalendarDays className="size-4" /> Um cuidado só seu</span>
      <DialogTitle className="font-display text-3xl leading-tight">Marque seu horário em segundos</DialogTitle>
      <DialogDescription>Escolha o cuidado que seus pés precisam.</DialogDescription>
      <form onSubmit={submit} className="mt-2 grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2"><label className="field-label">Nome completo<Input value={name} onChange={e => setName(e.target.value)} autoComplete="name" placeholder="Seu nome completo" required maxLength={120} /></label><label className="field-label">WhatsApp / telefone<Input value={phone} onChange={e => setPhone(e.target.value)} type="tel" autoComplete="tel" placeholder="(21) 99999-9999" required maxLength={20} /></label></div>
        <label className="field-label">Tratamento desejado<select className="form-select" value={treatment} onChange={e => setTreatment(e.target.value)} required><option value="">Selecione um tratamento</option>{treatments.map(t => <option key={t.name} value={t.name}>{t.name} — {money(t.price)}</option>)}</select></label>
        {availability.isError && <p className="notice-error" role="alert">{availability.error.message}</p>}
        <div className="grid gap-5 sm:grid-cols-2"><div><p className="field-label mb-2">Data desejada</p><Calendar locale={ptBR} mode="single" selected={date} onSelect={value => { setDate(value); setTime(''); }} month={month} onMonthChange={value => { setMonth(value); setDate(undefined); setTime(''); }} startMonth={new Date()} endMonth={addMonths(new Date(), 5)} disabled={day => dateKey(day) < dateKey(new Date()) || !slots.some(s => s.data === dateKey(day))} className="pointer-events-auto" /></div><div><p className="field-label mb-4">Horário desejado</p>{availability.isFetching ? <p className="flex items-center gap-2 text-xs text-muted-foreground"><Loader2 className="size-4 animate-spin" /> Consultando disponibilidade…</p> : !date ? <p className="text-xs leading-relaxed text-muted-foreground">Selecione uma data disponível.</p> : choices.length === 0 ? <p className="text-xs text-muted-foreground">Nenhum horário disponível neste dia.</p> : <div className="grid grid-cols-3 gap-2">{choices.map(s => <Button type="button" key={s.horario} size="sm" variant={time === s.horario.slice(0, 5) ? 'default' : 'outline'} onClick={() => setTime(s.horario.slice(0, 5))}>{s.horario.slice(0, 5)}</Button>)}</div>}</div></div>
        {error && <p className="notice-error" role="alert">{error}</p>}
        <Button type="submit" size="lg" disabled={mutation.isPending || !time || availability.isError || availability.isFetching}>{mutation.isPending ? <Loader2 className="animate-spin" /> : <CalendarDays />} {mutation.isPending ? 'Confirmando…' : 'Confirmar meu agendamento'} <ArrowRight /></Button>
        <p className="flex items-center justify-center gap-2 text-center text-[10px] text-muted-foreground"><ShieldCheck className="size-3" /> Seus dados são usados apenas para o atendimento.</p>
      </form>
    </>}
  </DialogContent></Dialog>;
}
