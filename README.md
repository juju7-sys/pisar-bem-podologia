# Pisar Bem Podologia

Crie o site oficial da "Clínica Pisar Bem — Podologia" com visual elegante, limpo e acolhedor, usando paleta em tons de verde suave, verde escuro e fundo off-white/branco, tipografia clássica para títulos combinada com fonte moderna de fácil leitura, e cartões arredondados bem organizados. Conecte todo o sistema de agendamento, bloqueio de datas/horários e acesso restrito da profissional ao Supabase.

1. IDENTIDADE, TEXTOS E IMAGENS:
- Cabeçalho/topo: nome "Clínica Pisar Bem — Podologia" (com destaque para "Pisar Bem Podologia") e botão "Agendar horário".
- Seção principal (Hero):
  • Subtítulo: "Podologia clínica & estética do pé"
  • Título: "Cuidado especializado, do jeito que seus pés merecem."
  • Descrição: "Atendimento individual e acolhedor, com técnicas seguras para unhas, calos e cuidados diários do pé. Feito para quem quer resultado — e conforto."
  • Botões: "Marcar minha consulta" (abre o agendamento) e "Ver tratamentos e preços" (leva para a lista de tratamentos).
  • Espaço de imagem: use o marcador [IMAGEM 1] como espaço reservado para eu inserir a imagem principal depois.
- Seção "Sobre a clínica":
  • Título: "Estefania Oliveira Vieira"
  • Texto: "Graduada em Podologia e técnica na área, com atendimento cuidadoso e foco na saúde e no bem-estar dos seus pés, em um espaço reservado e higienizado."
  • Lista de especialidades com ícone de verificação:
    - Podoprofilaxia
    - Tratamento em todo o pé
    - Remoção de unha encravada
    - Corte correto das unhas
    - Revitalização das lâminas ungueais
    - Lixamento e acabamento
  • Espaços de imagens: use [IMAGEM 2] e [IMAGEM 3] como espaços reservados para eu colocar depois as fotos do consultório e dos trabalhos realizados.
- Seção "Tratamentos" ("Cuidados para cada necessidade do seu pé"):
  • Exibir em cartões organizados com nome, descrição e valor de referência:
    1. Podoprofilaxia — Higienização e prevenção completa dos pés. — R$ 80,00 por sessão
    2. Tratamento em todo o pé — Cuidado completo, da sola aos dedos. — R$ 100,00 por sessão
    3. Remoção de unha encravada — Técnica segura, com ou sem órtese. — R$ 120,00 por sessão
    4. Corte correto das unhas — Corte adequado para prevenir encravamentos. — R$ 60,00 por sessão
    5. Revitalização das lâminas — Recuperação da unha enfraquecida ou danificada. — R$ 90,00 por sessão
    6. Lixamento e acabamento — Finalização lisa e cuidadosa para os pés. — R$ 50,00 por sessão
- Seção "Localização & Contato" ("Venha nos visitar"):
  • Cartão com o endereço completo:
    - R. Profa. Marli Pereira de Carvalho, 58
    - Miguel Couto, Nova Iguaçu - RJ
    - CEP 26070-452
    - Edifício com diretório de clínicas — Clínica Pisar Bem Podologia
    - Atendimento e agendamentos pelo WhatsApp
  • Botão "Ver rota no Google Maps" levando diretamente para o endereço "R. Profa. Marli Pereira de Carvalho, 58, Miguel Couto, Nova Iguaçu - RJ, 26070-452".
- Contato discreto e Rodapé:
  • Coloque um ícone/botão bem discreto no cantinho da tela (canto inferior) para quem quiser falar diretamente no WhatsApp da profissional, usando o espaço reservado [NUMERO_WHATSAPP_AQUI] para eu preencher o número depois.
  • No rodapé, exibir: "Clínica Pisar Bem Podologia — R. Profa. Marli Pereira de Carvalho, 58, Nova Iguaçu - RJ" e um link discreto "Acesso Profissional".

