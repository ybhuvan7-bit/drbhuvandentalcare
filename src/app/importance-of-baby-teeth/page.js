
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Importance of Baby Teeth | Children's Dental Care in Hyderabad",
  description:
    "Discover why baby teeth matter for chewing, speech and permanent tooth development. Learn milk teeth care tips and when your child should visit a dentist in Hyderabad.",
  alternates: {
    canonical:
      "https://www.drbhuvandentalcare.com/importance-of-baby-teeth",
  },
  openGraph: {
    title: "Why Are Baby Teeth Important? | Dr. Bhuvan's Dental",
    description:
      "A parent's guide to baby teeth, childhood dental care and healthy smiles.",
    url: "https://www.drbhuvandentalcare.com/importance-of-baby-teeth",
    siteName: "Dr. Bhuvan's Dental Laser & Implant Centre",
    type: "article",
  },
};

const phone = "+918074528763";

const whatsapp =
  "https://wa.me/918074528763?text=" +
  encodeURIComponent(
    "Hello, I would like to enquire about a dental check-up for my child."
  );

const clinicAddress =
  "Ganapati Complex, Navodaya Colony Road, Sri Krishna Nagar, Yousufguda-Ameerpet, Hyderabad, Telangana 500073, India";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "Dr. Bhuvan's Dental Laser & Implant Centre, Ganapati Complex, Navodaya Colony Road, Hyderabad"
  );

const mapEmbed =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(
    "Dr. Bhuvan's Dental Laser & Implant Centre, Ganapati Complex, Navodaya Colony Road, Hyderabad"
  ) +
  "&output=embed";

const sections = [
  { id: "understanding", label: "Understanding Baby Teeth" },
  { id: "importance", label: "Why Baby Teeth Matter" },
  { id: "early-loss", label: "Early Tooth Loss" },
  { id: "care", label: "Daily Care Routine" },
  { id: "first-visit", label: "First Dental Visit" },
  { id: "faq", label: "Frequently Asked Questions" },
  { id: "location", label: "Clinic Location" },
];

const importance = [
  {
    number: "01",
    icon: "🥕",
    title: "Chewing and Nutrition",
    text: "Baby teeth help children bite and chew different foods as they grow. Healthy teeth make eating more comfortable and support good nutritional habits.",
  },
  {
    number: "02",
    icon: "💬",
    title: "Speech Development",
    text: "Teeth work together with the tongue and lips to produce many speech sounds. Healthy primary teeth support the development of clear speech.",
  },
  {
    number: "03",
    icon: "🦷",
    title: "Space for Permanent Teeth",
    text: "Baby teeth help maintain the space needed for permanent teeth. Losing a baby tooth too early may allow neighbouring teeth to move into that space.",
  },
  {
    number: "04",
    icon: "🌱",
    title: "Guiding Permanent Teeth",
    text: "Primary teeth help guide developing permanent teeth as they erupt. Early tooth loss may affect the available space and alignment.",
  },
  {
    number: "05",
    icon: "😊",
    title: "Smile and Confidence",
    text: "Healthy baby teeth help children smile, interact and feel comfortable about their appearance. Dental pain or visible decay can affect everyday activities.",
  },
];

const careTips = [
  {
    title: "Begin Cleaning Early",
    text: "Clean your baby's gums gently even before the first tooth appears. Once teeth erupt, use an age-appropriate soft toothbrush.",
  },
  {
    title: "Use Fluoride Toothpaste",
    text: "For children under 3 years, use a smear or rice-grain-sized amount of fluoride toothpaste. From 3 to 6 years, use a pea-sized amount, with adult supervision.",
  },
  {
    title: "Limit Frequent Sugary Snacks",
    text: "Reduce frequent exposure to sugary foods and drinks. Avoid putting a baby to bed with a bottle containing milk, formula or juice.",
  },
  {
    title: "Encourage Regular Dental Visits",
    text: "Arrange the first dental visit when the first tooth appears or no later than the child's first birthday. Follow the dentist's advice for future check-ups.",
  },
  {
    title: "Do Not Ignore Dental Pain",
    text: "Toothache, swelling, visible cavities or difficulty eating should be assessed by a dentist rather than left untreated.",
  },
];

