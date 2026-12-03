import { useState } from "react";
import "../ui/buttons.css";
import {
  Accordion,
  Callout,
  CodePreview,
  ComparisonTable,
  FeatureCard,
  SegmentedTabs,
  StatCard,
  type AccordionItemData,
  type ComparisonRow,
  type TabOption,
} from "../ui/kit";
import "./sequelei.css";

const REPO_URL = "https://github.com/AliceCamposDev/sequelei-query-pilot";

type RiskScenarioId = "read" | "write" | "destructive";
type AiModeId = "local" | "gemini" | "gateway";

interface RiskScenario {
  badge: string;
  badgeTone: "success" | "warning" | "info" | "highlight";
  codeTitle: string;
  code: string;
  calloutTone: "success" | "warning" | "danger";
  calloutBadge: string;
  calloutTitle: string;
  calloutBody: string;
}

interface AiModeConfig {
  codeTitle: string;
  badge: string;
  code: string;
  calloutTone: "info" | "success";
  calloutBadge: string;
  calloutTitle: string;
  calloutBody: string;
}

const RISK_TABS: TabOption<RiskScenarioId>[] = [
  { id: "read", label: "Leitura (SELECT)" },
  { id: "write", label: "Escrita / DDL" },
  { id: "destructive", label: "Produção / Destrutiva" },
];

const RISK_SCENARIOS: Record<RiskScenarioId, RiskScenario> = {
  read: {
    badge: "Leitura",
    badgeTone: "success",
    codeTitle: "pipeline · consulta_leitura.sql",
    code: `-- Classificado pelo @sequelei/core como: READ
select
    p.IdPedido,
    c.Nome,
    p.ValorTotal
from dbo.Pedidos p
join dbo.Clientes c
    on c.Id = p.IdCliente
where p.DataCriacao >= '2026-01-01';`,
    calloutTone: "success",
    calloutBadge: "Risco baixo",
    calloutTitle: "Execução direta com controles de proteção ativos",
    calloutBody:
      "Consultas somente leitura executam imediatamente respeitando o limite configurável de linhas, timeout de sessão e botão de cancelamento cooperativo a qualquer momento.",
  },
  write: {
    badge: "Confirmação",
    badgeTone: "warning",
    codeTitle: "classifier · escrita_filtrada.sql",
    code: `-- Classificado pelo @sequelei/core como: WRITE (com filtro WHERE)
update dbo.Pedidos
set Status = 'Processado'
where IdPedido = 48291;`,
    calloutTone: "warning",
    calloutBadge: "Risco médio",
    calloutTitle: "Revisão explícita antes de enviar ao SQL Server",
    calloutBody:
      "Operações de escrita com filtro (INSERT, UPDATE/DELETE com WHERE, MERGE) e comandos DDL interrompem a execução e exibem o SQL exato para confirmação antes do envio.",
  },
  destructive: {
    badge: "Bloqueio duplo",
    badgeTone: "warning",
    codeTitle: "guard · operacao_critica.sql",
    code: `-- Ambiente ativo: PRODUCTION | Classificação: DESTRUCTIVE
delete from dbo.Pedidos;

-- Validação obrigatória em duas camadas:
-- 1. Interface: exige digitar "CONFIRMAR EM PRODUÇÃO"
-- 2. Backend Rust: revalida a confirmação antes do driver tiberius`,
    calloutTone: "danger",
    calloutBadge: "Risco crítico",
    calloutTitle: "Barreira dupla validada na interface e no backend Rust",
    calloutBody:
      "Comandos DELETE ou UPDATE sem WHERE, DROP, TRUNCATE e escritas em conexões marcadas como produção exigem digitação explícita da frase de confirmação — verificada tanto na UI quanto no backend Rust.",
  },
};

const AI_TABS: TabOption<AiModeId>[] = [
  { id: "local", label: "IA 100% Local" },
  { id: "gemini", label: "Cloud (Gemini)" },
  { id: "gateway", label: "Gateway Corporativo" },
];

