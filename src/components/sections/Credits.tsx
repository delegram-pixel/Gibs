import { ReferenceImage } from "@/components/ReferenceImage";
import { ArrowIcon } from "@/components/ArrowIcon";
import { credits } from "@/lib/showcase";

export function Credits() {
  return (
    <section className="section">
      <div className="padding-global">
        <div className="container-large">
          <div className="padding-vertical padding-xhuge">
            <div className="section-title margin-bottom margin-large">
              <div className="overflow-hidden">
                <h2 data-w-id="39534807-0fb3-c112-b874-1141b7af3295">
                  image credits
                </h2>
              </div>
            </div>
            <div className="wrapper is-credit">
              <div
                data-w-id="32e0eec8-1c2b-9189-7fab-07fdc7ff70d0"
                className="divider-line"
              />
              {credits.map((credit) => (
                <div
                  key={credit.number}
                  data-w-id={credit.interaction}
                  className="credit-component"
                >
                  <a
                    href={credit.url}
                    target="_blank"
                    className="link is-credit w-inline-block"
                    rel="noopener noreferrer"
                  >
                    <div className="credit-component-image-wrapper">
                      <ReferenceImage
                        name={credit.image}
                        alt=""
                        sizes={credit.sizes || undefined}
                        className="credit-component-image"
                      />
                    </div>
                    <div className="grid is-credit">
                      <div className="text-credit-number">{credit.number}</div>
                      <div>{credit.media}</div>
                      <div>{credit.byline}</div>
                      <div
                        id={credit.iconId}
                        className="credit-component-icon_arrow w-embed"
                      >
                        <ArrowIcon />
                      </div>
                    </div>
                  </a>
                  <div data-w-id={credit.divider} className="divider-line" />
                </div>
              ))}
            </div>
            <div className="margin-top margin-small">
              <div className="text-size-tiny text-color-grey">
                *For aesthetic reasons, the big typo is embedded as an image
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
