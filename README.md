<div align="center">
  <img src="assets/logo.svg" alt="TabMem — Workspace Manager" width="390">
  <br>
  <p><strong>Menos abas perdidas. Mais espaço para o que importa.</strong></p>
  <p>Um espaço organizado para cada ideia, pesquisa e projeto.</p>
  <br>
  <img src="screenshots/tabmem-overview.gif" alt="Prévia animada do painel TabMem" width="800">
  <br><br>
  <img src="https://img.shields.io/badge/Manifest-V3-8f7cf6?style=flat-square" alt="Manifest V3">
  <img src="https://img.shields.io/badge/JavaScript-vanilla-f4cf62?style=flat-square&logo=javascript&logoColor=202020" alt="JavaScript">
  <img src="https://img.shields.io/badge/Dados-locais-73d7b4?style=flat-square" alt="Dados locais">
  <img src="https://img.shields.io/badge/Licença-MIT-83b5ff?style=flat-square" alt="Licença MIT">
</div>

## Um navegador mais leve para a sua cabeça

O TabMem transforma o excesso de abas em espaços de trabalho que você pode organizar, guardar e retomar. As sessões ficam no próprio navegador: sem conta, sem sincronização externa e sem enviar seu histórico para um servidor.

## Prévia do produto

![Painel do TabMem mostrando abas categorizadas, sessões recentes e resumo da janela](screenshots/dashboard.png)

## O que você pode fazer

| Recurso | Como funciona |
| --- | --- |
| **Organizar por assunto** | Identifica temas comuns — como desenvolvimento, estudos, trabalho e design — e agrupa as abas da janela. |
| **Salvar sessões** | Guarda títulos, endereços e grupos de assunto em uma biblioteca local. |
| **Retomar o trabalho** | Reabre todas as páginas de uma sessão com um clique. |
| **Encontrar duplicadas** | Sinaliza endereços repetidos na janela atual. |
| **Rever abas esquecidas** | Destaca páginas sem acesso há mais de sete dias. |
| **Pesquisar** | Filtra abas abertas e procura dentro dos títulos e endereços das sessões guardadas. |
| **Levar suas sessões** | Exporta a biblioteca em JSON e permite importar um arquivo de sessões. |

## Privacidade por padrão

As sessões são armazenadas em **IndexedDB** no perfil local do navegador. O TabMem não usa conta, analytics, anúncios ou serviços de backend. A extensão solicita acesso às abas e aos grupos do navegador para organizar e restaurar as páginas.

## Tecnologias

- JavaScript sem dependências de runtime
- Chrome Extensions API — Manifest V3
- IndexedDB para persistência local
- HTML e CSS responsivos

## Estrutura

```text
tabmem/
 ├── assets/          Identidade visual e ícones
 ├── screenshots/     Prévia estática e GIF demonstrativo
 ├── src/
 │   ├── app.js        Interface, sessões e IndexedDB
 │   ├── background.js  Agrupamento e abertura do painel
 │   └── styles.css    Tema responsivo
 ├── dashboard.html
 ├── manifest.json
 └── README.md
```

## Princípios do projeto

- **Local primeiro:** suas sessões permanecem no navegador.
- **Retomada rápida:** salve um contexto agora e volte a ele depois.
- **Organização compreensível:** grupos com nomes legíveis, sem regras escondidas.
- **Interface tranquila:** indicadores úteis, sem transformar a navegação em outra tarefa.

## Licença

Este projeto é distribuído sob a licença [MIT](LICENSE).