const AI_MODES: Record<AiModeId, AiModeConfig> = {
  local: {
    codeTitle: "apps/agent-proxy/.env · Ollama / LM Studio / vLLM",
    badge: "Privacidade total",
    code: `LLM_PROVIDER=local
LLM_BASE_URL=http://localhost:11434/v1
LLM_MODEL=qwen2.5-coder:14b`,
    calloutTone: "success",
    calloutBadge: "Ambiente isolado",
    calloutTitle: "Seu schema e suas queries permanecem na rede interna",
    calloutBody:
      "Conecte o proxy a servidores Ollama, LM Studio ou vLLM executando modelos como Qwen ou Llama localmente. Ideal para políticas corporativas restritivas e conformidade com LGPD.",
  },
  gemini: {
    codeTitle: "apps/agent-proxy/.env · Google Gemini",
    badge: "Proxy dedicado",
    code: `LLM_PROVIDER=gemini
GEMINI_API_KEY=<variavel-de-ambiente-no-servidor>
GEMINI_MODEL=gemini-3.8-flash
GEMINI_PRO_MODEL=gemini-3.8-pro`,
    calloutTone: "info",
    calloutBadge: "Roteamento por tarefa",
    calloutTitle: "Separação entre geração rápida e otimização complexa",
    calloutBody:
      "Usa modelo de baixa latência para geração diária de T-SQL e modelo de raciocínio avançado para análise de planos de execução. Nenhuma chave de API reside no app desktop.",
  },
  gateway: {
    codeTitle: "apps/agent-proxy/.env · OpenAI-Compatible",
    badge: "Sem vendor lock-in",
    code: `LLM_PROVIDER=openai-compatible
LLM_BASE_URL=https://llm-gateway.empresa.internal/v1
LLM_API_KEY=<variavel-de-ambiente-no-servidor>
LLM_MODEL=gpt-4.1-mini`,
    calloutTone: "info",
    calloutBadge: "LlmProvider",
    calloutTitle: "Troque de provedor sem alterar o cliente desktop",
    calloutBody:
      "A interface Tauri comunica-se apenas com o protocolo padronizado do agent-proxy. Streaming SSE e cancelamento cooperativo via AbortSignal operam de forma uniforme entre provedores.",
  },
};

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Arquitetura desktop",
    values: [
      "Tauri 2 + Rust nativo",
      "Windows-only / legado",
      "Electron (alto consumo de RAM)",
    ],
  },
  {
    feature: "Proteção em produção",
    values: [
      "Validação dupla (UI + backend Rust)",
      "Sem barreira nativa",
      "Apenas alerta visual opcional",
    ],
  },
  {
    feature: "Assistente de IA local",
    values: [
      "Ollama, LM Studio, vLLM ou Cloud",
      "Não integrado",
      "Dependente de nuvem",
    ],
  },
  {
    feature: "Validação de SQL gerado",
    values: [
      "Checagem estática contra o schema real",
      "Não aplicável",
      "Sem validação de schema",
    ],
  },
  {
    feature: "Gestão de credenciais",
    values: [
      "Keyring nativo do SO + SSPI + TLS",
      "Armazenamento local padrão",
      "Varia por extensão",
    ],
  },
  {
    feature: "Versionamento de queries",
    values: [
      "Histórico de 10 versões + diff linha a linha",
      "Arquivos .sql manuais",
      "Básico ou via plugin",
    ],
  },
  {
    feature: "Exportação CSV segura",
    values: [
      "UTF-8 BOM + proteção Formula Injection",
      "CSV padrão",
      "CSV padrão",
    ],
  },
];