2. SISTEMA DE AGENDAMENTO PARA A CLIENTE (FUNCIONAMENTO REAL):
- Ao clicar em "Agendar horário" ou "Marcar minha consulta", abrir o formulário/modal de agendamento ("Marque seu horário em segundos").
- A cliente deve preencher:
  • Nome completo
  • Número de WhatsApp/telefone
  • Tratamento desejado (lista com os 6 tratamentos e seus valores)
  • Data desejada (calendário mostrando os dias disponíveis no mês/semana)
  • Horário desejado (exibindo apenas os horários realmente disponíveis naquele dia escolhido).
- Regras obrigatórias de disponibilidade:
  • Só devem aparecer disponíveis datas e horários que NÃO estejam ocupados por outra cliente e que NÃO estejam bloqueados pela profissional.
  • Se um dia inteiro estiver bloqueado pela profissional (dia de folga), ninguém consegue selecionar ou marcar horário naquela data.
  • Ao confirmar o agendamento, salvar os dados no Supabase e mostrar uma mensagem clara na tela informando que o agendamento foi confirmado com sucesso, tornando aquele horário indisponível para outras pessoas.

3. ÁREA RESTRITA DA PROFISSIONAL (NOME E SENHA):
- Ao clicar no acesso discreto "Acesso Profissional", abrir uma tela de login exclusiva onde a profissional digita o **Nome** no primeiro campo e a **Senha** no campo logo abaixo.
- Apenas quem digitar o Nome e a Senha válidos no Supabase consegue acessar o painel administrativo (não deixe a senha fixa visível no código público; valide sempre via função RPC do Supabase).
- Dentro da área da profissional, exibir um painel/aba bem organizado com todos os agendamentos realizados, mostrando claramente para cada cliente:
  • Nome completo da cliente
  • Número de WhatsApp/telefone (com botão/link direto para a profissional chamar a cliente no WhatsApp e confirmar o atendimento)
  • Tratamento escolhido
  • Data e horário marcados.

4. CANCELAMENTO E BLOQUEIO DE DIAS/HORÁRIOS PELA PROFISSIONAL:
- Cancelar agendamento: A profissional deve ter um botão para CANCELAR qualquer marcação feita por cliente. Quando ela cancelar um agendamento, aquele dia e horário devem voltar a ficar automaticamente disponíveis lá na frente para outra pessoa poder marcar se quiser.
- Bloquear dias e horários: A profissional deve ter uma seção para BLOQUEAR dias inteiros (por exemplo, bloquear o dia 30 para tirar folga) ou bloquear horários específicos de um dia. Enquanto o dia ou horário estiver bloqueado, nenhuma cliente consegue agendar nele pelo site (e ela também deve poder desbloquear caso mude de ideia).

5. CONEXÃO COM O BANCO SUPABASE JÁ CONFIGURADO:
- Supabase URL: https://nsypdrxmizjbmgidrfmu.supabase.co
- Supabase Publishable / Anon Key: Sb_publishable_3iLWCCfWtwXg4CXWidFE2Q_AUSya5Dv
- Tabelas existentes: "agendamentos" (colunas: id, nome_cliente, whatsapp, tratamento, data_agendamento, horario, status) e "bloqueios" (colunas: id, data_bloqueio, horario, motivo — onde horario = null bloqueia o dia inteiro).
- Para validar o login da profissional (Nome e Senha), chame a função RPC "login_profissional(p_nome, p_senha)".
- Para listar agendamentos no painel, chame "listar_agendamentos_admin(p_nome, p_senha)".
- Para cancelar e liberar vaga, chame "cancelar_agendamento_admin(p_nome, p_senha, p_agendamento_id)".
- Para bloquear dia inteiro ou horário, chame "bloquear_horario_admin(p_nome, p_senha, p_data, p_horario, p_motivo)" e para desbloquear chame "desbloquear_horario_admin(p_nome, p_senha, p_bloqueio_id)".

