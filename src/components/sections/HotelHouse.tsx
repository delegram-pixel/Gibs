import { Plus } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ReferenceImage } from "@/components/ReferenceImage";
import { guestGuide } from "@/lib/hotel";

export function HotelHouse() {
  return (
    <section className="house-section site-gutter" id="house" aria-labelledby="house-title">
      <ScrollReveal className="house-frame">
        <ReferenceImage className="house-image" name="caseInteriorOne" sizes="(min-width: 760px) 40vw, 100vw" alt="A quiet corner of the house with a textured stone wall, a reading chair and amber linen" />
      </ScrollReveal>
      <ScrollReveal className="house-content">
        <h2 id="house-title">Inside Alder House</h2>
        <p>Timber, stone and linen run through this small Hudson Valley hotel. Start the day at the breakfast table, head out along the river, and come back to a room that feels like your own.</p>
        <div id="guide" className="guest-guide">
          <h3>Guest guide</h3>
          {guestGuide.map(({ title, text }) => (
            <details key={title}>
              <summary>{title}<Plus size={18} /></summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
