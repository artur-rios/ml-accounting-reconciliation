---
title: Visão geral
description: O problema, a pergunta de pesquisa, a hipótese e os três experimentos do TCC.
---

**Representação de dados determina o desempenho de algoritmos na conciliação contábil automatizada** é o
Trabalho de Conclusão de Curso do MBA em Engenharia de Software da USP/ESALQ, de Artur Rios da Silva Oliveira,
com orientação de Emerson Aparecido Mouco Júnior.

## O problema

A **conciliação contábil** confere se o que está registrado na contabilidade bate com documentos e registros
externos. Em muitas empresas ela ainda é manual ou semiautomática: lenta, sujeita a erro humano e difícil de
escalar. A motivação veio da prática: em duas grandes instituições financeiras, a conciliação era uma regra
escrita à mão (um limiar de similaridade de texto para mensagens Swift; um layout fixo de arquivos da B3 e da
CETIP) que falhava sempre que a realidade fugia da regra.

## A pergunta e a hipótese

> **Pergunta de pesquisa.** Qual algoritmo — Random Forest, SVM ou Regressão Logística — melhor automatiza a
> conciliação entre pagamentos e notas fiscais de serviço eletrônicas, e quanto do desempenho observado vem do
> algoritmo e quanto da representação dada aos dados?

> **Hipótese.** O aprendizado de máquina, junto com um processo de ETL, não apenas automatizaria a conciliação,
> como melhoraria sua qualidade, encontrando inconsistências que escapam a uma abordagem baseada em regras.

## Como o trabalho foi construído

Não existe base contábil pública com rótulos auditados, então os dados foram **simulados**, em duas fontes
heterogêneas, como na prática:

1. Uma **planilha Excel** com 7.500 pagamentos a fornecedores.
2. As **NFS-e** correspondentes, em XML no padrão ABRASF, com CNPJs com dígito verificador calculado, códigos
   de município do IBGE e ISS calculado.

Os dados passaram por um pipeline de **ETL** (carga, limpeza e padronização de CNPJs, datas e valores,
rotulagem), viraram **atributos** e treinaram os três algoritmos com busca de hiperparâmetros e validação
cruzada de 5 dobras, em Python com scikit-learn. Toda a parametrização fica num arquivo de configuração e as
sementes são fixas: o trabalho é reproduzível.

## Três experimentos, cada um motivado pelo anterior

| # | Experimento | O que estabelece |
| --- | --- | --- |
| 1 | **Principal** | A Random Forest chega a 1,0000 em todas as métricas, com desvio zero. Não é sucesso: é **vazamento de rótulo**. O rótulo era uma regra de limiar sobre a diferença de dias e de valor, e essas duas grandezas eram atributos do modelo. |
| 2 | **Ablação** | Mantendo tudo constante e mudando só a representação, mede o vazamento (F1 1,0000 → 0,7630 → 0,4976) e mostra que a vantagem de 11 p.p. da Random Forest era artefato do valor-sentinela 9999. |
| 3 | **Comparação** | Corrige o desenho: rótulo vindo da verdade do gerador, retenções tributárias reais nos pares legítimos, guarda anti-vazamento e seleção pelo recall da classe de exceção sob precisão ≥ 0,90, em 10 execuções com teste de Friedman e Wilcoxon. **É este que responde à pergunta.** |

Os números de cada um estão em [Resultados](/pt-br/project/results/).

## O que se leva para a prática

- Se a regra de conciliação é conhecida e determinística, **implemente a regra**. ML vale onde a regra é
  desconhecida, instável ou difícil de escrever: texto livre, pareamento muitos-para-muitos, priorização de
  exceções por risco.
- Acurácia muito alta em conciliação deve disparar uma **auditoria do rótulo**, não uma comemoração.
- Nenhuma variável usada para gerar o rótulo pode entrar como atributo.
- Use um **indicador explícito** de "não encontrado", não valores-sentinela.
- Escolha o modelo pelo **recall de exceções sob precisão mínima**, e olhe a matriz de confusão completa.

## Limitações principais

- Os dados são **simulados**: os mecanismos transferem para a prática, os números não.
- O pareamento é **um-para-um**; na prática, um pagamento pode quitar várias notas e vice-versa.
- O experimento 3 **não incluiu uma linha de base por regras**, então a superioridade do ML sobre regras não
  foi testada.

A lista completa, com a gravidade de cada uma, está na [monografia](/pt-br/monograph/#limitações-do-estudo) e
na [consulta rápida](/pt-br/study/quick-reference/#7-limitações-altas-com-resposta-de-uma-linha).
