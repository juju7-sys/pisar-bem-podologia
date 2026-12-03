import { z } from 'zod';
import { bookingSchema, slotSchema, isWorkingDate, type Appointment, type Block } from './clinic';

// The provided publishable key is public, not a professional credential.
const url = import.meta.env['VITE_CLINIC_SUPABASE_URL'] || 'https://nsypdrxmizjbmgidrfmu.supabase.co';
const key = import.meta.env['VITE_CLINIC_SUPABASE_KEY'] || 'sb_publishable_3iLWCCfWtwXg4CXWidFE2Q_AUSya5Dv';
export type Credentials = { p_nome: string; p_senha: string };
const credentialsSchema = z.object({ p_nome: z.string().trim().min(1).max(100), p_senha: z.string().min(1).max(256) });
async function request(path: string, body?: unknown) {
  const response = await fetch(`${url}/rest/v1/${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { apikey: key, 'Content-Type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (!response.ok) {
    if (response.status === 401) throw new Error('Não foi possível conectar à agenda. A clínica precisa revisar a chave de conexão.');
    if (response.status === 404) throw new Error('A agenda online ainda está sendo configurada. Tente novamente mais tarde.');
    if (response.status === 409) throw new Error('Este horário acabou de ser ocupado. Escolha outro horário.');
    throw new Error('Não foi possível concluir a operação. Tente novamente.');
  }
  const text = await response.text();
  return text ? JSON.parse(text) as unknown : null;
}
export async function rpc(name: string, credentials: Credentials, extra: Record<string, unknown> = {}) {
  return request(`rpc/${name}`, { ...extra, ...credentialsSchema.parse(credentials) });
}
export async function login(credentials: Credentials) {
  const result = await rpc('login_profissional', credentials);
  // Never treat a truthy object, array, or error message as authorization.
  const valid = result === true || (typeof result === 'object' && result !== null && !Array.isArray(result) && ('success' in result && result.success === true || 'sucesso' in result && result.sucesso === true));
  if (!valid) throw new Error('Nome ou senha inválidos.');
}
export async function loadAvailability(start: string, end: string) {
  const result = await request('rpc/disponibilidade_publica', { p_inicio: start, p_fim: end });
  return z.array(slotSchema).parse(result).filter(s => isWorkingDate(s.data));
}
export async function book(input: unknown) {
  const data = bookingSchema.parse(input);
  if (!isWorkingDate(data.data_agendamento)) throw new Error('O atendimento acontece de quarta a sábado.');
  // Must be atomic in the database: no public read of client names or phones,
  // no client-side check-then-insert race. Required RPC contract is documented.
  const result = await request('rpc/criar_agendamento_publico', {
    p_nome_cliente: data.nome_cliente, p_whatsapp: data.whatsapp, p_tratamento: data.tratamento,
    p_data: data.data_agendamento, p_horario: data.horario,
  });
  if (result === false) throw new Error('Horário não disponível. Escolha outro horário.');
  if (typeof result !== 'object' || result === null || Array.isArray(result) || !('id' in result) || !result.id) throw new Error('A reserva não foi confirmada pela agenda. Tente novamente.');
  return result;
}
const appointmentSchema = z.object({ id: z.union([z.string(), z.number()]), nome_cliente: z.string(), whatsapp: z.string(), tratamento: z.string(), data_agendamento: z.string(), horario: z.string(), status: z.string() });
export async function listAppointments(credentials: Credentials): Promise<Appointment[]> {
  return z.array(appointmentSchema).parse(await rpc('listar_agendamentos_admin', credentials));
}
export async function listBlocks(): Promise<Block[]> {
  return z.array(z.object({ id: z.union([z.string(), z.number()]), data_bloqueio: z.string(), horario: z.string().nullable() })).parse(await request('bloqueios?select=id,data_bloqueio,horario&order=data_bloqueio.asc&limit=500'));
}