const faqs = [
  [
    "Why are baby teeth important if they eventually fall out?",
    "Baby teeth are important for chewing, speech development, appearance and maintaining space for permanent teeth. They need care even though they are temporary.",
  ],
  [
    "How many baby teeth does a child have?",
    "Children usually develop 20 primary teeth: 10 in the upper jaw and 10 in the lower jaw.",
  ],
  [
    "At what age do baby teeth start appearing?",
    "The first baby teeth commonly begin erupting at around 6 months, although timing varies from child to child. Most children have all 20 primary teeth by around 3 years.",
  ],
  [
    "When should my baby first visit a dentist?",
    "The first dental visit is recommended when the first tooth appears or no later than the first birthday.",
  ],
  [
    "Can cavities develop in baby teeth?",
    "Yes. Baby teeth can develop dental decay. Early assessment is important because untreated decay may cause pain, infection and difficulty eating.",
  ],
  [
    "What happens if a baby tooth is lost too early?",
    "Early loss of a baby tooth may cause neighbouring teeth to move into the space. Depending on the tooth and the child's development, a dentist may assess whether space maintenance is needed.",
  ],
  [
    "Should baby teeth be brushed every day?",
    "Yes. Brush twice daily using an age-appropriate soft toothbrush and fluoride toothpaste in the recommended amount. Parents should supervise and help young children brush.",
  ],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.drbhuvandentalcare.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Importance of Baby Teeth",
      item: "https://www.drbhuvandentalcare.com/importance-of-baby-teeth",
    },
  ],
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[.23em] text-orange-700">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#211a16] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 leading-8 text-slate-600">{description}</p>
      )}
    </div>
  );
}

function ArticleImage({ src, alt, priority = false }) {
  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm">
      <Image
        src={src}
        alt={alt}
        width={1536}
        height={1024}
        priority={priority}
        sizes="(max-width: 768px) 100vw, 90vw"
        className="h-auto w-full object-contain"
      />
    </div>
  );
}

