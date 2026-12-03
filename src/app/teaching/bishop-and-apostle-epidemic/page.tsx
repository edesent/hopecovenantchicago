import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "The Bishop and Apostle Epidemic",
  description:
    "A biblical examination of title inflation in African American and African church culture by Bishop Mikal D. Boddie, D.Div.",
};

const qualifications = [
  "Spiritual maturity",
  "Elder status",
  "Proven character",
  "Sound doctrine",
  "Formal training",
  "Testing",
  "Consecration",
  "Recognition by other mature leaders",
  "Accountability",
];

const elderQualities = [
  "Spiritually mature",
  "Wise",
  "Established",
  "Respected",
  "Knowledgeable in Scripture",
  "Proven in life",
];

const bishopQualities = [
  "Experienced",
  "Learned",
  "Proven",
  "Stable",
  "Wise",
  "Doctrinally sound",
];

const vettingQuestions = [
  "Is this person’s doctrine sound?",
  "Is their family life in order?",
  "Do they demonstrate humility?",
  "Can they teach Scripture accurately?",
  "Do they possess wisdom?",
  "Are they accountable?",
  "Do other mature ministers recognize their calling?",
];

const realBishop = [
  "Integrity",
  "Self-control",
  "Sound doctrine",
  "Humility",
  "Family leadership",
  "Good reputation",
  "Spiritual maturity",
];

const realApostle = [
  "Church planting",
  "Disciple making",
  "Spiritual fatherhood",
  "Sound doctrine",
  "Kingdom expansion",
  "Servant leadership",
];

const paulsCredentials = [
  "Churches planted",
  "Souls converted",
  "Disciples raised",
  "Suffering endured",
  "Doctrine established",
];

const biblicalModel = [
  "Calling",
  "Character",
  "Competence",
  "Maturity",
  "Accountability",
  "Recognition",
  "Consecration",
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2 pt-5 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-ink/85">
          <span className="mt-[0.68em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-gold/35 pt-10 first:border-t-0 first:pt-0">
      <h2 className="display text-[clamp(1.6rem,4vw,2.35rem)] leading-tight text-royal-deep">{title}</h2>
      <div className="space-y-5 pt-5 text-[1.02rem] leading-8 text-ink/85">{children}</div>
    </section>
  );
}

