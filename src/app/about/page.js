
import Image from "next/image";
import Link from "next/link";

const expertise = [
  "Periodontal diagnosis and treatment planning",
  "Conventional and immediate dental implants",
  "Bone and soft tissue grafting",
  "Guided Bone Regeneration and Guided Tissue Regeneration",
  "Laser-assisted periodontal procedures",
  "Periodontal plastic and soft tissue surgery",
  "Implant-related disease management",
  "Anterior immediate implants and provisionalisation",
];

const education = [
  {
    year: "2020 – 2023",
    title: "Master of Dental Surgery (MDS)",
    subtitle: "Periodontics and Implantology",
    institution:
      "Government Dental College and Hospital, Vijayawada",
    detail:
      "Graduated with University 3rd Rank in the Department of Periodontics.",
  },
  {
    year: "2014 – 2019",
    title: "Bachelor of Dental Surgery (BDS)",
    subtitle: "Dental Surgery",
    institution:
      "Sree Sai Dental College and Research Institute, Srikakulam",
    detail: "Dr. N.T.R. University of Health Sciences, Andhra Pradesh.",
  },
];

const training = [
  {
    year: "January 2025",
    title: "Soft Tissue Masterclass Around Teeth and Implants",
    institution: "Tufts University",
    detail:
      "Advanced soft tissue augmentation techniques, including free gingival grafts, connective tissue grafts, tunnelling techniques and microsurgical suturing.",
  },
  {
    year: "March 2022",
    title: "Associate Fellowship in Laser Dentistry",
    institution: "World Clinical Laser Institute (USA)",
    detail:
      "Training in diode and Er,Cr:YSGG laser applications across periodontology, implantology and other dental disciplines.",
  },
];


const publications = [
  {
    title:
      "Rejuvenation of bone volume with CGF and i-PRF in intra-osseous defects.",
    journal: "Bioinformation. 2024;20(1):85–90.",
    doi: "10.6026/973206300200085",
    link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10859946/",
  },
  {
    title:
      "Efficacy of Concentrated Growth Factor on Soft and Hard Tissues around Dental Implants: A Case Report.",
    journal: "Medical Reports – Elsevier Publications, Volume 6, August 2024.",
    link: "https://www.sciencedirect.com/science/article/pii/S2949918624000615",
  },
  {
    title:
      "Custom vs Stock Healing Abutments on Peri-Implant Tissue Integrity in Immediate Implant: A Randomized Controlled Study.",
    journal: "Journal of Pharmacy and Bioallied Sciences. 2025;17(Suppl 5):S3719–S3721.",
    doi: "10.4103/jpbs.jpbs_431_25",
    link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12991680/",
  },
];