const FAQ_ITEMS: AccordionItemData[] = [
  {
    id: "risk-guard",
    question: "Como funciona a proteção contra comandos acidentais em produção?",
    answer:
      "Cada conexão é associada a um ambiente (dev, staging ou production). Antes da execução, o classificador do @sequelei/core analisa o comando SQL: leituras rodam diretamente; escritas filtradas e DDL exigem revisão; operações destrutivas (como DELETE/UPDATE sem WHERE, DROP ou TRUNCATE) e escritas em produção exigem digitar a frase de confirmação, validada tanto na interface quanto no backend Rust.",
  },
  {
    id: "privacy",
    question: "As credenciais do banco e chaves de IA ficam seguras?",
    answer:
      "Sim. Senhas de SQL Auth são armazenadas no cofre nativo do sistema operacional (keyring), conexões remotas utilizam TLS por padrão e o Windows conta com suporte a autenticação integrada (SSPI). Chaves de API de LLMs nunca entram no cliente desktop — ficam isoladas no serviço agent-proxy.",
  },
  {
    id: "local-ai",
    question: "É possível operar o assistente de IA 100% offline/local?",
    answer:
      "Sim. Basta definir LLM_PROVIDER=local apontando para uma instância local ou corporativa de Ollama, LM Studio ou vLLM. Além disso, os Context Chips exibem de forma transparente exatamente qual banco e tabelas estão incluídos em cada solicitação.",
  },
  {
    id: "compatibility",
    question: "Quais versões do SQL Server e sistemas operacionais são suportados?",
    answer:
      "O foco inicial é SQL Server 2016+ utilizando o driver nativo Rust (tiberius + deadpool), com empacotamento desktop Tauri 2 para Windows, macOS e Linux.",
  },
];

const QUICKSTART_CODE = `git clone https://github.com/AliceCamposDev/sequelei-query-pilot.git
cd sequelei-query-pilot
corepack pnpm install
corepack pnpm dev:desktop`;

