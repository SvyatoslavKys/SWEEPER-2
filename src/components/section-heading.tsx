import { SparklesIcon } from "@/components/icons";
import styles from "@/components/landing.module.css";

export function SectionHeading({ kicker, title, description, align = "left" }: {
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`${styles.sectionHeading} ${align === "center" ? styles.sectionHeadingCenter : ""}`}>
      <p className={styles.eyebrow}><SparklesIcon /><span>{kicker}</span></p>
      <h2>{title}</h2>
      {description && <p className={styles.sectionDescription}>{description}</p>}
    </div>
  );
}
