import { RotateCcw, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import RatingBadge from "../RatingBadge/RatingBadge.jsx";
import styles from "./SceneRoulette.module.css";

const segments = [
  { label: "Epico", color: "#e84432" },
  { label: "Tenso", color: "#c7a45d" },
  { label: "Romantico", color: "#b85a78" },
  { label: "Complexo", color: "#6d7a89" },
  { label: "Nostalgico", color: "#9f6b3d" },
  { label: "Surpreendente", color: "#d8943a" },
];

function SceneRoulette({ items }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [spinCount, setSpinCount] = useState(0);

  const selectedMood = segments[selectedIndex].label;
  const selectedItem = useMemo(() => {
    const moodItems = items.filter(({ mood }) => mood === selectedMood);
    return moodItems[spinCount % Math.max(moodItems.length, 1)] ?? items[0];
  }, [items, selectedMood, spinCount]);

  const spinRoulette = () => {
    setSelectedIndex(
      (currentIndex) => (currentIndex + 2 + spinCount) % segments.length,
    );
    setSpinCount((currentCount) => currentCount + 1);
  };

  return (
    <section className={styles.rouletteSection}>
      <div className={styles.copy}>
        <h2>Roleta de Cena</h2>
        <p>
          Componente criativo autoral: clique na roleta para mudar o clima da
          sessao e receber uma recomendacao visual do catalogo.
        </p>
        <button type="button" onClick={spinRoulette}>
          <RotateCcw size={18} />
          Girar roleta
        </button>
      </div>

      <div className={styles.stage}>
        <button
          type="button"
          className={styles.wheel}
          onClick={spinRoulette}
          style={{ "--rotation": `${spinCount * 74}deg` }}
          aria-label="Girar roleta de recomendacao"
        >
          {segments.map(({ label, color }, index) => (
            <span
              key={label}
              className={index === selectedIndex ? styles.currentSegment : ""}
              style={{
                "--angle": `${index * 60}deg`,
                "--segment-color": color,
              }}
            >
              {label}
            </span>
          ))}
          <strong>
            <Sparkles size={25} />
          </strong>
        </button>

        <article className={styles.recommendation}>
          <img
            src={selectedItem.image}
            alt={`Poster de ${selectedItem.title}`}
          />
          <div>
            <span className={styles.mood}>{selectedMood}</span>
            <h3>{selectedItem.title}</h3>
            <RatingBadge rating={selectedItem.rating} />
            <p>{selectedItem.synopsis}</p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default SceneRoulette;
