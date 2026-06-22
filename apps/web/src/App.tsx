import { useEffect, useState } from "react";
import {
  buildPrompt,
  countBlocks,
  createMinimalMode,
  createSafeExternalMode,
  exportBlockMarkdown,
  exportChapterMarkdown,
  exportPromptMarkdown,
  findChapter,
  getEditorialBlocks,
  getOperationalBlocks,
  groupChaptersByActType,
  groupChaptersByModule,
  searchChapters,
  sortChapters,
  type BuiltPrompt,
  type Chapter,
  type PromptBlock,
  type PromptLibrary
} from "@jurisprompt/core/browser";
import { loadSet, loadTheme, saveSet, saveTheme, type ThemeMode } from "./storage.js";

type Route = "/" | "/library" | "/builder" | "/audit" | "/admin" | "/settings/about" | `/chapter/${string}`;
type ViewMode = "modules" | "chapters" | "acts";
type ChapterTab = "operational" | "editorial";

interface AppProps {
  initialLibrary?: PromptLibrary;
  initialRoute?: Route;
}

const auditWarning =
  "Nao cole dados reais de processos se nao houver autorizacao e cautela institucional. O conteudo desta tela nao sera salvo pelo sistema. Copie o prompt final e utilize em ambiente externo sob sua responsabilidade.";

export function App({ initialLibrary, initialRoute = "/" }: AppProps) {
  const [library, setLibrary] = useState<PromptLibrary | undefined>(initialLibrary);
  const [route, setRoute] = useState<Route>(initialRoute);
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("modules");
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [favorites, setFavorites] = useState<Set<string>>(() => loadSet("favorites"));
  const [checked, setChecked] = useState<Set<string>>(() => loadSet("checklists"));
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    if (initialLibrary) return;
    fetch("/api/library")
      .then((response) => response.json())
      .then((data: PromptLibrary) => setLibrary(data))
      .catch(() => setLibrary(undefined));
  }, [initialLibrary]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!library) {
    return <main className="loading">Carregando biblioteca privada...</main>;
  }

  const navigate = (next: Route) => {
    setRoute(next);
    setPaletteOpen(false);
  };

  const toggleFavorite = (chapterId: string) => {
    const next = new Set(favorites);
    next.has(chapterId) ? next.delete(chapterId) : next.add(chapterId);
    setFavorites(next);
    saveSet("favorites", next);
  };

  const toggleChecklist = (id: string) => {
    const next = new Set(checked);
    next.has(id) ? next.delete(id) : next.add(id);
    setChecked(next);
    saveSet("checklists", next);
  };

  const filtered = searchChapters(library, query);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => navigate("/")}>JurisPrompt Hub</button>
        <nav>
          <button onClick={() => navigate("/")}>Dashboard</button>
          <button onClick={() => navigate("/library")}>Biblioteca</button>
          <button onClick={() => navigate("/builder")}>Montador</button>
          <button onClick={() => navigate("/audit")}>Auditar minuta</button>
          <button onClick={() => navigate("/admin")}>Admin</button>
          <button onClick={() => navigate("/settings/about")}>Sobre</button>
        </nav>
        <div className="module-list">
          {[...groupChaptersByModule(library).keys()].map((module) => (
            <span key={module}>{module}</span>
          ))}
        </div>
      </aside>

      <main className="content">
        <header className="topbar">
          <label className="search">
            <span>Busca central</span>
            <input
              aria-label="Busca central"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por titulo, modulo ou tag"
            />
          </label>
          <button onClick={() => setPaletteOpen(true)}>Ctrl+K</button>
          <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            {theme === "light" ? "Escuro" : "Claro"}
          </button>
        </header>

        {paletteOpen ? <CommandPalette navigate={navigate} chapters={library.chapters} /> : null}

        {route === "/" ? (
          <Dashboard library={library} results={filtered} navigate={navigate} />
        ) : route === "/library" ? (
          <LibraryView
            library={library}
            chapters={filtered}
            mode={viewMode}
            setMode={setViewMode}
            navigate={navigate}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        ) : route.startsWith("/chapter/") ? (
          <ChapterPage
            chapter={findChapter(library, route.replace("/chapter/", ""))}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            checked={checked}
            toggleChecklist={toggleChecklist}
          />
        ) : route === "/builder" ? (
          <BuilderPage library={library} />
        ) : route === "/audit" ? (
          <AuditPage library={library} />
        ) : route === "/admin" ? (
          <AdminPage library={library} />
        ) : (
          <AboutPage library={library} />
        )}
      </main>
    </div>
  );
}

