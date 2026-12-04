import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Link from "next/link";
import Phone from "@/components/Phone";
import { church, events, services } from "@/lib/site";
import { fmtTime, nowInChurch } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Gather With Us",
  description:
    "Gather online with HOPE Covenant Kingdom Fellowship International for Sunday worship streams and Tuesday teaching.",
};

const address = `${church.streetNumber} ${church.street}, ${church.city}, ${church.stateCode} ${church.zip}`;
const embed = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

export default function Visit() {
  const today = nowInChurch().date;
  const running = events.filter((e) => e.endsOn >= today);

  return (
    <>
      <PageHero
        eyebrow="Gather with us"
        title="Worship and teaching, live online."
        portrait={{ src: "/photos/bishop-cream-suit.png", width: 480, height: 640, cutout: true, alt: "Bishop Mikal D. Boddie, D.Div., smiling, in a cream double-breasted suit with a gold tie" }}
      >
          <p className="max-w-2xl pt-7 text-lg leading-relaxed text-white/85">
            HOPE Covenant Kingdom Fellowship International is a family of churches under Apostolic
            and Episcopal covering. Join the churches under our leadership for worship each Sunday,
            and Bishop Mikal D. Boddie, D.Div. for teaching each Tuesday.
          </p>
      </PageHero>

      <section className="bg-paper">
        <div className="mx-auto max-w-5xl px-5 py-16 md:py-20">
          <p className="eyebrow text-gold-deep">The week</p>

          <ul className="pt-8">
            {services.map((s) => (
              <li key={s.id} className="flex flex-col gap-2 border-t border-royal/15 py-6 sm:flex-row sm:gap-10">
                <p className="time shrink-0 font-semibold text-royal sm:w-56">
                  {s.rule} · {fmtTime(s.time24)}
                </p>
                <div>
                  <p className="display text-2xl text-royal-deep">{s.name}</p>
                  {s.note && <p className="pt-2 text-ink/70">{s.note}</p>}
                </div>
              </li>
            ))}

            <li className="flex flex-col gap-2 border-t border-royal/15 py-6 sm:flex-row sm:gap-10">
              <p className="time shrink-0 font-semibold text-royal sm:w-56">Sundays</p>
              <div>
                <p className="display text-2xl text-royal-deep">Worship from our family of churches</p>
                <p className="pt-2 text-ink/70">
                  We do not hold a Sunday service of our own. We stream worship services from the
                  many churches under our leadership and covering every Sunday on the HOPE Covenant
                  Media Marketing Ministry Facebook page.{" "}
                  <a
                    href="https://www.facebook.com/share/g/1F8Fi1zxpn/?mibextid=wwXIfr"
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-gold underline-offset-4"
                  >
                    Watch on Facebook Live
                  </a>
                  .
                </p>
              </div>
            </li>

            {running.map((e) => (
              <li key={e.id} className="flex flex-col gap-2 border-t border-royal/15 py-6 sm:flex-row sm:gap-10">
                <p className="time shrink-0 font-semibold text-royal sm:w-56">{e.when}</p>
                <div>
                  <p className="display text-2xl leading-snug text-royal-deep">{e.title}</p>
                  <p className="pt-2 text-ink/70">{e.summary}</p>
                  {e.place && <p className="pt-2 font-semibold text-ink/80">{e.place}</p>}
                  {e.flyer && (
                    <Image
                      src={e.flyer.src}
                      alt={e.flyer.alt}
                      width={e.flyer.width}
                      height={e.flyer.height}
                      sizes="(min-width: 640px) 420px, 90vw"
                      className="mt-5 w-full max-w-[420px] rounded-sm border border-gold/60 shadow-[0_14px_30px_rgba(0,0,0,0.2)]"
                    />
                  )}
                  {e.kind !== "event" && (
                    <p className="pt-2">
                      <Link href="/teaching" className="underline decoration-gold underline-offset-4">
                        About the course
                      </Link>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream">
        <div
          className={`mx-auto grid max-w-5xl gap-10 px-5 py-16 md:py-20 ${church.showStreet ? "md:grid-cols-2" : ""}`}
        >
          <div>
            <p className="eyebrow text-gold-deep">Where to find us</p>
            {church.showStreet ? (
              <>
                <p className="display pt-5 text-3xl leading-tight text-royal-deep">
                  {church.streetNumber} {church.street}
                  <br />
                  {church.city}, {church.stateCode} {church.zip}
                </p>
                <p className="pt-5 leading-relaxed text-ink/75">
                  This is the fellowship’s address on the South Side. Before you set out, call ahead —
                  a small fellowship moves, and we would rather meet you at the door than have you
                  standing outside it.
                </p>
              </>
            ) : (
              <>
                <p className="display pt-5 text-3xl leading-tight text-royal-deep">
                  The South Side of {church.city}
                </p>
                <p className="max-w-2xl pt-5 leading-relaxed text-ink/75">
                  Call or write before you come and we will tell you exactly where we are meeting —
                  we would rather meet you at the door than have you looking for it.
                </p>
              </>
            )}
            <p className="time pt-5 text-lg">
              <Phone className="font-semibold text-royal underline decoration-gold underline-offset-4" />
            </p>
            <div className="flex flex-wrap gap-3 pt-8">
              {church.showStreet && (
                <a href={church.mapsUrl} target="_blank" rel="noreferrer" className="btn-royal">
                  Directions
                </a>
              )}
              <Link href="/contact" className="btn-royal">
                Write to us
              </Link>
            </div>
          </div>
          {church.showStreet && (
            <div className="overflow-hidden rounded-sm border border-royal/20">
              <iframe
                src={embed}
                title={`Map to ${church.name}`}
                className="h-[340px] w-full md:h-full"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
        </div>
      </section>

      <section className="royal-field-flat text-white">
        <div className="mx-auto max-w-5xl px-5 py-16 md:py-20" data-reveal>
          <p className="eyebrow text-gold-light/85">What to expect</p>
          <div className="max-w-4xl pt-8">
            <h2 className="display text-3xl leading-tight sm:text-4xl">
              HOPE Covenant Kingdom Fellowship International
            </h2>
            <p className="time pt-3 text-sm font-semibold uppercase tracking-[0.18em] text-gold-light sm:text-base">
              Family of Churches · Chicago, Illinois · USA
            </p>
            <p className="max-w-3xl pt-7 text-lg leading-relaxed text-white/85">
              Hope Covenant Kingdom Fellowship extends a formal invitation to Pastors, Bishops,
              Apostles, and ministry leaders seeking Apostolic and Episcopal Covering, spiritual
              order, mentorship, and accountable leadership alignment.
            </p>
            <h3 className="eyebrow pt-10 text-gold-light/85">We provide</h3>
            <ul className="grid gap-x-10 gap-y-4 pt-5 text-lg text-white/90 sm:grid-cols-2">
              {[
                "Apostolic Covering",
                "Episcopal Order & Protocol",
                "Leadership Development",
                "Licensing & Ordination",
                "Consecration & Apostolic Affirmation",
                "Ministry Mentorship",
                "Church Leadership Support",
              ].map((item) => (
                <li key={item} className="border-t border-white/20 pt-4">
                  {item}
                </li>
              ))}
            </ul>
            <p className="pt-10 font-semibold leading-relaxed text-white">
              Bishop Mikal D. Boddie, D.Div.
              <br />
              <span className="font-normal text-white/75">Establishmentarian and Presiding Prelate</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