Crie o site oficial da "Clínica Pisar Bem — Podologia" com visual elegante, limpo e acolhedor, usando paleta em tons de verde suave, verde escuro e fundo off-white/branco, tipografia clássica para títulos combinada com fonte moderna de fácil leitura, e cartões arredondados bem organizados. Conecte todo o sistema de agendamento, bloqueio de datas/horários e acesso restrito da profissional ao Supabase.

1. IDENTIDADE, TEXTOS E IMAGENS:
- Cabeçalho/topo: nome "Clínica Pisar Bem — Podologia" (com destaque para "Pisar Bem Podologia") e botão "Agendar horário".
- Seção principal (Hero):
  • Subtítulo: "Podologia clínica & estética do pé"
  • Título: "Cuidado especializado, do jeito que seus pés merecem."
  • Descrição: "Atendimento individual e acolhedor, com técnicas seguras para unhas, calos e cuidados diários do pé. Feito para quem quer resultado — e conforto."
  • Botões: "Marcar minha consulta" (abre o agendamento) e "Ver tratamentos e preços" (leva para a lista de tratamentos).
  • Espaço de imagem: use o marcador [IMAGEM 1] como espaço reservado para eu inserir a imagem principal depois.
- Seção "Sobre a clínica":
  • Título: "Estefania Oliveira Vieira"
  • Texto: "Graduada em Podologia e técnica na área, com atendimento cuidadoso e foco na saúde e no bem-estar dos seus pés, em um espaço reservado e higienizado."
  • Lista de especialidades com ícone de verificação:
    - Podoprofilaxia
    - Tratamento em todo o pé
    - Remoção de unha encravada
    - Corte correto das unhas
    - Revitalização das lâminas ungueais
    - Lixamento e acabamento
  • Espaços de imagens: use [IMAGEM 2] e [IMAGEM 3] como espaços reservados para eu colocar depois as fotos do consultório e dos trabalhos realizados.
- Seção "Tratamentos" ("Cuidados para cada necessidade do seu pé"):
  • Exibir em cartões organizados com nome, descrição e valor de referência:
    1. Podoprofilaxia — Higienização e prevenção completa dos pés. — R$ 80,00 por sessão
    2. Tratamento em todo o pé — Cuidado completo, da sola aos dedos. — R$ 100,00 por sessão
    3. Remoção de unha encravada — Técnica segura, com ou sem órtese. — R$ 120,00 por sessão
    4. Corte correto das unhas — Corte adequado para prevenir encravamentos. — R$ 60,00 por sessão
    5. Revitalização das lâminas — Recuperação da unha enfraquecida ou danificada. — R$ 90,00 por sessão
    6. Lixamento e acabamento — Finalização lisa e cuidadosa para os pés. — R$ 50,00 por sessão
- Seção "Localização & Contato" ("Venha nos visitar"):
  • Cartão com o endereço completo:
    - R. Profa. Marli Pereira de Carvalho, 58
    - Miguel Couto, Nova Iguaçu - RJ
    - CEP 26070-452
    - Edifício com diretório de clínicas — Clínica Pisar Bem Podologia
    - Atendimento e agendamentos pelo WhatsApp
  • Botão "Ver rota no Google Maps" levando diretamente para o endereço "R. Profa. Marli Pereira de Carvalho, 58, Miguel Couto, Nova Iguaçu - RJ, 26070-452".
- Contato discreto e Rodapé:
  • Coloque um ícone/botão bem discreto no cantinho da tela (canto inferior) para quem quiser falar diretamente no WhatsApp da profissional, usando o espaço reservado [NUMERO_WHATSAPP_AQUI] para eu preencher o número depois.
  • No rodapé, exibir: "Clínica Pisar Bem Podologia — R. Profa. Marli Pereira de Carvalho, 58, Nova Iguaçu - RJ" e um link discreto "Acesso Profissional".