function Dashboard({
  library,
  results,
  navigate
}: {
  library: PromptLibrary;
  results: Chapter[];
  navigate: (route: Route) => void;
}) {
  return (
    <section className="page">
      <div className="hero">
        <div>
          <p className="eyebrow">Biblioteca privada v4.1</p>
          <h1>JurisPrompt Hub</h1>
          <p>Consulta, montagem e auditoria segura de prompts juridicos sem banco, IA externa ou autos reais.</p>
        </div>
        <div className="notice">Nao inserir dados reais de autos no sistema.</div>
      </div>
      <div className="metrics">
        <Metric label="Capitulos" value={library.chapters.length} />
        <Metric label="Blocos" value={countBlocks(library)} />
        <Metric label="Modulos" value={groupChaptersByModule(library).size} />
        <Metric label="Versao" value={library.version} />
      </div>
      <div className="actions">
        <button onClick={() => navigate("/library")}>Abrir biblioteca</button>
        <button onClick={() => navigate("/builder")}>Montar prompt</button>
        <button onClick={() => navigate("/audit")}>Auditar minuta</button>
      </div>
      <h2>Resultados recentes</h2>
      <div className="chapter-grid">
        {results.slice(0, 6).map((chapter) => (
          <ChapterCard key={chapter.id} chapter={chapter} navigate={navigate} />
        ))}
      </div>
    </section>
  );
}

