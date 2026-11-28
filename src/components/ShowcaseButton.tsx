import { ReferenceImage } from "@/components/ReferenceImage";

type ShowcaseButtonProps = { href: string; children: string; label?: string };

export function ShowcaseButton({ href, children, label }: ShowcaseButtonProps) {
  return (
    <a
      className="button w-inline-block"
      data-w-id="54830eb8-bef3-b3f7-783f-be595b9e64d5"
      href={href}
      aria-label={label}
    >
      <div className="button-text">
        <div>{children}</div>
      </div>
      <ReferenceImage name="darkArrow" className="icon-1x1-tiny" alt="" />
      <div className="button-bg" />
    </a>
  );
}
