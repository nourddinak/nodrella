<!-- Generated from site/i18n/pt-BR.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pl.md">Polski</a> · <b>Português</b> · <a href="README.ru.md">Русский</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a></p>

# Nodrella

**Saiba que caiu antes dos seus clientes**

O Nodrella monitora os apps de todos os seus servidores em um painel que você mesmo hospeda. Ele encontra os apps, avisa quando um deles falha e permite reiniciá-lo pelo celular.

[Testar a demo ao vivo](https://nodrella.bridgeapi.top/demo/) · [Site](https://nodrella.bridgeapi.top/pt-BR/) · [Versões](https://github.com/nourddinak/nodrella/releases) · [Documentação](../install.md)

[![Visão geral do Nodrella: cinco servidores, seus apps, incidentes abertos e uso de recursos](../../site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

## Um servidor para instalar, um comando por VPS

**1. Instale o servidor central.** Aponte um domínio para um VPS pequeno e execute isto. Ele configura o painel, o HTTPS e backups diários.

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **Troque ops.example.com pelo seu próprio domínio antes de executar.**

**2. Adicione seus servidores.** O painel fornece um comando com um token de uso único. Execute-o em cada VPS e ele se conecta sozinho.

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. Escolha seus apps.** Apps que rodam com PM2, systemd, Docker ou Caddy são encontrados para você. Escolha quais monitorar.

Grátis para uso pessoal. Funciona no Ubuntu e no Debian.

## Tudo o que seus servidores fazem, em um só lugar

### Monitoramento

- CPU, RAM, disco e rede de cada servidor e app
- Logs ao vivo, com 7 dias de busca em texto completo
- Sites verificados a cada minuto, a partir de vários dos seus servidores
- Certificados SSL, renovação de domínios e tarefas cron que não rodaram

### Alertas

- Push, Telegram, Discord, WhatsApp, ntfy e webhooks
- Escala de plantão que passa adiante quando ninguém responde
- Incidentes que abrem e fecham sozinhos
- Um aviso dias antes de um disco encher

### Controle

- Inicie, pare, reinicie e recarregue apps com um clique
- Sites e apps Docker publicados a partir do GitHub a cada push
- Backups diários de bancos de dados e pastas no armazenamento que você escolher
- Consultas somente leitura em PostgreSQL, MySQL e SQLite

### Segurança

- Verificação duas vezes por dia de portas abertas, atualizações pendentes e arquivos .env expostos
- Logins SSH com o país de origem e alerta para os novos
- Pacotes dos seus apps verificados todo dia contra falhas conhecidas
- Tentativas repetidas de SSH bloqueadas em todos os servidores

### Compartilhamento

- Páginas de status públicas no seu domínio, com histórico de disponibilidade
- Contas de equipe, limitadas aos servidores que você escolher
- Tokens de API somente leitura e métricas do Prometheus para o Grafana
- Relatórios mensais de disponibilidade

## Seu monitoramento não deve ser uma porta de entrada

- Nenhuma porta aberta nos seus servidores: os agentes só fazem conexões de saída.
- Sem terminal no navegador: só é possível executar as ações que você definiu.
- Login em duas etapas, senhas com argon2id e registro de auditoria.
- Segredos criptografados com AES-256 e cada atualização verificada com SHA-256.
- Seus dados ficam em um banco SQLite no seu próprio servidor.

## Perguntas

**O Nodrella é gratuito?**

Sim, para uso pessoal e não comercial, em quantos servidores quiser. Empresas não podem usá-lo em seus negócios.

**É código aberto?**

O código-fonte está disponível. Você pode ler, alterar e compartilhar para fins não comerciais, mas a licença não permite o uso comercial.

**Do que eu preciso?**

Um VPS pequeno com Ubuntu 22.04 ou Debian 12, ou mais recente, e um domínio. Os servidores monitorados precisam dos mesmos sistemas, em Intel, AMD ou ARM.

**Quais apps ele monitora?**

Tudo o que roda com PM2, systemd ou Docker, sites estáticos servidos pelo Caddy e qualquer endereço web. A linguagem de programação não importa.

**E se o servidor do Nodrella cair?**

Seus apps continuam rodando e os agentes guardam os logs recentes até ele voltar. Enquanto isso você não recebe alertas, então use um VPS diferente do dos seus apps.

**Como atualizar ou remover?**

A atualização leva um clique no painel. A remoção leva um comando, e seus apps não são alterados.

## Ajude a melhorar

O Nodrella cresce com quem o usa. Não é preciso programar para ajudar.

- [Relatar um problema ou sugerir uma ideia](https://github.com/nourddinak/nodrella/issues/new)
- [Corrigir ou adicionar uma tradução](https://github.com/nourddinak/nodrella/tree/main/site/i18n)
- [Enviar uma alteração de código](https://github.com/nourddinak/nodrella/blob/main/CONTRIBUTING.md)

## Documentação

A documentação completa está em inglês.

- [Instalar](../install.md)
- [Instalar com Docker](../docker.md)
- [Documentação](../operations.md)
- [Comandos](../../COMMANDS.md)
- [Licença](../../LICENSE)
