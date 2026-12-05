# Prontuário Eletrônico Pessoal

**TrackingHealth · prontuarioeletronico**

Aplicativo web para organizar o histórico de saúde de uma pessoa a partir dos seus laudos e exames em PDF. Funciona **100% offline**, direto no navegador do celular ou do computador. **Nenhum dado sai do aparelho.**

🔗 **Acesse:** https://rachelingrid.github.io/Prontuarioeletronico/

---

## Funcionalidades

| Módulo | O que faz |
|---|---|
| **Documentos** | Upload de vários PDFs de uma vez. O texto é lido automaticamente, inclusive de laudos escaneados (OCR em português). Data e tipo são detectados e podem ser corrigidos. |
| **PDF único** | Junta todos os documentos em ordem cronológica num só PDF, com capa, índice e eventos registrados. |
| **Linha do tempo** | Laudos e eventos organizados por ano, com exames alterados em destaque. |
| **Resumo** | Período coberto, documentos por tipo, condições e achados citados (primeira e última menção), CIDs, exames alterados no último resultado e últimos acontecimentos. |
| **Exames** | Evolutivo de cerca de 38 exames laboratoriais com gráfico, faixa de referência e variação entre resultados. Valores podem ser conferidos, apagados ou incluídos manualmente. |
| **Busca** | Pesquisa em todo o texto dos documentos e eventos, incluindo o nome dos exames. |
| **Eventos** | Registro manual com data, hora, tipo, título, descrição e desfecho. |
| **Backup** | Exporta tudo (inclusive os PDFs) em `.json` e os exames em `.csv`. Permite restaurar em outro aparelho. |

## Como usar

1. Abra o endereço acima no navegador.
2. Na aba **Documentos**, toque em escolher arquivos e selecione os PDFs.
3. Confira a data e o tipo de cada documento. Corrija o que for necessário.
4. Navegue pelas abas **Linha do tempo**, **Resumo**, **Exames** e **Busca**.
5. Registre eventos clínicos na aba **Eventos**.
6. Faça **backup** periodicamente.

Para usar como aplicativo: no menu do navegador, escolha **"Adicionar à tela inicial"**. Após o primeiro acesso com internet, o app funciona sem conexão.

## Privacidade

- Todos os documentos e dados ficam armazenados **apenas no navegador do aparelho** (IndexedDB).
- Não há servidor, cadastro, rastreamento nem envio de dados a terceiros.
- Limpar os dados do navegador apaga as informações. **Mantenha um backup.**

## Limitações

- O resumo é gerado por **regras automáticas** (palavras-chave, CID e faixas de referência gerais para adultos), sem interpretação clínica.
- Faixas de referência podem diferir das do laboratório de origem.
- Leitura de PDFs escaneados (OCR) é mais lenta e pode conter erros. Confira os valores na aba **Exames**.
- Formatos de laudo muito diferentes do padrão podem não ter data ou valores detectados.

## Estrutura

```
index.html          Aplicativo
sw.js               Funcionamento offline
manifest.json       Instalação na tela inicial
lib/                Bibliotecas embutidas (pdf.js, pdf-lib, Tesseract.js + idioma português)
LICENSE             Licença
```

## Bibliotecas de terceiros

Incluídas na pasta `lib/`, cada uma sob sua própria licença:

- [PDF.js](https://github.com/mozilla/pdf.js) — Apache 2.0
- [pdf-lib](https://github.com/Hopding/pdf-lib) — MIT
- [Tesseract.js](https://github.com/naptha/tesseract.js) — Apache 2.0
- Dados de idioma português do Tesseract — Apache 2.0

## Aviso

Esta é uma ferramenta de **organização pessoal de documentos**. Ela **não é** dispositivo médico, **não faz** diagnóstico e **não substitui** avaliação de profissional de saúde.

## Autoria e licença

© 2026 Rachel Ingrid Pereira da Rocha Jannuzzi — TrackingHealth. **Todos os direitos reservados.**
Uso pessoal gratuito permitido. Veja os termos completos em [LICENSE](LICENSE).