export default function BishopAndApostleEpidemic() {
  return (
    <>
      <PageHero
        eyebrow="A biblical examination"
        title="The Bishop and Apostle Epidemic"
        portrait={{
          src: "/photos/bishop-study.png",
          width: 427,
          height: 640,
          cutout: false,
          alt: "Bishop Mikal D. Boddie, D.Div., in his study",
        }}
      >
        <p className="max-w-3xl pt-7 text-lg leading-relaxed text-white/85">
          Title inflation in African American and African church culture
        </p>
        <p className="seal-type pt-6 text-sm tracking-[0.08em] text-gold-light">
          Bishop Mikal D. Boddie, D.Div.
        </p>
      </PageHero>

      <article className="bg-paper">
        <div className="mx-auto max-w-3xl space-y-12 px-5 py-16 md:py-24">
          <Section title="Introduction">
            <p>
              One of the most discussed and controversial developments within portions of modern African American and African Christianity is the extraordinary increase in people carrying the titles of Bishop, Apostle, Archbishop, Chief Apostle, Senior Apostle, Prophet, and other high ecclesiastical offices.
            </p>
            <blockquote className="border-l-4 border-gold bg-cream px-6 py-5 display text-2xl leading-snug text-royal-deep">
              “There are more Bishops and Apostles than there are Church members.”
            </blockquote>
            <p>
              While this statement is an exaggeration for effect, it reflects a genuine concern shared by many Pastors, theologians, Elders, and lay members throughout the Church.
            </p>
            <p>
              The concern is not that Bishops and Apostles exist. The concern is that in many cases these titles appear to be assumed without the biblical process of:
            </p>
            <List items={qualifications} />
            <p>
              As a result, many sincere Christians believe the Church is experiencing what could be called ecclesiastical title inflation, where titles have multiplied faster than the qualifications required to hold them. To understand why this has happened, we must begin with Scripture.
            </p>
          </Section>

          <Section title="The Biblical Foundation: Leadership Was Never Self-Appointed">
            <p>
              Throughout Scripture, leadership was never primarily about titles. It was about calling, character, wisdom, service, and proven faithfulness.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-cream p-5">
                <p className="eyebrow text-gold-deep">The biblical pattern</p>
                <p className="display pt-3 text-xl text-royal-deep">Calling → Testing → Recognition → Consecration → Service</p>
              </div>
              <div className="bg-cream p-5">
                <p className="eyebrow text-gold-deep">What we increasingly see</p>
                <p className="display pt-3 text-xl text-royal-deep">Aspiration → Self-Appointment → Title</p>
              </div>
            </div>
            <p>This reversal creates significant problems.</p>
            <p>
              In the Bible, Leaders did not announce themselves. They were recognized by others after their gifts, character, and ministry had already been proven.
            </p>
            <p>
              Moses was called by God. Joshua was affirmed by Moses and Israel. David was anointed long before he became king. The Apostles were chosen by Christ. Paul’s ministry was recognized by established leaders. Timothy received public affirmation through the laying on of hands. Even Jesus Himself waited until the proper time before entering public ministry.
            </p>
            <p className="font-semibold text-royal-deep">The biblical model was always recognition before elevation.</p>
          </Section>

          <Section title="Apostles and Bishops Were Never Intended to Be Young Novices">
            <p>
              One of the greatest departures from biblical practice is the growing tendency for relatively inexperienced ministers to assume apostolic and episcopal titles. The New Testament repeatedly warns against this.
            </p>
            <blockquote className="border-l-4 border-gold bg-cream px-6 py-5">
              <p className="display text-xl leading-snug text-royal-deep">
                “Not a novice, lest being lifted up with pride he fall into the condemnation of the devil.”
              </p>
              <cite className="time mt-3 block text-sm not-italic text-ink/60">1 Timothy 3:6</cite>
            </blockquote>
            <p>
              This warning is profound. Paul understood that authority given to immature people can become spiritually dangerous. A novice may possess enthusiasm. A novice may possess gifts. A novice may possess charisma. But gifts do not automatically equal maturity.
            </p>
            <p>Scripture presents Bishops and Overseers as seasoned Leaders whose lives have been examined over time. Historically, Bishops were elder statesmen of the faith. They were:</p>
            <List items={bishopQualities} />
            <p>They were not spiritual celebrities. They were spiritual fathers.</p>
            <p>
              Likewise, Apostles were not young ministers seeking promotion. They were men whose ministries had already produced fruit, Churches, disciples, and doctrinal stability. The biblical Apostle was not identified by his title. He was identified by his sacrifice.
            </p>
          </Section>

          <Section title="The Meaning of ‘Elder’">
            <p>
              An often-overlooked reality is that Church government in the New Testament was built around the concept of Elders. The very language suggests maturity.
            </p>
            <p>An Elder was expected to be:</p>
            <List items={elderQualities} />
            <p>
              The office itself implies experience. Historically, one would rarely expect a young, untested believer to assume governance over Churches and Ministers.
            </p>
            <p>Yet today it is not uncommon to find:</p>
            <List items={["Thirty-year-old Bishops", "Twenty-something apostles", "Newly consecrated Archbishops", "Self-appointed Presiding Prelates"]} />
            <p>
              This would have been difficult for the early Church to comprehend. Biblical leadership was based upon proven maturity, not ministerial ambition.
            </p>
          </Section>

          <Section title="The Lost Art of Vetting">
            <p>Another major issue is the disappearance of serious vetting. Historically, becoming a Bishop involved years of observation and examination.</p>
            <p>Questions were asked:</p>
            <List items={vettingQuestions} />
            <p>Today, many of these safeguards have disappeared. In some cases:</p>
            <ol className="space-y-2 pl-5">
              <li>A person starts a Church.</li>
              <li>Creates a Fellowship.</li>
              <li>Obtains a robe and a collar.</li>
              <li>Receives a title.</li>
              <li>Becomes an Apostle or Bishop.</li>
            </ol>
            <p>
              The process can occur with little formal examination. This is one of the criticisms frequently raised by respected Church Leaders throughout both Africa and the African American Church world.
            </p>
          </Section>

          <Section title="The Rise of Self-Proclaimed Apostles and Bishops">
            <p>
              Perhaps the greatest concern is self-appointment. A genuine biblical calling certainly originates with God. However, throughout Scripture, divine calling was confirmed by community recognition. No one simply declared themselves an Apostle and expected unquestioned acceptance.
            </p>
            <p>Yet in many modern Church environments:</p>
            <List items={["Titles are self-assumed.", "Accountability is optional.", "Recognition comes after the title rather than before it."]} />
            <p>
              In some circles, Ministers elevate themselves from Pastor → Bishop → Archbishop → Apostle → Chief Apostle with no significant change in ministry function.
            </p>
            <p>The title becomes disconnected from biblical responsibility. What remains is the appearance of authority rather than the substance of authority.</p>
          </Section>

          <Section title="Why This Phenomenon Is Especially Visible in African American and African Contexts">
            <h3 className="display text-2xl text-royal-deep">1. Independent Church Structures</h3>
            <p>
              Many Churches operate independently. Without denominational oversight, standards differ greatly, credentials vary greatly, and accountability becomes inconsistent. Anyone can potentially establish a ministry and create their own hierarchy.
            </p>
            <h3 className="display pt-3 text-2xl text-royal-deep">2. Pentecostal and Charismatic Influence</h3>
            <p>
              Pentecostalism emphasizes spiritual gifts, divine calling, personal revelation, and supernatural empowerment. These emphases are not inherently wrong. However, in some environments gifting becomes confused with qualification.
            </p>
            <p>
              A person may preach effectively, prophesy accurately, and lead dynamically, yet still lack the maturity required for apostolic or episcopal office. The New Testament distinguishes between gifts and governance. Modern culture often blurs the distinction.
            </p>
            <h3 className="display pt-3 text-2xl text-royal-deep">3. Cultural Respect for Titles</h3>
            <p>
              Both African and African American communities often place high value on honoring spiritual leadership. Titles communicate respect, honor, achievement, and influence. As a result, there can be pressure toward title elevation.
            </p>
            <p>
              A Pastor becomes a Bishop. A Bishop becomes an Archbishop. An Archbishop becomes an Apostle. An Apostle becomes a Chief Apostle. The cycle continues. Unfortunately, bigger titles do not necessarily produce greater spiritual authority.
            </p>
            <h3 className="display pt-3 text-2xl text-royal-deep">4. Celebrity Ministry Culture</h3>
            <p>
              Social media has accelerated the problem. Modern ministry often rewards visibility, branding, platforms, conferences, and online followers. Biblical leadership rewarded faithfulness, sacrifice, service, and character. Those are not always the same thing.
            </p>
            <p>The Apostle Paul would likely be considered unsuccessful by modern celebrity standards. Yet he remains one of the greatest Christian leaders in history.</p>
          </Section>

          <Section title="The Consequences of Title Inflation">
            <p className="display text-2xl leading-snug text-royal-deep">
              When everyone becomes a Bishop, Bishop stops meaning Bishop. When everyone becomes an Apostle, Apostle stops meaning Apostle.
            </p>
            <p>The office becomes diluted. The consequences can be severe.</p>
            <h3 className="display text-2xl text-royal-deep">Doctrinal Confusion</h3>
            <p>Leaders who have not been adequately trained often struggle to handle Scripture accurately. This can lead to false teaching, speculation, heresy, and manipulation of biblical texts.</p>
            <h3 className="display pt-3 text-2xl text-royal-deep">Lack of Accountability</h3>
            <p>
              When every Leader is the highest authority in their own organization, an obvious question emerges: Who corrects them? Who disciplines them? Who removes them if necessary? The New Testament assumes accountability structures. Many modern ministries eliminate them.
            </p>
            <h3 className="display pt-3 text-2xl text-royal-deep">Spiritual Abuse</h3>
            <p>One of the most dangerous outcomes occurs when titles are used as shields against correction. Statements such as:</p>
            <List items={["‘Don’t touch God’s anointed.’", "‘Don’t question the Apostle.’", "‘God speaks directly through me.’"]} />
            <p>can create environments ripe for abuse. Healthy biblical leadership welcomes accountability. False authority fears it.</p>
          </Section>

          <Section title="What a Real Bishop Looks Like">
            <p>According to Paul, a Bishop is known primarily by character.</p>
            <p className="display text-2xl leading-snug text-royal-deep">Not robes and collars. Not rings. Not chains. Not titles. Not ceremonies. But character.</p>
            <p>The qualifications focus on:</p>
            <List items={realBishop} />
            <p>A Bishop is not first a ruler. He is first a servant.</p>
          </Section>

          <Section title="What a Real Apostle Looks Like">
            <p>A genuine apostolic ministry demonstrates:</p>
            <List items={realApostle} />
            <p>The Apostle Paul’s credentials were not titles. His credentials were:</p>
            <List items={paulsCredentials} />
            <p>Modern culture often associates apostleship with prestige. The New Testament associates apostleship with sacrifice.</p>
          </Section>

          <Section title="The Apostolic Truth">
            <p className="display text-2xl leading-snug text-royal-deep">God calls Leaders, but the Church confirms Leaders.</p>
            <p>Scripture never presents significant spiritual authority as a matter of self-promotion.</p>
            <p>The biblical model requires:</p>
            <List items={biblicalModel} />
            <p>Before there is elevation.</p>
            <p>
              The crisis facing parts of the modern Church is not that there are too many servants. The crisis is that there are often too many titles attached to too little testing.
            </p>
            <p>
              A title may be obtained in a day. A robe and a collar may be purchased in a week. A consecration service may take an afternoon. But true apostolic and episcopal authority is proven over years, sometimes decades, of faithful service, sound doctrine, humility, sacrifice, and spiritual fruit.
            </p>
            <blockquote className="border-l-4 border-gold bg-cream px-6 py-6 display text-xl leading-relaxed text-royal-deep">
              “Before we call you Apostle or Bishop, who have you served, what have you built, what doctrine have you taught, what suffering have you endured, and what mature leaders affirm your ministry?”
            </blockquote>
            <p>That question remains just as relevant today as it was two thousand years ago.</p>
          </Section>

          <footer className="border-t-2 border-gold pt-8 text-center">
            <p className="display text-2xl text-royal-deep">✠ Bishop Mikal D. Boddie, D.Div.</p>
            <p className="pt-2 text-ink/70">Establishmentarian and Presiding Prelate</p>
            <p className="pt-6 text-ink/80">Dr. Faith K. Washington<br />Administrative Assistant</p>
            <p className="pt-5 text-ink/80">Sharnay J. Taylor<br />International Executive Secretary</p>
            <p className="seal-type pt-7 text-sm leading-7 tracking-[0.08em] text-royal-deep">
              Hope Covenant Kingdom Fellowship International<br />Family of Churches
            </p>
            <p className="display pt-7 text-lg italic leading-8 text-gold-deep">
              “Excellence is our commitment.<br />Integrity is our standard.<br />The Kingdom is our assignment”
            </p>
            <p className="pt-9">
              <Link href="/teaching" className="btn-royal">More teaching</Link>
            </p>
          </footer>
        </div>
      </article>
    </>
  );
}