export default function ImportanceOfBabyTeethPage() {
  return (
    <main className="overflow-hidden bg-[#fbf8f3] pb-20 text-[#27221e] md:pb-0">

      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_80%_10%,rgba(225,126,65,.22),transparent_35%),linear-gradient(135deg,#f2dfcd_0%,#f8ece0_55%,#efd5bd_100%)]">
        <div className="mx-auto max-w-[1320px] px-5 pb-16 pt-8 sm:px-8 lg:pb-24">

          <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
            <Link href="/" className="hover:text-orange-700">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span aria-current="page">Importance of Baby Teeth</span>
          </nav>

          <div className="grid items-center gap-12 pt-12 lg:grid-cols-[1.05fr_.95fr] lg:pt-16">

            <div>
              <span className="inline-flex rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-[11px] font-bold tracking-[.18em] text-orange-800 shadow-sm">
                A GUIDE FOR PARENTS
              </span>

              <h1 className="mt-7 font-serif text-[2.7rem] font-medium leading-[1.08] tracking-tight text-[#211a16] sm:text-6xl">
                Why Are Baby Teeth Important?
                <span className="mt-2 block text-orange-700">
                  More Than Just Temporary Teeth!
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-700 sm:text-lg">
                Baby teeth may eventually fall out, but their role in your
                child's growth is significant. From chewing and speech to
                maintaining space for permanent teeth, healthy milk teeth
                deserve proper care from the very beginning.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#importance"
                  className="rounded-full bg-[#e85b16] px-8 py-4 text-center text-sm font-semibold text-white shadow-lg transition hover:bg-orange-700"
                >
                  Discover Why They Matter →
                </a>

                <a
                  href={`tel:${phone}`}
                  className="rounded-full border border-[#ded8d1] bg-white px-8 py-4 text-center text-sm font-semibold text-slate-800 transition hover:border-orange-300"
                >
                  Call 80745 28763
                </a>
              </div>

              <p className="mt-7 text-sm text-slate-600">
                Dental health education for parents in Hyderabad and nearby areas.
              </p>
            </div>

            <div className="relative">
              <ArticleImage
                src="/images/baby-teeth-hero.png"
                alt="Mother and child sharing a happy moment while learning about children's dental health"
                priority
              />
              <div className="absolute bottom-4 left-4 rounded-xl border border-white/70 bg-white/90 px-4 py-3 shadow-lg backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
                  Little teeth
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  Big responsibilities.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TABLE OF CONTENTS */}
      <section className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8">
        <div className="rounded-3xl border border-orange-100 bg-white p-7 shadow-sm md:p-9">
          <p className="text-xs font-bold uppercase tracking-[.23em] text-orange-700">
            Explore this guide
          </p>

          <h2 className="mt-3 font-serif text-2xl text-slate-950">
            In This Article
          </h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-center gap-3 rounded-xl border border-orange-100 bg-[#fffdf9] p-4 transition hover:border-orange-300 hover:bg-orange-50"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-800">
                  0{index + 1}
                </span>
                <span className="text-sm font-semibold text-slate-800 group-hover:text-orange-700">
                  {item.label}
                </span>
                <span className="ml-auto text-orange-600">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        id="understanding"
        className="scroll-mt-24 bg-white py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">

          <div>
            <SectionHeading
              eyebrow="Understanding milk teeth"
              title="Baby Teeth Are Temporary. Their Importance Is Not."
              description="Baby teeth, also known as primary teeth or milk teeth, are the first set of teeth that develop during childhood. Although they are gradually replaced by permanent teeth, they play important roles throughout a child's early years."
            />

            <div className="mt-7 rounded-3xl border border-orange-100 bg-[#fffdf9] p-7">
              <p className="leading-8 text-slate-600">
                Most children develop 20 primary teeth. The first teeth
                usually begin to appear at around six months of age, and
                the full set commonly erupts by around three years.
                The exact timing differs between children.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                These teeth help children eat, speak and maintain the
                space needed for their developing permanent teeth.
              </p>
            </div>
          </div>

          <ArticleImage
            src="/images/baby-teeth-infographic.png"
            alt="Educational infographic showing 20 baby teeth, upper and lower jaws, types of primary teeth and their eruption timeline"
          />

        </div>
      </section>

      {/* IMPORTANCE OF BABY TEETH */}
      <section
        id="importance"
        className="scroll-mt-24 bg-[#fbf8f3] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">

          <SectionHeading
            eyebrow="Why baby teeth matter"
            title="5 Important Roles of Your Child's Baby Teeth"
            description="Healthy primary teeth contribute to everyday comfort, development and the transition towards permanent teeth."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {importance.map((item) => (
              <article
                key={item.number}
                className="rounded-3xl border border-orange-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{item.icon}</span>
                  <span className="text-xs font-bold tracking-widest text-orange-600">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-8 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* EARLY TOOTH LOSS */}
      <section
        id="early-loss"
        className="scroll-mt-24 bg-[#211a16] py-20 text-white lg:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">

          <div className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">

            <div>
              <p className="text-xs font-bold uppercase tracking-[.23em] text-orange-400">
                Don't ignore early tooth loss
              </p>

              <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">
                What Happens If Baby Teeth Are Lost Too Early?
              </h2>

              <p className="mt-6 leading-8 text-slate-300">
                When a baby tooth is lost earlier than expected because
                of decay, infection or injury, neighbouring teeth may
                drift towards the empty space. This can reduce the space
                available for the permanent tooth.
              </p>

              <p className="mt-4 leading-8 text-slate-300">
                Depending on the child's age, the tooth lost and the
                developing bite, a dentist may assess whether a space
                maintainer or another treatment approach is appropriate.
              </p>
            </div>

            <ArticleImage
              src="/images/early-baby-tooth-loss.png"
              alt="Dental illustration comparing maintained baby teeth with premature tooth loss and possible space changes"
            />

          </div>

          <div className="mt-12 rounded-3xl border border-orange-400/20 bg-white/5 p-8">
            <h3 className="text-xl font-bold text-orange-300">
              Signs Parents Should Not Overlook
            </h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Visible brown or black spots on teeth",
                "Toothache or sensitivity while eating",
                "Swelling around the gums",
                "Difficulty chewing food",
                "A baby tooth becoming loose much earlier than expected",
                "A broken or injured tooth",
              ].map((item) => (
                <div key={item} className="flex gap-3 text-sm leading-7 text-slate-200">
                  <span className="text-orange-400">●</span>
                  {item}
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs leading-6 text-slate-400">
              Early clinical assessment helps determine the cause and appropriate treatment.
            </p>
          </div>

        </div>
      </section>

      {/* DAILY CARE */}
      <section
        id="care"
        className="scroll-mt-24 bg-[#f5eadc] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">

          <SectionHeading
            eyebrow="A parent's guide"
            title="How Can You Take Care of Your Child's Baby Teeth?"
            description="Simple daily habits can help protect your child's teeth and establish a positive approach to oral health."
          />

          <div className="mt-10">
            <ArticleImage
              src="/images/baby-teeth-care-routine.png"
              alt="Daily baby teeth care infographic showing brushing, healthy food choices, limiting sugar, water and regular dental visits"
            />
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {careTips.map((item, index) => (
              <article
                key={item.title}
                className="rounded-3xl bg-white p-7 shadow-sm"
              >
                <span className="text-sm font-bold text-orange-600">
                  0{index + 1}
                </span>

                <h3 className="mt-4 text-xl font-bold text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-8 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-orange-200 bg-white p-6">
            <p className="font-bold text-slate-950">
              A Note About Toothpaste
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Use fluoride toothpaste in an age-appropriate amount.
              Parents should brush or supervise brushing to help children
              avoid swallowing toothpaste.
            </p>
          </div>

        </div>
      </section>

      {/* FIRST DENTAL VISIT */}
      <section
        id="first-visit"
        className="scroll-mt-24 bg-white py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">

          <SectionHeading
            eyebrow="The first dental visit"
            title="When Should Your Baby First Visit a Dentist?"
            description="An early dental visit helps parents understand their child's oral health and preventive care needs."
          />

          <div className="mt-10">
            <ArticleImage
              src="/images/baby-first-dental-visit.png"
              alt="Illustration explaining a child's first dental visit by age one, benefits of early dental care and Dr. Bhuvanesh's guidance"
            />
          </div>

          <div className="mt-12 grid items-center gap-10 rounded-3xl border border-orange-100 bg-[#fffaf4] p-7 shadow-sm md:grid-cols-[220px_1fr] md:p-10">

            <div className="mx-auto w-full max-w-[220px] overflow-hidden rounded-2xl border-4 border-white shadow-lg">
              <Image
                src="/images/doctor.webp"
                alt="Dr. Bhuvanesh Yanamala, BDS, MDS Periodontics"
                width={600}
                height={800}
                sizes="220px"
                className="h-auto w-full object-cover"
              />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[.23em] text-orange-700">
                A Note from the Doctor
              </p>

              <h3 className="mt-4 font-serif text-3xl text-slate-950">
                Dr. Bhuvanesh Yanamala
              </h3>

              <p className="mt-2 text-sm font-semibold text-orange-800">
                BDS, MDS (Periodontics) | Implantologist
              </p>

              <blockquote className="mt-6 border-l-4 border-orange-500 pl-5 text-lg leading-8 text-slate-700">
                "Baby teeth play an important role in your child's overall
                health, nutrition and development. Timely dental visits
                help identify potential problems early and support
                healthy oral care habits."
              </blockquote>

              <p className="mt-5 text-sm leading-7 text-slate-600">
                The American Academy of Pediatric Dentistry recommends
                that a child's first dental examination take place when
                the first tooth appears or no later than the first birthday.
              </p>

              <p className="mt-4 text-xs leading-6 text-slate-500">
                Educational information. Individual dental care
                recommendations depend on a child's clinical assessment.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 bg-[#fbf8f3] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">

          <SectionHeading
            eyebrow="Parent questions"
            title="Frequently Asked Questions About Baby Teeth"
            description="Answers to common questions parents have about milk teeth and children's oral health."
          />

          <div className="mt-10 space-y-4">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-2xl border border-orange-100 bg-white p-5 transition open:bg-orange-50/50"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                  {question}
                  <span className="text-xl text-orange-700 transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-8 text-slate-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>

        </div>
      </section>

      {/* LOCATION & DIRECTIONS */}
      <section
        id="location"
        className="scroll-mt-24 bg-[#f3eee7] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <p className="text-xs font-bold uppercase tracking-[.23em] text-orange-700">
                Visit Our Clinic
              </p>

              <h2 className="mt-5 font-serif text-3xl leading-tight text-slate-950 sm:text-4xl">
                Find Us in Yousufguda – Ameerpet, Hyderabad
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Planning a dental consultation for your child?
                Visit Dr. Bhuvan's Dental Laser & Implant Centre.
                Our clinic is conveniently located for families from
                Ameerpet, Yousufguda and nearby areas.
              </p>

              <div className="mt-8 rounded-3xl border border-orange-100 bg-white p-7 shadow-sm">

                <h3 className="text-lg font-bold text-slate-950">
                  Dr. Bhuvan's Dental Laser & Implant Centre
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {clinicAddress}
                </p>

                <p className="mt-4 text-sm text-slate-700">
                  <strong>Phone:</strong>{" "}
                  <a
                    href={`tel:${phone}`}
                    className="text-orange-700 hover:underline"
                  >
                    80745 28763
                  </a>
                </p>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  <strong>Clinic Hours:</strong>
                  <br />
                  Monday–Saturday: 10 AM–2 PM and 4 PM–9 PM
                  <br />
                  Sunday: 10 AM–2 PM
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-orange-600 px-7 py-4 text-center text-sm font-semibold text-white shadow-lg transition hover:bg-orange-700"
                  >
                    Get Directions →
                  </a>

                  <a
                    href={`tel:${phone}`}
                    className="rounded-full border border-orange-300 px-7 py-4 text-center text-sm font-semibold text-orange-800 transition hover:bg-orange-50"
                  >
                    Call Clinic
                  </a>
                </div>

              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border-[7px] border-white bg-white shadow-xl">
              <iframe
                title="Dr. Bhuvan's Dental Laser and Implant Centre location in Hyderabad"
                src={mapEmbed}
                width="100%"
                height="430"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#211a16] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1100px] px-5 text-center sm:px-8">

          <p className="text-xs font-bold uppercase tracking-[.23em] text-orange-400">
            Dr. Bhuvan's Dental Laser & Implant Centre
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">
            Give Your Child's Smile the Care It Deserves.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Have concerns about your child's baby teeth, tooth decay,
            dental pain or oral hygiene? Contact our clinic to enquire
            about a dental consultation and assessment in Hyderabad.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-orange-600 px-8 py-4 text-center text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              Enquire on WhatsApp →
            </a>

            <a
              href={`tel:${phone}`}
              className="rounded-full border border-white/30 px-8 py-4 text-center text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Call 80745 28763
            </a>

            <Link
              href="/contact-us"
              className="rounded-full border border-white/30 px-8 py-4 text-center text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </section>

      {/* INTERNAL LINKS */}
      <section className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8">
        <h2 className="font-serif text-2xl text-slate-950">
          Explore More Dental Care Information
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/dental-clinic-ameerpet"
            className="rounded-full border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-orange-800 hover:bg-orange-50"
          >
            Dental Clinic in Ameerpet
          </Link>

          <Link
            href="/dental-clinic-yousufguda"
            className="rounded-full border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-orange-800 hover:bg-orange-50"
          >
            Dental Clinic in Yousufguda
          </Link>

          <Link
            href="/contact-us"
            className="rounded-full border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-orange-800 hover:bg-orange-50"
          >
            Contact Our Clinic
          </Link>
        </div>
      </section>

      {/* MOBILE CALL + WHATSAPP BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex gap-3 border-t border-orange-100 bg-white/95 p-3 shadow-[0_-5px_20px_rgba(0,0,0,.08)] backdrop-blur-md md:hidden">

        <a
          href={`tel:${phone}`}
          className="flex flex-1 items-center justify-center rounded-xl border border-orange-300 bg-white px-3 py-3 text-sm font-bold text-orange-800"
        >
          ☎ Call Clinic
        </a>

        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center rounded-xl bg-green-600 px-3 py-3 text-sm font-bold text-white"
        >
          WhatsApp
        </a>

      </div>

    </main>
  );
}