const workshops = [
  "Osseodensification Hands-on Training",
  "All-on-X using TiiLT Technique",
  "Complete Implant Prosthodontics",
  "Pterygoid and Zygomatic Implants",
  "Nitrous Oxide Sedation for Dental Anxiety Management",
  "Comprehensive Full Arch Digital Solutions in Implant Dentistry",
  "ISOI Pterygoid Implant Workshop",
  "Soft Tissue Masterclass Around Teeth and Implants",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FFFCF7] text-slate-800">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#171717] text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-orange-600/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-[1.1fr_.9fr] md:py-28">

          <div>
            <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-orange-300">
              About the Specialist
            </span>

            <h1 className="mt-7 font-serif text-5xl font-medium leading-tight sm:text-6xl lg:text-7xl">
              Dr. Bhuvanesh
              <span className="block text-orange-400">
                Yanamala
              </span>
            </h1>

            <p className="mt-6 text-lg font-semibold text-orange-200">
              MDS (Periodontics and Implantology)
            </p>

            <p className="mt-2 text-sm uppercase tracking-[.18em] text-slate-300">
              Periodontist & Implantologist
            </p>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300">
              Dedicated to periodontal health, advanced implant dentistry
              and laser-assisted dental care, with an emphasis on
              evidence-based treatment and individual patient needs.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact-us"
                className="rounded-xl bg-orange-600 px-7 py-4 font-bold text-white transition hover:bg-orange-700"
              >
                Book a Consultation
              </Link>

              <a
                href="#professional-journey"
                className="rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Explore My Journey
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-[2rem] border border-orange-400/30" />
            <div className="relative overflow-hidden rounded-[2rem] bg-slate-800 shadow-2xl">
              <Image
                src="/doctor.webp"
                alt="Dr. Bhuvanesh Yanamala, Periodontist and Implantologist"
                width={700}
                height={850}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-orange-100 bg-[#FFFCF7] px-6 py-4 shadow-xl">
              <p className="text-sm font-bold text-slate-900">
                Specialist in
              </p>
              <p className="mt-1 text-sm text-orange-700">
                Periodontics & Implantology
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        id="professional-journey"
        className="mx-auto max-w-7xl px-6 py-20 lg:py-28"
      >
        <div className="grid gap-12 md:grid-cols-[.75fr_1.25fr]">

          <div>
            <span className="text-xs font-bold uppercase tracking-[.25em] text-orange-600">
              Professional Profile
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-slate-950 sm:text-5xl">
              A journey dedicated to healthier gums and confident smiles.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              Dr. Bhuvanesh Yanamala is a Periodontist and Implantologist
              with postgraduate training in Periodontics and Implantology.
              His clinical interests include the prevention and treatment
              of periodontal diseases, dental implant rehabilitation and
              soft tissue management.
            </p>

            <p>
              His professional training includes advanced education in
              laser dentistry and soft tissue procedures around teeth
              and dental implants. He is particularly interested in
              integrating sound clinical principles with modern dental
              techniques.
            </p>

            <p>
              Through Dr. Bhuvan's Dental Laser & Implant Centre,
              he aims to provide personalised dental care with careful
              diagnosis, clear communication and treatment planning
              tailored to each patient's needs.
            </p>
          </div>

        </div>
      </section>

      {/* AREAS OF EXPERTISE */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[.25em] text-orange-600">
              Clinical Interests
            </span>
            <h2 className="mt-4 font-serif text-4xl text-slate-950 sm:text-5xl">
              Areas of Clinical Expertise
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Specialised clinical training and experience across
              periodontal care, implant dentistry and soft tissue procedures.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {expertise.map((item, index) => (
              <div
                key={item}
                className="rounded-2xl border border-orange-100 bg-[#FFFCF7] p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-bold text-orange-600">
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-semibold leading-7 text-slate-900">
                  {item}
                </h3>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* EDUCATION */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">

          <span className="text-xs font-bold uppercase tracking-[.25em] text-orange-600">
            Academic Background
          </span>
          <h2 className="mt-4 font-serif text-4xl text-slate-950 sm:text-5xl">
            Education
          </h2>

          <div className="mt-12 space-y-6">
            {education.map((item) => (
              <div
                key={item.title}
                className="grid gap-5 rounded-3xl border border-orange-100 bg-white p-7 shadow-sm md:grid-cols-[180px_1fr] md:p-9"
              >
                <div>
                  <span className="inline-flex rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-orange-700">
                    {item.year}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-semibold text-orange-700">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-slate-700">
                    {item.institution}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>



{/* ACADEMIC ACHIEVEMENT */}
<section className="relative overflow-hidden bg-[#171717] py-20 text-white lg:py-28">

  {/* Background accents */}
  <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />
  <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

  <div className="relative mx-auto max-w-7xl px-6">

    <div className="mx-auto max-w-3xl text-center">

      <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[.25em] text-orange-300">
        Academic Excellence
      </span>

      <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
        A Journey Built on
        <span className="block text-orange-400">
          Dedication & Excellence
        </span>
      </h2>

      <p className="mt-6 text-base leading-8 text-slate-300">
        A significant academic milestone in my journey
        towards postgraduate specialisation in dentistry.
      </p>

    </div>

    {/* NEET MDS RANKS */}
    <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">

      {/* ALL INDIA RANK */}
      <div className="group rounded-3xl border border-orange-400/30 bg-gradient-to-br from-white/10 to-white/[0.02] p-8 text-center shadow-xl transition duration-300 hover:-translate-y-2 hover:border-orange-400/70 sm:p-10">

        <span className="text-xs font-bold uppercase tracking-[.25em] text-orange-300">
          NEET-MDS 2020
        </span>

        <h3 className="mt-7 font-serif text-7xl font-bold text-white sm:text-8xl">
          284
        </h3>

        <p className="mt-4 text-lg font-semibold text-orange-300">
          All India Rank
        </p>

        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-orange-500" />

        <p className="mt-5 text-sm text-slate-400">
          National Merit Position
        </p>

      </div>

      {/* STATE RANK */}
      <div className="group rounded-3xl border border-orange-400/30 bg-gradient-to-br from-white/10 to-white/[0.02] p-8 text-center shadow-xl transition duration-300 hover:-translate-y-2 hover:border-orange-400/70 sm:p-10">

        <span className="text-xs font-bold uppercase tracking-[.25em] text-orange-300">
          NEET-MDS 2020
        </span>

        <h3 className="mt-7 font-serif text-7xl font-bold text-white sm:text-8xl">
          04
        </h3>

        <p className="mt-4 text-lg font-semibold text-orange-300">
          Andhra Pradesh State Rank
        </p>

        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-orange-500" />

        <p className="mt-5 text-sm text-slate-400">
          State Merit Position
        </p>

      </div>

    </div>

   
    <p className="mt-10 text-center text-xs leading-6 text-slate-500">
      NEET-MDS All India Rank and score as per the National Board of
      Examinations scorecard, 2020. 
    </p>

  </div>
</section>


      {/* ADVANCED TRAINING */}
      <section className="bg-[#F8F1E8] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">

          <span className="text-xs font-bold uppercase tracking-[.25em] text-orange-700">
            Continuing Professional Development
          </span>
          <h2 className="mt-4 font-serif text-4xl text-slate-950 sm:text-5xl">
            Advanced Training & Certifications
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {training.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-white p-8 shadow-sm"
              >
                <span className="text-sm font-bold text-orange-600">
                  {item.year}
                </span>
                <h3 className="mt-4 text-2xl font-bold leading-snug text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 font-semibold text-orange-700">
                  {item.institution}
                </p>
                <p className="mt-5 text-sm leading-8 text-slate-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PROFESSIONAL EXPERIENCE */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">

          <span className="text-xs font-bold uppercase tracking-[.25em] text-orange-600">
            Professional Journey
          </span>
          <h2 className="mt-4 font-serif text-4xl text-slate-950 sm:text-5xl">
            Clinical Experience
          </h2>

          <div className="mt-10 rounded-3xl border border-orange-100 bg-[#FFFCF7] p-8 md:p-10">
            <span className="text-sm font-bold text-orange-700">
              July 2023 – Present
            </span>
            <h3 className="mt-3 text-2xl font-bold text-slate-950">
              Consultant Periodontist & Implantologist
            </h3>
            <p className="mt-4 leading-8 text-slate-600">
              Providing specialist consultation and clinical care in
              periodontal treatment, conventional and immediate implant
              procedures, bone and soft tissue grafting, laser periodontics
              and management of peri-implant diseases.
            </p>
          </div>

          <div className="mt-6 rounded-3xl border border-orange-100 bg-[#FFFCF7] p-8 md:p-10">
            <h3 className="text-2xl font-bold text-slate-950">
              Managing Director
            </h3>
            <p className="mt-2 font-semibold text-orange-700">
              Dr. Bhuvan's Dental Laser & Implant Centre
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Leading the clinic's focus on personalised dental care,
              periodontal treatment, dental implantology and laser dentistry
              in Hyderabad.
            </p>
          </div>

        </div>
      </section>

      {/* CONFERENCES & WORKSHOPS */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">

          <div>
            <span className="text-xs font-bold uppercase tracking-[.25em] text-orange-600">
              Academic Participation
            </span>
            <h2 className="mt-4 font-serif text-4xl text-slate-950">
              Conferences
            </h2>

            <div className="mt-8 space-y-4">
              {[
                "45th ISP National Conference, Pune",
                "20th ISP PG National Convention, Chandigarh",
                "46th ISP National Conference, Bhubaneswar",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-orange-100 bg-white p-5 font-medium text-slate-700"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[.25em] text-orange-600">
              Skill Development
            </span>
            <h2 className="mt-4 font-serif text-4xl text-slate-950">
              Courses & Workshops
            </h2>

            <div className="mt-8 space-y-3">
              {workshops.map((item) => (
                <div key={item} className="flex gap-3 text-sm leading-7 text-slate-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                  {item}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

     
{/* PUBLICATIONS */}
<section className="bg-[#171717] py-20 text-white lg:py-24">
  <div className="mx-auto max-w-7xl px-6">

    <span className="text-xs font-bold uppercase tracking-[.25em] text-orange-400">
      Research & Academic Contributions
    </span>

    <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
      Research Publications
    </h2>

    <p className="mt-5 max-w-2xl leading-8 text-slate-300">
      Research contributions in periodontal regeneration,
      growth factors and peri-implant tissue management.
    </p>

    <div className="mt-12 space-y-6">

      {publications.map((item, index) => (
        <div
          key={item.title}
          className="group rounded-2xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:border-orange-400/50 hover:bg-white/[0.08] md:p-9"
        >

          <div className="flex flex-wrap items-center justify-between gap-3">

            <span className="text-xs font-bold uppercase tracking-[.2em] text-orange-400">
              Publication 0{index + 1}
            </span>

            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
              Research Article
            </span>

          </div>

          <h3 className="mt-5 text-lg font-semibold leading-8 text-white md:text-xl">
            {item.title}
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            {item.journal}
          </p>

          {item.doi && (
            <p className="mt-2 break-all text-xs text-slate-500">
              DOI: {item.doi}
            </p>
          )}

          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-orange-400 transition-all group-hover:gap-3 hover:text-orange-300"
          >
            Read Research Article
            <span aria-hidden="true">→</span>
          </a>

        </div>
      ))}

    </div>

    <div className="mt-10 border-t border-white/10 pt-7">
      <p className="text-sm leading-7 text-slate-400">
        Academic publications and research contributions by
        Dr. Bhuvanesh Yanamala.
      </p>
    </div>

  </div>
</section>


      {/* ABOUT DR BHUVAN'S DENTAL */}
      <section
        id="our-clinic"
        className="relative overflow-hidden bg-[#F8F1E8] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* LEFT CONTENT */}
            <div>
              <span className="inline-flex rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-orange-700">
                About Our Dental Centre
              </span>

              <h2 className="mt-6 font-serif text-4xl leading-tight text-slate-950 sm:text-5xl">
                Thoughtful Dentistry.
                <span className="block text-orange-600">
                  Personalised Care.
                </span>
              </h2>

              <p className="mt-7 text-base leading-8 text-slate-600">
                Dr. Bhuvan's Dental Laser & Implant Centre is dedicated
                to providing personalised dental care with an emphasis
                on periodontal health, dental implants and laser dentistry.
              </p>

              <p className="mt-5 text-base leading-8 text-slate-600">
                Founded with a commitment to careful diagnosis, transparent
                communication and individualised treatment planning, our
                centre aims to make every patient's dental experience
                comfortable and reassuring.
              </p>

              <p className="mt-5 text-base leading-8 text-slate-600">
                We believe that quality dentistry begins with understanding
                each patient's needs and recommending treatment based on
                clinical findings and appropriate treatment options.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact-us"
                  className="rounded-xl bg-orange-600 px-7 py-4 font-bold text-white transition hover:bg-orange-700"
                >
                  Visit Our Clinic
                </Link>

                <a
                  href="https://wa.me/918074528763"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-orange-300 px-7 py-4 font-bold text-orange-700 transition hover:bg-white"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="grid gap-5 sm:grid-cols-2">

              <div className="rounded-3xl bg-white p-7 shadow-sm">
                <span className="text-3xl">🦷</span>
                <h3 className="mt-5 text-xl font-bold text-slate-950">
                  Implant Dentistry
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Dental implant treatment and rehabilitation with
                  attention to function, aesthetics and supporting tissues.
                </p>
              </div>

              <div className="rounded-3xl bg-white p-7 shadow-sm">
                <span className="text-3xl">✨</span>
                <h3 className="mt-5 text-xl font-bold text-slate-950">
                  Laser Dentistry
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Laser-assisted dental procedures as part of
                  appropriate periodontal and soft tissue care.
                </p>
              </div>

              <div className="rounded-3xl bg-white p-7 shadow-sm">
                <span className="text-3xl">🛡️</span>
                <h3 className="mt-5 text-xl font-bold text-slate-950">
                  Sterilisation & Safety
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Instrument sterilisation protocols and attention
                  to clinical hygiene and patient safety.
                </p>
              </div>

              <div className="rounded-3xl bg-white p-7 shadow-sm">
                <span className="text-3xl">🤝</span>
                <h3 className="mt-5 text-xl font-bold text-slate-950">
                  One-to-One Care
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Individual attention, clear explanations and
                  treatment planning tailored to each patient.
                </p>
              </div>

            </div>
          </div>

          {/* LOCATION */}
          <div className="mt-16 rounded-3xl border border-orange-200 bg-white p-8 md:p-10">
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">

              <div>
                <span className="text-xs font-bold uppercase tracking-[.2em] text-orange-600">
                  Find Us
                </span>

                <h3 className="mt-3 font-serif text-3xl text-slate-950">
                  Dr. Bhuvan's Dental Laser & Implant Centre
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  Ganapathi Complex, Navodaya Colony Road,
                  Sri Krishna Nagar, Hyderabad, Telangana 500073.
                </p>

                <p className="mt-3 text-sm font-medium text-slate-500">
                  Serving patients from Navodaya Colony, Yousufguda,
                  Ameerpet and nearby areas.
                </p>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Dr+Bhuvans+Dental+Laser+Implant+Centre+Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-[#171717] px-7 py-4 font-bold text-white transition hover:bg-orange-600"
              >
                Get Directions →
              </a>

            </div>
          </div>

        </div>
      </section>



      {/* CONTACT CTA */}
      <section className="bg-[#FFFCF7] px-6 py-20 text-center lg:py-24">
        <div className="mx-auto max-w-3xl">

          <span className="text-xs font-bold uppercase tracking-[.25em] text-orange-600">
            Dr. Bhuvan's Dental Laser & Implant Centre
          </span>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-slate-950 sm:text-5xl">
            Your oral health deserves thoughtful care.
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            For consultations regarding periodontal health,
            dental implants and laser dentistry, get in touch
            with our clinic.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact-us"
              className="rounded-xl bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-700"
            >
              Contact the Clinic
            </Link>

            <a
              href="https://wa.me/918074528763"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-orange-300 px-8 py-4 font-bold text-orange-700 transition hover:bg-orange-50"
            >
              WhatsApp Us
            </a>
          </div>

        </div>
      </section>

    </main>
  );
}