function LibraryView({
  library,
  chapters,
  mode,
  setMode,
  navigate,
  favorites,
  toggleFavorite
}: {
  library: PromptLibrary;
  chapters: Chapter[];
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  navigate: (route: Route) => void;
  favorites: Set<string>;
  toggleFavorite: (id: string) => void;
}) {
  const grouped = mode === "modules" ? groupChaptersByModule({ chapters }) : groupChaptersByActType({ chapters });
  return (
    <section className="page">
      <div className="section-title">
        <h1>Biblioteca</h1>
        <div className="segmented">
          <button className={mode === "modules" ? "active" : ""} onClick={() => setMode("modules")}>Modulos</button>
          <button className={mode === "chapters" ? "active" : ""} onClick={() => setMode("chapters")}>Capitulos</button>
          <button className={mode === "acts" ? "active" : ""} onClick={() => setMode("acts")}>Tipo de ato</button>
        </div>
      </div>
      {mode === "chapters" ? (
        <div className="chapter-grid">
          {sortChapters(chapters).map((chapter) => (
            <ChapterCard
              key={chapter.id}
              chapter={chapter}
              navigate={navigate}
              favorite={favorites.has(chapter.id)}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        [...grouped.entries()].map(([group, items]) => (
          <section className="group" key={group}>
            <h2>{group}</h2>
            <div className="chapter-grid">
              {sortChapters(items).map((chapter) => (
                <ChapterCard key={chapter.id} chapter={chapter} navigate={navigate} />
              ))}
            </div>
          </section>
        ))
      )}
      <p className="muted">Fonte oficial: {library.productName}</p>
    </section>
  );
}

function ChapterPage({
  chapter,
  favorites,
  toggleFavorite,
  checked,
  toggleChecklist
}: {
  chapter?: Chapter;
  favorites: Set<string>;
  toggleFavorite: (id: string) => void;
  checked: Set<string>;
  toggleChecklist: (id: string) => void;
}) {
  const [tab, setTab] = useState<ChapterTab>("operational");
  if (!chapter) return <section className="page">Capitulo nao encontrado.</section>;
  const operational = getOperationalBlocks(chapter);
  const editorial = getEditorialBlocks(chapter);

  return (
    <section className="page">
      <div className="section-title">
        <div>
          <p className="eyebrow">{chapter.module}</p>
          <h1>{chapter.title}</h1>
          <p>{chapter.desc}</p>
        </div>
        <button onClick={() => toggleFavorite(chapter.id)}>{favorites.has(chapter.id) ? "Favorito" : "Favoritar"}</button>
      </div>
      <div className="meta-row">
        <Badge>{chapter.riskLabel ?? "Sem risco"}</Badge>
        <Badge>{chapter.revision?.version ?? "sem revisao"}</Badge>
        <Badge>{`${operational.length} operacionais`}</Badge>
      </div>
      <div className="tabs">
        <button className={tab === "operational" ? "active" : ""} onClick={() => setTab("operational")}>Operacional</button>
        <button className={tab === "editorial" ? "active" : ""} onClick={() => setTab("editorial")}>Notas tecnicas/editoriais</button>
      </div>
      {tab === "operational" ? (
        <section>
          <h2>Operacional</h2>
          {operational.map((block) => (
            <BlockPanel
              key={block.id}
              chapter={chapter}
              block={block}
              checked={checked}
              toggleChecklist={toggleChecklist}
            />
          ))}
        </section>
      ) : (
        <section data-testid="editorial-analysis">
          <h2>Notas tecnicas/editoriais</h2>
          {editorial.map((block) => (
            <BlockPanel key={block.id} chapter={chapter} block={block} checked={checked} toggleChecklist={toggleChecklist} />
          ))}
        </section>
      )}
    </section>
  );
}

function BuilderPage({ library }: { library: PromptLibrary }) {
  const defaultChapter = library.chapters.find((chapter) => chapter.id !== "cap0")?.id ?? "cap1";
  const [chapterId, setChapterId] = useState(defaultChapter);
  const [blockType, setBlockType] = useState("compact");
  const [built, setBuilt] = useState<BuiltPrompt | undefined>();
  const chapter = findChapter(library, chapterId);
  const blocks = chapter ? getOperationalBlocks(chapter) : [];
  const compact = blocks.find((block) => block.type === "compact")?.text ?? "";

  return (
    <section className="page">
      <h1>Montador simples</h1>
      <div className="form-grid">
        <label>
          Capitulo alvo
          <select aria-label="Capitulo alvo" value={chapterId} onChange={(event) => setChapterId(event.target.value)}>
            {library.chapters.filter((item) => item.id !== "cap0").map((item) => (
              <option key={item.id} value={item.id}>{item.title}</option>
            ))}
          </select>
        </label>
        <label>
          Bloco operacional
          <select aria-label="Bloco operacional" value={blockType} onChange={(event) => setBlockType(event.target.value)}>
            {blocks.map((block) => (
              <option key={block.id} value={block.type}>{block.title}</option>
            ))}
          </select>
        </label>
      </div>
      <button onClick={() => setBuilt(buildPrompt(library, chapterId, blockType))}>Gerar prompt</button>
      {built ? (
        <div className="result">
          <h2>Prompt montado</h2>
          <Toolbar text={built.text} markdown={exportPromptMarkdown(built)} filename="prompt-montado.md" />
          <pre>{built.text}</pre>
          <h3>Modo minimo</h3>
          <pre>{createMinimalMode(compact || built.block.text)}</pre>
          <h3>Modo seguro externo</h3>
          <pre>{createSafeExternalMode(built.block.text)}</pre>
        </div>
      ) : null}
    </section>
  );
}

function AuditPage({ library }: { library: PromptLibrary }) {
  const [chapterId, setChapterId] = useState("cap12");
  const [draft, setDraft] = useState("");
  const [result, setResult] = useState("");
  const chapter = findChapter(library, chapterId) ?? findChapter(library, "cap12") ?? library.chapters[0];
  const block = getOperationalBlocks(chapter).find((item) => item.type === "command") ?? getOperationalBlocks(chapter)[0];

  useEffect(() => () => setDraft(""), []);

  return (
    <section className="page">
      <h1>Auditar minuta</h1>
      <div className="danger">{auditWarning}</div>
      <label>
        Capitulo de auditoria
        <select value={chapterId} onChange={(event) => setChapterId(event.target.value)}>
          {library.chapters.map((item) => (
            <option key={item.id} value={item.id}>{item.title}</option>
          ))}
        </select>
      </label>
      <label>
        Minuta em memoria
        <textarea
          aria-label="Minuta em memoria"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Cole aqui apenas quando houver autorizacao institucional."
        />
      </label>
      <button
        onClick={() =>
          setResult(`${block.text}\n\n---\n\nMinuta para revisao em ambiente externo:\n\n${draft}`)
        }
      >
        Gerar prompt de auditoria
      </button>
      {result ? (
        <div className="result">
          <Toolbar text={result} markdown={result} filename="auditoria-minuta.md" />
          <pre>{result}</pre>
        </div>
      ) : null}
    </section>
  );
}

function AdminPage({ library }: { library: PromptLibrary }) {
  const [token, setToken] = useState("");
  const [chapterId, setChapterId] = useState(library.chapters[0]?.id ?? "");
  const [blockId, setBlockId] = useState("");
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [importText, setImportText] = useState("");
  const chapter = findChapter(library, chapterId);
  const blocks = chapter ? getOperationalBlocks(chapter) : [];

  useEffect(() => {
    const first = blocks[0];
    setBlockId(first?.id ?? "");
    setText(first?.text ?? "");
  }, [chapterId]);

  const adminHeaders = { "Content-Type": "application/json", "x-admin-token": token };

  async function saveDraft() {
    const response = await fetch("/api/drafts", {
      method: "POST",
      headers: adminHeaders,
      body: JSON.stringify({
        createdBy: "admin",
        target: "block",
        chapterId,
        blockId,
        newValue: { text }
      })
    });
    setStatus(response.ok ? "Rascunho salvo para comparacao e aprovacao." : "Falha ao salvar rascunho.");
  }

  async function snapshot() {
    const response = await fetch("/api/snapshots", { method: "POST", headers: adminHeaders });
    setStatus(response.ok ? "Snapshot manual criado." : "Falha ao criar snapshot.");
  }

  async function importJson() {
    try {
      const response = await fetch("/api/imports", {
        method: "POST",
        headers: adminHeaders,
        body: importText
      });
      setStatus(response.ok ? "JSON importado como candidato validado." : "JSON rejeitado pelo schema.");
    } catch {
      setStatus("JSON invalido.");
    }
  }

  return (
    <section className="page">
      <h1>Admin editorial</h1>
      <p className="muted">Escrita protegida por token de ambiente. Sem login proprio.</p>
      <label>
        Token admin
        <input value={token} onChange={(event) => setToken(event.target.value)} type="password" />
      </label>
      <div className="form-grid">
        <label>
          Capitulo
          <select value={chapterId} onChange={(event) => setChapterId(event.target.value)}>
            {library.chapters.map((item) => (
              <option key={item.id} value={item.id}>{item.title}</option>
            ))}
          </select>
        </label>
        <label>
          Bloco
          <select value={blockId} onChange={(event) => setBlockId(event.target.value)}>
            {blocks.map((item) => (
              <option key={item.id} value={item.id}>{item.title}</option>
            ))}
          </select>
        </label>
      </div>
      <textarea value={text} onChange={(event) => setText(event.target.value)} />
      <div className="compare">
        <div><h3>Antigo</h3><pre>{blocks.find((item) => item.id === blockId)?.text}</pre></div>
        <div><h3>Novo</h3><pre>{text}</pre></div>
      </div>
      <div className="actions">
        <button onClick={saveDraft}>Salvar rascunho</button>
        <button onClick={snapshot}>Criar snapshot</button>
      </div>
      <label>
        Importar JSON validado
        <textarea value={importText} onChange={(event) => setImportText(event.target.value)} placeholder="Cole JSON de biblioteca revisada" />
      </label>
      <button onClick={importJson}>Validar/importar JSON</button>
      {status ? <div className="notice">{status}</div> : null}
    </section>
  );
}

function AboutPage({ library }: { library: PromptLibrary }) {
  return (
    <section className="page">
      <h1>Informacoes tecnicas</h1>
      <dl className="details">
        <dt>Produto</dt><dd>{library.productName}</dd>
        <dt>Versao</dt><dd>{library.version}</dd>
        <dt>Persistencia</dt><dd>Arquivos JSON/MD em data/</dd>
        <dt>Protecao</dt><dd>Cloudflare Access externo e token admin para escrita</dd>
      </dl>
    </section>
  );
}

function ChapterCard({
  chapter,
  navigate,
  favorite,
  toggleFavorite
}: {
  chapter: Chapter;
  navigate: (route: Route) => void;
  favorite?: boolean;
  toggleFavorite?: (id: string) => void;
}) {
  return (
    <article className="card">
      <div className="card-head">
        <Badge>{chapter.riskLabel ?? "Sem risco"}</Badge>
        {toggleFavorite ? <button onClick={() => toggleFavorite(chapter.id)}>{favorite ? "*" : "+"}</button> : null}
      </div>
      <h3>{chapter.title}</h3>
      <p>{chapter.module}</p>
      <p>{chapter.desc}</p>
      <button onClick={() => navigate(`/chapter/${chapter.id}`)}>Abrir</button>
    </article>
  );
}

function BlockPanel({
  chapter,
  block,
  checked,
  toggleChecklist
}: {
  chapter: Chapter;
  block: PromptBlock;
  checked: Set<string>;
  toggleChecklist: (id: string) => void;
}) {
  const checklistItems = block.type === "checklist" ? block.text.split(/\n+/).filter(Boolean).slice(0, 20) : [];
  return (
    <article className="block" data-testid={block.type === "analysis" ? "operational-analysis" : undefined}>
      <div className="card-head">
        <h3>{block.title}</h3>
        <Badge>{block.type}</Badge>
      </div>
      <Toolbar text={block.text} markdown={exportBlockMarkdown(chapter, block)} filename={`${block.id}.md`} />
      {checklistItems.length > 0 ? (
        <div className="checklist">
          {checklistItems.map((item, index) => {
            const id = `${block.id}-${index}`;
            return (
              <label key={id}>
                <input type="checkbox" checked={checked.has(id)} onChange={() => toggleChecklist(id)} />
                {item.replace(/^[-*]\s*/, "")}
              </label>
            );
          })}
          <button onClick={() => checklistItems.forEach((_item, index) => checked.has(`${block.id}-${index}`) && toggleChecklist(`${block.id}-${index}`))}>
            Limpar checklist
          </button>
        </div>
      ) : (
        <pre>{block.text}</pre>
      )}
      <details>
        <summary>Exportar capitulo inteiro</summary>
        <pre>{exportChapterMarkdown(chapter).slice(0, 1200)}</pre>
      </details>
    </article>
  );
}

function Toolbar({ text, markdown, filename }: { text: string; markdown: string; filename: string }) {
  return (
    <div className="toolbar">
      <button onClick={() => navigator.clipboard?.writeText(text)}>Copiar</button>
      <button onClick={() => download(filename, markdown)}>Exportar Markdown</button>
    </div>
  );
}

function CommandPalette({ navigate, chapters }: { navigate: (route: Route) => void; chapters: Chapter[] }) {
  return (
    <div className="palette" role="dialog" aria-label="Command palette">
      <button onClick={() => navigate("/library")}>Abrir biblioteca</button>
      <button onClick={() => navigate("/builder")}>Abrir montador</button>
      <button onClick={() => navigate("/audit")}>Auditar minuta</button>
      {chapters.slice(0, 6).map((chapter) => (
        <button key={chapter.id} onClick={() => navigate(`/chapter/${chapter.id}`)}>{chapter.title}</button>
      ))}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="metric">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function Badge({ children }: { children: string | number }) {
  return <span className="badge">{children}</span>;
}

function download(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
