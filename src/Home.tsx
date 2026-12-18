import { SiteLink } from "./navigation";
import { useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { base, art, useText, Stores, released } from "./shared";
import { Gallery, Kingdoms } from "./Showcase";
function Sparks() {
  return (
    <div className="sparks" aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37) % 100) + "%",
            top: ((i * 73) % 100) + "%",
            animationDelay: -i * 0.37 + "s",
          }}
        />
      ))}
    </div>
  );
}
function Intro() {
  const { l } = useText(),
    { scrollY } = useScroll(),
    still = useReducedMotion();
  const y = useTransform(scrollY, [0, 1200], [0, 235]),
    front = useTransform(scrollY, [0, 1200], [0, 112]);
  return (
    <section className="intro">
      <motion.img
        className="world"
        style={{ y: still ? 0 : y }}
        fetchPriority="high"
        src={art("Hero")}
        alt=""
      />
      <motion.img
        className="portrait"
        style={{ y: still ? 0 : front }}
        fetchPriority="high"
        srcSet={art("small") + " 640w, " + art("Kael") + " 1254w"}
        sizes="(max-width:700px) 100vw, 62vw"
        src={art("Kael")}
        alt={l("Kael", "Каэль")}
      />
      <Sparks />
      <motion.div
        className="invitation"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <img className="title" src={art("Logo")} alt="Aetheria" />
        <h1>{l("A New World. A New Destiny.", "Новый мир. Новая судьба.")}</h1>
        <p>
          {l(
            "Reborn in a realm of magic, master the crystals in an isekai Match-3 RPG.",
            "Начните новую жизнь в мире магии и покорите силу кристаллов в ролевой игре «три в ряд».",
          )}
        </p>
        <SiteLink className="cta" to="#about">
          {l("Discover Aetheria", "Открыть Aetheria")}
        </SiteLink>
        <Stores />
      </motion.div>
      <SiteLink
        className="down"
        to="#about"
        aria-label={l("Scroll down", "Листать вниз")}
      >
        ⌄
      </SiteLink>
    </section>
  );
}
function Shot({ name, label }: { name: string; label: string }) {
  const { lang } = useText();
  return (
    <motion.img
      className="shot"
      key={name}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      loading="lazy"
      src={art(lang + name)}
      alt={label}
    />
  );
}
function Progress() {
  const { l } = useText(),
    [active, set] = useState(0);
  const systems = [
    [
      l("Profile", "Профиль"),
      "5",
      "npc-kael",
      l(
        "Check Kael’s attack and health before taking on the next guardian.",
        "Проверьте атаку и здоровье Каэля перед встречей со следующим стражем.",
      ),
    ],
    [
      l("Equipment", "Снаряжение"),
      "Inventory",
      "gear0",
      l(
        "Compare a new blade with your own before you equip it.",
        "Сравните новый клинок с тем, что уже в руках Каэля.",
      ),
    ],
    [
      l("Skill tree", "Таланты"),
      "Talents",
      "gear2",
      l(
        "Spend points across the skill tree to shape your fighting style.",
        "Распределяйте очки между ветвями талантов под свой стиль боя.",
      ),
    ],
    [
      l("Magic", "Магия"),
      "SpellBook",
      "spell0",
      l(
        "Choose four spells. Save a slot for a shield or go all in on damage.",
        "Выберите четыре заклинания. Оставьте место для щита или сделайте ставку на урон.",
      ),
    ],
    [
      l("Artifacts", "Артефакты"),
      "StoryArtifacts",
      "gear7",
      l(
        "Explore the journal to discover which powers each artifact holds.",
        "Загляните в журнал, чтобы узнать, какую силу хранит каждый артефакт.",
      ),
    ],
    [
      l("Runes", "Руны"),
      "StoryDwRunes",
      "gear14",
      l(
        "Visit the rune workshop to refine your equipment.",
        "Загляните в рунную мастерскую, чтобы усилить снаряжение.",
      ),
    ],
    [
      l("Guild", "Гильдия"),
      "GuildRanks",
      "gear23",
      l(
        "Complete contracts and face rank trials on the road to S rank.",
        "Выполняйте контракты и проходите испытания на пути к рангу S.",
      ),
    ],
  ];
  const [label, name, , text] = systems[active];
  return (
    <section className="split">
      <div>
        <div className="eyebrow">{l("Hero progression", "Развитие героя")}</div>
        <h2>{l("Build your Kael", "Ваш Каэль")}</h2>
        <div className="systems">
          {systems.map(([title, , icon], i) => (
            <button key={i} aria-pressed={i === active} onClick={() => set(i)}>
              <img loading="lazy" src={art(icon)} alt="" />
              {title}
            </button>
          ))}
        </div>
        <p aria-live="polite">{text}</p>
      </div>
      <Shot name={name} label={label} />
    </section>
  );
}
export default function Home() {
  const { l, nav, ru } = useText();
  const stats = ["600", "6", "60", "28", l("Offline", "Офлайн")];
  return (
    <main>
      <Intro />
      <section id="about" className="stats">
        {l(
          "Levels|Kingdoms|Story bosses|Spells|Play anywhere",
          "Уровней|Королевств|Сюжетных боссов|Заклинаний|Играйте везде",
        )
          .split("|")
          .map((v, i) => (
            <div key={i}>
              <img
                loading="lazy"
                alt=""
                src={art(["gem1", "seal0", "enemy0", "spell1", "spell3"][i])}
              />
              <div>
                <b>{stats[i]}</b>
                {v}
              </div>
            </div>
          ))}
      </section>
      <section id="gameplay" className="split">
        <div className="pair">
          <Shot name="2" label={nav[1]} />
          <Shot name="6" label={l("Guardian battle", "Бой со стражем")} />
        </div>
        <div>
          <div className="eyebrow">{nav[1]}</div>
          <h2>{l("Magic in every match", "Магия каждого хода")}</h2>
          <p>
            {l(
              "Line up three crystals to clear them. Plan a longer match to create a special crystal, then let falling gems set off a cascade.",
              "Соберите три кристалла в ряд. Более длинная комбинация создаст особый кристалл, а падающие самоцветы могут запустить целый каскад.",
            )}
          </p>
          <div className="gems">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <img key={i} loading="lazy" src={art("gem" + i)} alt="" />
            ))}
          </div>
          <p>
            {l(
              "Build up mana to cast a spell. Watch the enemy’s next move and time your shield before a charged strike.",
              "Копите ману для заклинаний. Следите за следующим ходом врага и успейте поставить щит перед мощным ударом.",
            )}
          </p>
          <div className="gems">
            {["enemy3", "spell0", "spell1", "spell2", "spell3"].map((s) => (
              <img loading="lazy" key={s} src={art(s)} alt="" />
            ))}
          </div>
        </div>
      </section>
      <Kingdoms />
      <section id="hero" className="story split">
        <img
          loading="lazy"
          src={art("wake")}
          alt={l("The awakening", "Пробуждение")}
        />
        <div>
          <div className="eyebrow">{l("The story", "История")}</div>
          <h2>{l("Kael awakens", "Пробуждение Каэля")}</h2>
          <p>
            {l(
              "Kael opens his eyes in a world he has never seen. The crystals here answer his touch. Why would a stranger be able to command their power?",
              "Каэль открывает глаза в незнакомом мире. Кристаллы отзываются на его прикосновения. Почему их сила подвластна чужаку?",
            )}
          </p>
          <p>
            {l(
              "A first contract with the Adventurers’ Guild sets him on a path through six kingdoms. Somewhere along that road lies a clue to his rebirth and the ancient magic of Aether.",
              "Первый контракт гильдии авантюристов отправляет его в путь через шесть королевств. Где-то там скрыта разгадка его перерождения и древней магии Эфира.",
            )}
          </p>
        </div>
      </section>
      <Progress />
      <section className="guild">
        <img loading="lazy" src={art("npc-mira")} alt={l("Mira", "Мира")} />
        <div>
          <h2>{l("Adventurers’ Guild", "Гильдия авантюристов")}</h2>
          <p>
            {l(
              "Pick a contract with Mira, trade your spoils in town, then head to the forge to craft and upgrade gear. Interactive lessons walk you through each step.",
              "Выберите контракт с Мирой, продайте добычу в городе и отправляйтесь в кузницу создавать и улучшать вещи. Наставники покажут каждый шаг прямо в игре.",
            )}
          </p>
          {ru && (
            <details>
              <summary>Посмотреть обучение · 0:12</summary>
              <video
                controls
                playsInline
                preload="none"
                aria-label="Мира встречает героя. Уроки кузницы, торговли и навыков."
                src={base + "lessons-ru.mp4"}
              />
            </details>
          )}
        </div>
        <img loading="lazy" src={art("npc-bram")} alt={l("Bram", "Брам")} />
      </section>
      <section className="blockspace text-center">
        <div className="eyebrow">{l("Boss battles", "Сражения с боссами")}</div>
        <h2>{l("Face the guardians", "Бросьте вызов стражам")}</h2>
        <p>
          {l(
            "Each phase changes the enemy’s attack pattern. Keep mana in reserve for the turn the battle shifts.",
            "В каждой фазе босс меняет порядок атак. Приберегите ману к переломному моменту боя.",
          )}
        </p>
        <div className="bosses">
          {l(
            "Ancient Forest Guardian|Verdant Gatekeeper|The Ironhorn Guardian",
            "Древний хранитель леса|Страж зелёных врат|Железнорогий страж",
          )
            .split("|")
            .map((v, i) => (
              <figure key={i}>
                <img loading="lazy" src={art("land" + i)} alt="" />
                <Sparks />
                <motion.img
                  loading="lazy"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  src={art("enemy" + i)}
                  alt={v}
                />
                <figcaption>{v}</figcaption>
              </figure>
            ))}
        </div>
      </section>
      <section className="split">
        <div>
          <div className="eyebrow">{l("Endgame", "После финала")}</div>
          <h2>{l("Beyond the campaign", "За пределами кампании")}</h2>
          <p>
            {l(
              "Climb the Adventure Tower, explore secret dungeons or see how far a new blessing takes you in the Endless Dungeon.",
              "Покорите Башню приключений, исследуйте тайные подземелья или проверьте, как далеко новое благословение заведёт вас в Бесконечном подземелье.",
            )}
          </p>
          <p>
            {l(
              "Earn achievements in Legendary Trials and refine your build for boss rematches. On Legendary difficulty you’ll have to win without spells.",
              "Зарабатывайте достижения, проходите легендарные испытания и подбирайте снаряжение для реваншей с боссами. На легендарной сложности придётся победить без магии.",
            )}
          </p>
        </div>
        <Shot
          name="StoryTower"
          label={l("Adventure Tower", "Башня приключений")}
        />
      </section>
      <Gallery />
      <section className="download">
        <img loading="lazy" src={art("Icon")} alt="Aetheria" />
        <h2>{l("Your adventure awaits", "Приключение ждёт")}</h2>
        <p>
          {!released
            ? l(
                "Coming soon to Android and iOS. Free to play, with no ads or subscriptions.",
                "Скоро на Android и iOS. Играйте бесплатно, без рекламы и подписок.",
              )
            : l(
                "Free to download and play. No ads, subscriptions or in-app purchases.",
                "Скачивайте и играйте бесплатно. Без рекламы, подписок и встроенных покупок.",
              )}
        </p>
        <Stores />
      </section>
    </main>
  );
}