2. SISTEMA DE AGENDAMENTO PARA A CLIENTE (FUNCIONAMENTO REAL):
- Ao clicar em "Agendar horário" ou "Marcar minha consulta", abrir o formulário/modal de agendamento ("Marque seu horário em segundos").
- A cliente deve preencher:
  • Nome completo
  • Número de WhatsApp/telefone
  • Tratamento desejado (lista com os 6 tratamentos e seus valores)
  • Data desejada (calendário mostrando os dias disponíveis no mês/semana)
  • Horário desejado (exibindo apenas os horários realmente disponíveis naquele dia escolhido).
- Regras obrigatórias de disponibilidade:
  • Só devem aparecer disponíveis datas e horários que NÃO estejam ocupados por outra cliente e que NÃO estejam bloqueados pela profissional.
  • Se um dia inteiro estiver bloqueado pela profissional (dia de folga), ninguém consegue selecionar ou marcar horário naquela data.
  • Ao confirmar o agendamento, salvar os dados no Supabase e mostrar uma mensagem clara na tela informando que o agendamento foi confirmado com sucesso, tornando aquele horário indisponível para outras pessoas.

3. ÁREA RESTRITA DA PROFISSIONAL (NOME E SENHA):
- Ao clicar no acesso discreto "Acesso Profissional", abrir uma tela de login exclusiva onde a profissional digita o **Nome** no primeiro campo e a **Senha** no campo logo abaixo.
- Apenas quem digitar o Nome e a Senha válidos no Supabase consegue acessar o painel administrativo (não deixe a senha fixa visível no código público; valide sempre via função RPC do Supabase).
- Dentro da área da profissional, exibir um painel/aba bem organizado com todos os agendamentos realizados, mostrando claramente para cada cliente:
  • Nome completo da cliente
  • Número de WhatsApp/telefone (com botão/link direto para a profissional chamar a cliente no WhatsApp e confirmar o atendimento)
  • Tratamento escolhido
  • Data e horário marcados.

4. CANCELAMENTO E BLOQUEIO DE DIAS/HORÁRIOS PELA PROFISSIONAL:
- Cancelar agendamento: A profissional deve ter um botão para CANCELAR qualquer marcação feita por cliente. Quando ela cancelar um agendamento, aquele dia e horário devem voltar a ficar automaticamente disponíveis lá na frente para outra pessoa poder marcar se quiser.
- Bloquear dias e horários: A profissional deve ter uma seção para BLOQUEAR dias inteiros (por exemplo, bloquear o dia 30 para tirar folga) ou bloquear horários específicos de um dia. Enquanto o dia ou horário estiver bloqueado, nenhuma cliente consegue agendar nele pelo site (e ela também deve poder desbloquear caso mude de ideia).

5. CONEXÃO COM O BANCO SUPABASE JÁ CONFIGURADO:
- Supabase URL: https://nsypdrxmizjbmgidrfmu.supabase.co
- Supabase Publishable / Anon Key: Sb_publishable_3iLWCCfWtwXg4CXWidFE2Q_AUSya5Dv
- Tabelas existentes: "agendamentos" (colunas: id, nome_cliente, whatsapp, tratamento, data_agendamento, horario, status) e "bloqueios" (colunas: id, data_bloqueio, horario, motivo — onde horario = null bloqueia o dia inteiro).
- Para validar o login da profissional (Nome e Senha), chame a função RPC "login_profissional(p_nome, p_senha)".
- Para listar agendamentos no painel, chame "listar_agendamentos_admin(p_nome, p_senha)".
- Para cancelar e liberar vaga, chame "cancelar_agendamento_admin(p_nome, p_senha, p_agendamento_id)".
- Para bloquear dia inteiro ou horário, chame "bloquear_horario_admin(p_nome, p_senha, p_data, p_horario, p_motivo)" e para desbloquear chame "desbloquear_horario_admin(p_nome, p_senha, p_bloqueio_id)".

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/55da8860-1f38-4d8f-8614-f35a5ba46f89).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
