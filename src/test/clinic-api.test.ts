import { afterEach, describe, expect, it, vi } from 'vitest';
import { login } from '@/lib/clinic-api';
afterEach(() => vi.unstubAllGlobals());
describe('Validação profissional por RPC', () => {
  it('não autoriza objetos de erro ou respostas apenas truthy', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ message: 'Senha inválida' }), { status: 200 })));
    await expect(login({ p_nome: 'teste', p_senha: 'senha-de-teste' })).rejects.toThrow('Nome ou senha inválidos.');
  });
  it('só autoriza resultado positivo explícito da RPC', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('true', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(login({ p_nome: 'teste', p_senha: 'senha-de-teste' })).resolves.toBeUndefined();
    expect(fetchMock.mock.calls[0]?.[0]).toContain('/rpc/login_profissional');
  });
});
