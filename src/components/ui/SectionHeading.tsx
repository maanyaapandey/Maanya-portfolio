import Reveal from "@/components/motion/Reveal";

type Props = {
  label?: string;
  title: string;
  gold?: boolean;
};

export default function SectionHeading({ label, title, gold = false }: Props) {
  return (
    <Reveal>
      {label && (
        <p className={`text-label mb-3 ${gold ? "!text-gold" : ""}`}>{label}</p>
      )}
      <h2 className="text-h2 mb-10 text-ink">{title}</h2>
    </Reveal>
  );
}
