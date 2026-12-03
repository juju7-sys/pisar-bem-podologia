# Integração da agenda — pendências

O site consulta o banco informado com sua chave pública. O prefixo `Sb_publishable_` foi corrigido para `sb_publishable_`; a consulta de bloqueios passou a responder HTTP 200. Nenhum dado de cliente foi lido durante essa verificação.

As funções administrativas solicitadas estão conectadas no código. Um login inválido foi rejeitado pelo banco. O painel com credenciais válidas, cancelamentos e bloqueios reais ainda não foram verificados.

## Funções necessárias no banco externo

1. `disponibilidade_publica(p_inicio date, p_fim date)` — retorna array de `{ data: 'YYYY-MM-DD', horario: 'HH:mm' }`, somente vagas livres. Deve calcular horários de quarta a sábado, sessões de 60 minutos, excluindo datas passadas, consultas ocupadas e bloqueios completos ou específicos. Início/fim do expediente ainda precisam ser informados. Essa função não existe no banco consultado: HTTP 404.
2. `criar_agendamento_publico(p_nome_cliente text, p_whatsapp text, p_tratamento text, p_data date, p_horario time)` — valida os dados no banco e retorna `{ id: ... }` apenas após inserir a reserva confirmada. Deve recusar vaga fora do expediente, ocupada ou bloqueada e validar tratamento e limites dos campos. É uma função adicional necessária; não foi criada ou presumida disponível no banco externo.

O site não faz SELECT público de agendamentos nem insere diretamente após uma checagem no navegador. Isso evita expor clientes e não promete reservas sem proteção contra concorrência.

## Garantias necessárias no banco

- Reserva, bloqueio e cancelamento devem usar a mesma estratégia de exclusão mútua por data, dentro da transação, além de índice único para vagas ativas. Bloqueio deve compartilhar a trava para não correr em paralelo com reserva.
- RLS e permissões devem impedir leitura pública de nomes e telefones; a RPC pública de disponibilidade retorna apenas datas e horários.
- Todas as RPCs administrativas precisam validar Nome e Senha a cada chamada; nenhuma autorização pode depender da tela aberta.
- Senhas devem ser armazenadas como hashes seguros e nunca retornadas pelas RPCs.
- Confirmar o formato de retorno real de login_profissional: o código aceita `true`, `{ success: true }` ou `{ sucesso: true }`, nunca strings ou objetos apenas truthy.
- A consulta pública de bloqueios lê apenas id, data_bloqueio e horario, com limite de 500. Se houver mais registros, fornecer paginação ou RPC administrativa para a listagem completa antes de usar em produção.

## Como continuar

Conectar o projeto externo por Configurações → Geral → Supabase externo → Conectar permite gerenciar/verificar o banco existente. Não foi provisionado um banco diferente, para não separar a clínica dos dados existentes.

**Reserva real: NÃO VERIFICADA. Painel com login válido: NÃO VERIFICADO.** A confirmação permanece indisponível enquanto não houver disponibilidade confirmada pelo banco.