import { SiteLink, usePage } from "./navigation";
import { useText, mail } from "./shared";
import config from "./config.json";
import meta from "./meta.json";
import { privacy } from "./legal/privacy";
import { terms } from "./legal/terms";
import { edition, fill } from "./legal/shared";
import Support from "./Support";
import "./info.css";

const contact = <a href={mail}>{config.supportEmail}</a>;
function Legal({ policy }: { policy: boolean }) {
  const { l, ru } = useText();
  const sections = (policy ? privacy : terms).map(
    ([en, rus, a, b, links], i) => ({
      links,
      title: l(en, rus),
      body: fill(l(a, b), ru),
      id: "section-" + (i + 1),
    }),
  );
  return (
    <>
      {!config.approved && (
        <aside>
          {l(
            "Draft for review. These documents have not taken effect.",
            "Проект для согласования. Документы ещё не вступили в силу.",
          )}
        </aside>
      )}
      <div className="edition">{edition(ru)}</div>
      <div
        className="legal-toc"
        id="contents"
        role="navigation"
        aria-label={l("Contents", "Оглавление")}
      >
        <h2>{l("Contents", "Оглавление")}</h2>
        <ol>
          {sections.map(({ title, id }) => (
            <li key={id}>
              <SiteLink to={"#" + id}>{title}</SiteLink>
            </li>
          ))}
        </ol>
      </div>
      {sections.map(({ id, title, body, links }, i) => (
        <section key={id} id={id} aria-labelledby={id + "-title"}>
          <h2 id={id + "-title"}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {title}
          </h2>
          <p>
            {body.split("{email}").map((s, j) => (
              <span key={j}>
                {j > 0 && contact}
                {s}
              </span>
            ))}
          </p>
          {links === "diagnostics" && (
            <>
              {l("Privacy policies", "Политики конфиденциальности")} —{" "}
              <a href="https://www.apple.com/legal/privacy/">Apple</a>
              {" · "}
              <a href="https://policies.google.com/privacy">Google</a>
              {" · "}
              <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">
                Unity
              </a>
            </>
          )}
          {links === "hosting" && (
            <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
              {l(
                "GitHub Privacy Statement",
                "Политика конфиденциальности GitHub",
              )}
            </a>
          )}
          {links === "stores" && (
            <>
              <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
                {l(
                  "Apple Standard EULA",
                  "Стандартное лицензионное соглашение Apple",
                )}
              </a>
              {" · "}
              <a href="https://play.google.com/intl/en_us/about/play-terms/">
                {l("Google Play terms", "Условия Google Play")}
              </a>
            </>
          )}
          <SiteLink className="return" to="#contents">
            ↑ {l("Contents", "К оглавлению")}
          </SiteLink>
        </section>
      ))}
    </>
  );
}
export default function Info() {
  const page = usePage();
  const { ru } = useText();
  return (
    <main className="info">
      <article key={page}>
        <div className="folio">✦ Aetheria ✦</div>
        <h1>{meta[page][+ru]}</h1>
        <div className="address">{contact}</div>
        {page === "support" ? (
          <Support />
        ) : (
          <Legal policy={page === "privacy-policy"} />
        )}
        <div className="related">
          {(["privacy-policy", "terms-of-use", "support"] as const)
            .filter((k) => k !== page)
            .map((k) => (
              <SiteLink key={k} to={"/" + k + "/"}>
                {meta[k][+ru]}
              </SiteLink>
            ))}
        </div>
      </article>
    </main>
  );
}