export default function SequeleiPage() {
  const [riskScenario, setRiskScenario] = useState<RiskScenarioId>("read");
  const [aiMode, setAiMode] = useState<AiModeId>("local");

  const activeRisk = RISK_SCENARIOS[riskScenario];
  const activeAi = AI_MODES[aiMode];

  return (
    <div className="sequelei-page">
      {/* Hero */}
      <section className="sequelei-hero section-card">
        <div className="sequelei-hero__top">
          <img
            src="/assets/project_thumb/sequelei.png"
            alt="Logo Sequelei QueryPilot"
            className="sequelei-hero__logo"
          />

          <div className="sequelei-hero__intro">
            <div className="sequelei-hero__badges">
              <span className="ui-badge ui-badge--highlight">
                Tauri 2 · Rust
              </span>
              <span className="ui-badge ui-badge--highlight">
                SQL Server 2016+
              </span>
              <span className="ui-badge ui-badge--highlight">Open Source</span>
            </div>

            <h1>
              Cliente desktop para SQL Server com controle de risco em produção
              e IA privada.
            </h1>

            <p className="sequelei-hero__lead">
              O <strong>Sequelei QueryPilot</strong> foi projetado para
              analistas e engenheiros de dados que precisam de produtividade sem
              abrir mão de governança: editor Monaco T-SQL, classificação de
              risco validada no backend Rust e assistente de IA compatível com
              modelos locais ou em nuvem.
            </p>

            <div className="sequelei-hero__actions">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ui-button ui-button--primary"
              >
                Ver no GitHub ↗
              </a>
              <a href="#risco" className="ui-button ui-button--secondary">
                Conhecer gestão de risco
              </a>
            </div>
          </div>
        </div>

        <div className="sequelei-stats">
          <StatCard
            value="100% Local"
            label="Opção de IA privada"
            detail="Compatível com Ollama, LM Studio e vLLM na sua rede."
            tone="primary"
          />
          <StatCard
            value="UI + Rust"
            label="Validação em duas camadas"
            detail="Escritas críticas e produção checadas também no backend."
            tone="primary"
          />
          <StatCard
            value="Keyring + TLS"
            label="Segurança nativa"
            detail="Credenciais no cofre do SO, suporte a SSPI e TLS padrão."
            tone="primary"
          />
          <StatCard
            value="Multi-SO"
            label="Desktop nativo leve"
            detail="Tauri 2 + driver tiberius para Windows, macOS e Linux."
            tone="primary"
          />
        </div>
      </section>

      {/* Risk Management */}
      <section
        id="risco"
        className="section-card"
        aria-labelledby="sequelei-risk-title"
      >
        <div className="section-heading">
          <h2 id="sequelei-risk-title">Gerenciamento de Risco em Produção</h2>
          <span className="section-heading__tag">@sequelei/core + Rust</span>
        </div>

        <p className="sequelei-section-desc">
          A segurança operacional não deveria depender apenas de revisão manual.
          Toda consulta passa por um classificador determinístico antes de
          chegar ao SQL Server. Selecione um cenário para ver como o sistema
          reage:
        </p>

        <div className="sequelei-interactive">
          <SegmentedTabs
            options={RISK_TABS}
            value={riskScenario}
            onChange={setRiskScenario}
            ariaLabel="Cenários de classificação de risco SQL"
          />

          <CodePreview
            title={activeRisk.codeTitle}
            language="T-SQL"
            code={activeRisk.code}
            badge={activeRisk.badge}
            badgeTone={activeRisk.badgeTone}
          />

          <Callout
            tone={activeRisk.calloutTone}
            badge={activeRisk.calloutBadge}
            title={activeRisk.calloutTitle}
          >
            {activeRisk.calloutBody}
          </Callout>
        </div>

        <div className="sequelei-feature-grid sequelei-feature-grid--3">
          <FeatureCard
            eyebrow="Ambientes"
            title="Isolamento entre dev, staging e produção"
            description="Identificação visual permanente do ambiente ativo na barra superior para reduzir erros de contexto."
            highlights={[
              "Sinalização de produção sempre visível",
              "Criação de bancos e DDL sob confirmação explícita",
              "Cancelamento imediato e teto configurável de linhas",
            ]}
            accent="secondary"
          />
          <FeatureCard
            eyebrow="Credenciais"
            title="Cofre nativo do SO e criptografia"
            description="Autenticação desenhada para ambientes corporativos sem senhas em texto plano."
            highlights={[
              "SQL Auth armazenado no keyring do sistema",
              "Suporte a Windows Integrated (SSPI)",
              "TLS habilitado por padrão em conexões remotas",
            ]}
            accent="secondary"
          />
          <FeatureCard
            eyebrow="Governança"
            title="Exportação protegida e auditoria"
            description="Controles de saída pensados para equipes de dados que manipulam relatórios sensíveis."
            highlights={[
              "CSV com BOM UTF-8 e proteção anti Formula Injection",
              "Exportação JSON preservando tipos nativos",
              "Logs de auditoria com rotação e retenção configuráveis",
            ]}
            accent="secondary"
          />
        </div>
      </section>

      {/* Local & Cloud AI */}
      <section
        id="ia-local"
        className="section-card"
        aria-labelledby="sequelei-ai-title"
      >
        <div className="section-heading">
          <h2 id="sequelei-ai-title">IA Local ou Cloud, sem Vendor Lock-in</h2>
          <span className="section-heading__tag">LlmProvider · ADR-0004</span>
        </div>

        <p className="sequelei-section-desc">
          Transforme perguntas em linguagem natural em consultas T-SQL
          revisáveis com flexibilidade total de infraestrutura — rode{" "}
          <strong>modelos locais na sua rede</strong> ou conecte provedores em
          nuvem por meio de um proxy dedicado.
        </p>

        <div className="sequelei-interactive">
          <SegmentedTabs
            options={AI_TABS}
            value={aiMode}
            onChange={setAiMode}
            ariaLabel="Modos de provedor de IA"
          />

          <CodePreview
            title={activeAi.codeTitle}
            language="ENV"
            code={activeAi.code}
            badge={activeAi.badge}
            badgeTone="highlight"
          />

          <Callout
            tone={activeAi.calloutTone}
            badge={activeAi.calloutBadge}
            title={activeAi.calloutTitle}
          >
            {activeAi.calloutBody}
          </Callout>
        </div>

        <div className="sequelei-feature-grid sequelei-feature-grid--2">
          <FeatureCard
            eyebrow="Confiabilidade"
            title="Validação estática contra o schema real"
            description="Cada consulta sugerida pela IA passa por validateGeneratedSql(sql, schema) antes da exibição ou execução, reduzindo alucinações de tabelas e colunas."
            accent="secondary"
          />
          <FeatureCard
            eyebrow="Transparência"
            title="Context Chips em tempo real"
            description="O cabeçalho do chat informa exatamente qual banco, tabelas selecionadas e trechos de SQL compõem o contexto enviado ao modelo."
            accent="secondary"
          />
          <FeatureCard
            eyebrow="Controle"
            title="Revisão antes da execução"
            description="Blocos SQL gerados permitem copiar, aplicar na aba ativa ou executar — sempre respeitando a classificação de risco e confirmações do ambiente."
            accent="secondary"
          />
          <FeatureCard
            eyebrow="Produtividade"
            title="Diagnóstico e refatoração assistida"
            description="Ações diretas para explicar consultas complexas, reescrever como CTE e apontar anti-patterns como SELECT *, funções no WHERE e escritas sem filtro."
            accent="secondary"
          />
        </div>
      </section>

      {/* Core Product Features */}
      <section
        className="section-card"
        aria-labelledby="sequelei-features-title"
      >
        <div className="section-heading">
          <h2 id="sequelei-features-title">Recursos para o Dia a Dia em T-SQL</h2>
          <span className="section-heading__tag">Arquitetura</span>
        </div>

        <div className="sequelei-feature-grid sequelei-feature-grid--3">
          <FeatureCard
            eyebrow="Editor"
            title="Monaco Editor multi-abas"
            description="Syntax highlight T-SQL, formatação consistente, opções configuráveis de execução e atalhos completos de teclado."
            accent="secondary"
          />
          <FeatureCard
            eyebrow="Otimização"
            title="Plano de execução SHOWPLAN_XML"
            description="Consulta planos estimados sem executar a query, destaca operadores acima de 30% de custo e sinaliza oportunidades de índice em Table Scans."
            accent="secondary"
          />
          <FeatureCard
            eyebrow="Versionamento"
            title="Biblioteca com histórico e diff"
            description="Organize queries em pastas, pesquise por trecho SQL, acompanhe as últimas 10 versões com diff linha a linha e restaure versões anteriores."
            accent="secondary"
          />
          <FeatureCard
            eyebrow="Resultados"
            title="Grid preparado para alto volume"
            description="Renderização virtualizada para grandes retornos, alinhamento numérico, destaque para valores NULL e exportação segura em CSV ou JSON."
            accent="secondary"
          />
          <FeatureCard
            eyebrow="Navegação"
            title="Explorador de objetos integrado"
            description="Inspecione bancos, tabelas, views, procedures e colunas com busca instantânea em uma interface de cinco áreas redimensionáveis."
            accent="secondary"
          />
          <FeatureCard
            eyebrow="Performance"
            title="Base nativa em Tauri 2 e Rust"
            description="Driver SQL Server nativo (tiberius) com pool de conexões (deadpool), persistência local em SQLite e backup automático do histórico de chat."
            accent="secondary"
          />
        </div>
      </section>

      {/* Advantages Comparison */}
      <section
        className="section-card"
        aria-labelledby="sequelei-compare-title"
      >
        <div className="section-heading">
          <h2 id="sequelei-compare-title">Comparativo Técnico</h2>
          <span className="section-heading__tag">
            Sequelei vs. alternativas
          </span>
        </div>

        <ComparisonTable
          columns={[
            "Sequelei QueryPilot",
            "Clientes legados (SSMS)",
            "Clientes em Electron",
          ]}
          rows={COMPARISON_ROWS}
          highlightColumnIndex={0}
        />
      </section>

      {/* FAQ */}
      <section className="section-card" aria-labelledby="sequelei-faq-title">
        <div className="section-heading">
          <h2 id="sequelei-faq-title">Perguntas Frequentes</h2>
          <span className="section-heading__tag">FAQ</span>
        </div>

        <Accordion items={FAQ_ITEMS} defaultOpenId="risk-guard" />
      </section>

      {/* Final CTA */}
      <section className="sequelei-cta section-card">
        <div className="sequelei-cta__head">
          <div>
            <span className="sequelei-cta__eyebrow">Open Source · Tauri 2</span>
            <h2>Experimente o Sequelei QueryPilot no seu ambiente</h2>
            <p>
              Clone o repositório, conecte ao seu SQL Server e configure o
              provedor de IA ideal para a política de dados da sua equipe.
            </p>
          </div>

          <div className="sequelei-cta__actions">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-button ui-button--primary ui-button--large"
            >
              Abrir repositório no GitHub ↗
            </a>
          </div>
        </div>

        <CodePreview
          title="Execução local"
          language="PowerShell"
          code={QUICKSTART_CODE}
          badge="pnpm 9 + Rust"
          badgeTone="highlight"
        />
      </section>
    </div>
  );
}
