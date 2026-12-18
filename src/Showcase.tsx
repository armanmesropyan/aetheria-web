import { useState, useRef, type TouchEvent, type KeyboardEvent } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { art, useText } from "./shared";
function useSlides(size: number) {
  const [index, set] = useState(0),
    start = useRef([0, 0]),
    { t } = useText();
  const move = (n: number) => set((i) => (i + n + size) % size);
  const events = {
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        move(e.key === "ArrowLeft" ? -1 : 1);
      }
    },
    onTouchStart: (e: TouchEvent) => {
      const p = e.touches[0];
      start.current = [p.clientX, p.clientY];
    },
    onTouchEnd: (e: TouchEvent) => {
      const p = e.changedTouches[0],
        x = start.current[0] - p.clientX;
      if (Math.abs(x) > Math.max(40, Math.abs(p.clientY - start.current[1])))
        move(Math.sign(x));
    },
  };
  const arrows = [-1, 1].map((n) => (
    <button
      className={"arrow " + (n < 0 ? "left" : "right")}
      aria-label={t(n < 0 ? "prev" : "next")}
      key={n}
      onClick={() => move(n)}
    >
      {n < 0 ? "‹" : "›"}
    </button>
  ));
  return { index, set, events, arrows };
}
export function Kingdoms() {
  const { l, nav } = useText(),
    { index: i, set, events, arrows } = useSlides(6),
    still = useReducedMotion();
  const region = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: region,
    offset: ["start end", "end start"],
  });
  const position = useTransform(
    scrollYProgress,
    [0, 1],
    ["50% 40%", "50% 60%"],
  );
  const names = l(
    "Human Kingdom|Elven Kingdom|Dwarven Kingdom|Frozen Kingdom|Demon Kingdom|Celestial Kingdom",
    "Королевство людей|Королевство эльфов|Королевство гномов|Ледяное королевство|Королевство демонов|Небесное королевство",
  ).split("|");
  const lines = [
    l(
      "Beyond the forest trails lie the walls of the capital. Kael’s first guild contracts begin here.",
      "За лесными тропами видны стены столицы. Здесь Каэль берётся за первые контракты гильдии.",
    ),
    l(
      "Follow the light through the emerald borderlands to the ancient gates of the forest.",
      "Идите за светом сквозь Изумрудное пограничье к древним вратам леса.",
    ),
    l(
      "Beneath the mountains, the ringing of hammers leads the way to the rune forge.",
      "Под сводами гор звон молотов указывает путь к рунной кузнице.",
    ),
    l(
      "Cross the ice beneath the aurora. Warm windows mark a refuge in the snow.",
      "Пересеките льды под полярным сиянием. Тёплый свет окон обещает приют среди снегов.",
    ),
    l(
      "Rivers of fire wind between black spires. A narrow bridge is the only way forward.",
      "Огненные реки петляют между чёрными шпилями. Впереди лишь узкий мост.",
    ),
    l(
      "Above the clouds, golden archways frame the last stretch of Kael’s journey.",
      "Над облаками, за золотыми арками, начинается последний отрезок пути Каэля.",
    ),
  ];
  return (
    <section
      id="kingdoms"
      ref={region}
      tabIndex={0}
      {...events}
      aria-label={nav[2]}
      style={{
        backgroundColor: [
          "#254574",
          "#084c41",
          "#823816",
          "#275786",
          "#731931",
          "#81603c",
        ][i],
      }}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={i}
          className="land"
          style={{ objectPosition: still ? "center" : position }}
          loading="lazy"
          src={art("land" + i)}
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, scale: still ? 1 : 1.06 }}
          exit={{ opacity: 0 }}
          transition={{ duration: still ? 0 : 0.55, scale: { duration: 4 } }}
        />
      </AnimatePresence>
      <div className="realm">
        <div className="eyebrow">
          {l("Six kingdoms", "Шесть королевств")} · 0{i + 1}
        </div>
        <motion.div
          aria-live="polite"
          key={i}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <img className="crest" loading="lazy" src={art("seal" + i)} alt="" />
          <h2>{names[i]}</h2>
          <strong>
            {l("Levels", "Уровни")} {100 * i + 1}–{100 * i + 100}
          </strong>
          <p>{lines[i]}</p>
        </motion.div>
        <div className="seals">
          {names.map((name, j) => (
            <button key={j} aria-pressed={i === j} onClick={() => set(j)}>
              <img loading="lazy" src={art("seal" + j)} alt={name} />
            </button>
          ))}
        </div>
      </div>
      {arrows}
    </section>
  );
}
const groups = [
  ["2", "Cascade"],
  ["human", "elven", "frozen"],
  ["5", "Inventory", "Talents", "StoryDwRunes", "StoryArtifacts"],
  ["SpellBook", "AdvancedSpell"],
  ["GuildHall", "Lesson", "GuildRanks", "Blacksmith"],
  ["StoryPrologue", "StoryChoice"],
  ["6", "7"],
  ["8", "StoryTower", "StoryEndless"],
];
export function Gallery() {
  const { lang, l, nav } = useText(),
    [group, choose] = useState(0),
    dialog = useRef<HTMLDialogElement>(null);
  const labels = [
    nav[1],
    nav[2],
    nav[3],
    l("Magic", "Магия"),
    l("Guild", "Гильдия"),
    l("Story", "История"),
    l("Bosses", "Боссы"),
    l("Endgame", "После финала"),
  ];
  const shots = groups[group],
    { events, index, set, arrows } = useSlides(shots.length);
  const captions = l(
    "Tutorial board|Crystal cascade;Human realm|Elven realm|Frozen realm;Profile|Inventory|Talent tree|Runes|Artifacts;Spellbook|Spell targeting;Guild hall|Mira’s lesson|Ranks|Blacksmith;Awakening|Dialogue;Forest guardian|Fallen Crown;Adventures|Tower|Endless Dungeon",
    "Учебное поле|Каскад кристаллов;Земли людей|Земли эльфов|Ледяные земли;Профиль|Инвентарь|Древо талантов|Руны|Артефакты;Книга чар|Выбор цели;Зал гильдии|Урок Миры|Ранги|Кузница;Пробуждение|Диалог;Хранитель леса|Падшая корона;Приключения|Башня|Бесконечное подземелье",
  )
    .split(";")
    .map((row) => row.split("|"));
  const alt = (i: number) =>
    labels[group] +
    " · " +
    captions[group][i] +
    " · " +
    (i + 1) +
    " / " +
    shots.length;
  return (
    <section id="gallery" className="blockspace text-center">
      <h2>{nav[4]}</h2>
      <div className="tabs">
        {labels.map((v, i) => (
          <button
            key={i}
            aria-pressed={i === group}
            onClick={() => {
              choose(i);
              set(0);
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="thumbs">
        {shots.map((s, i) => (
          <button
            key={s}
            onClick={() => {
              set(i);
              dialog.current?.showModal();
            }}
          >
            <img loading="lazy" src={art(lang + s)} alt={alt(i)} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        {...events}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        aria-label={nav[4]}
      >
        <button
          className="close"
          aria-label={l("Close", "Закрыть")}
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        {arrows}
        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          key={index}
          src={art(lang + shots[index])}
          loading="lazy"
          alt={alt(index)}
        />
        <span>{alt(index)}</span>
      </dialog>
    </section>
  );
}
