import Link from "next/link";

const SITE_URL = "https://www.drbhuvandentalcare.com";
const PAGE_URL = `${SITE_URL}/dental-implant-specialist-hyderabad`;
const clinic = {
  name: "Dr. Bhuvan's Dental Laser & Implant Centre",
  phone: "+918074528763",
  address: "Ganapathi Complex, Navodaya Colony Road, Sri Krishna Nagar, Ameerpet, Yousufguda, Hyderabad, Telangana 500073, India",
  maps: "https://www.google.com/maps/search/?api=1&query=Dr%20Bhuvans%20Dental%20Laser%20%26%20Implant%20Centre%2C%20Ganapathi%20Complex%2C%20Navodaya%20Colony%20Road%2C%20Sri%20Krishna%20Nagar%2C%20Hyderabad%20500073",
};
const whatsapp = (message) => `https://wa.me/918074528763?text=${encodeURIComponent(message)}`;

const treatments = [
  ["01", "Single-tooth dental implants", "An implant-supported crown may be considered to replace one missing tooth, following clinical assessment."],
  ["02", "Multiple dental implants", "Implant-supported bridges or other restorations may be considered when several teeth are missing."],
  ["03", "Full-mouth implant rehabilitation", "A comprehensive assessment and treatment plan for people who have lost most or all of their teeth."],
  ["04", "Guided implant surgery", "Digital planning and a surgical guide may be used in selected cases to help transfer the planned implant position."],
  ["05", "Bone grafting for implants", "Bone augmentation may be discussed when the available jawbone needs additional support for the planned restoration."],
  ["06", "Sinus lift procedure", "A sinus lift may be considered in selected upper back-jaw cases where available bone height is limited."],
];

const faqs = [
  ["Where can I consult for dental implants in Hyderabad?", "You can enquire about an implant consultation at Dr. Bhuvan's Dental Laser & Implant Centre, located at Ganapathi Complex, Navodaya Colony Road, Sri Krishna Nagar, Hyderabad, near Ameerpet and Yousufguda."],
  ["Who will assess my suitability for dental implants?", "Dr. Bhuvanesh Yanamala, MDS Periodontics, evaluates periodontal and oral health as part of implant consultation and treatment planning. Suitability is determined individually after examination and appropriate imaging."],
  ["Am I suitable for dental implant treatment?", "Suitability depends on bone volume, gum health, oral hygiene, medical history, bite and the planned restoration. A clinical examination and appropriate imaging are needed before a recommendation can be made."],
  ["How much does a dental implant cost in Hyderabad?", "The estimate depends on the implant system, number of implants, type of crown or prosthesis, diagnostic requirements and whether procedures such as bone grafting or sinus lift are needed. A personalised estimate can be discussed after assessment."],
  ["How long does dental implant treatment take?", "The timeline varies with bone quality, healing, implant stability and whether additional procedures are required. Your dentist can explain the expected stages after examining your case."],
  ["Is dental implant surgery painful?", "Implant placement is generally carried out under local anaesthesia. Some swelling or discomfort may occur afterwards. Follow the post-operative instructions provided by your treating dentist."],
  ["Can I get an implant if I have insufficient bone?", "Some patients may be considered for bone augmentation or a sinus lift. Whether these procedures are appropriate depends on clinical and radiographic findings."],
  ["How do I care for dental implants after treatment?", "Brush carefully, clean between teeth and around implant-supported restorations, attend professional reviews and seek advice if you notice bleeding, swelling or discomfort around an implant."],
  ["Are immediate implants suitable for everyone?", "No. Immediate placement or immediate loading is not suitable for every patient. The decision depends on the tooth, infection status, bone conditions, primary stability and overall treatment plan."],
];

export const metadata = {
  title: "Dental Implants in Hyderabad | Implantologist Dr. Bhuvan",
  description: "Explore dental implant treatment in Hyderabad with Dr. Bhuvanesh Yanamala, MDS Periodontics. Consultation for single, multiple and full-mouth implants at Navodaya Colony, near Ameerpet and Yousufguda.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Dental Implants in Hyderabad | Dr. Bhuvan's Dental",
    description: "Dental implant consultation, guided implant surgery, bone grafting and sinus lift assessment at Navodaya Colony, Hyderabad.",
    url: PAGE_URL,
    siteName: clinic.name,
    type: "website",
  },
};

function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default function DentalImplantSpecialistPage() {
  const dentistSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinic.name,
    url: SITE_URL,
    telephone: clinic.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ganapathi Complex, Navodaya Colony Road, Sri Krishna Nagar",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500073",
      addressCountry: "IN",
    },
    areaServed: ["Hyderabad", "Navodaya Colony", "Sri Krishna Nagar", "Yousufguda", "Ameerpet", "Srinagar Colony", "Madhuranagar"],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Dental Implant Specialist Hyderabad", item: PAGE_URL },
    ],
  };

  return (
    <main className="overflow-hidden bg-[#FFFCF7] pb-20 text-[#211715]">
      <JsonLd data={dentistSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#211715] text-white">
        <div className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div>
            <p className="inline-flex rounded-full border border-orange-300/40 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-orange-200">Dental implant consultation · Hyderabad</p>
            <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.12] md:text-6xl">Dental Implants in <span className="text-orange-300">Hyderabad</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">Considering a replacement for missing teeth? Discuss your options with Dr. Bhuvanesh Yanamala, MDS Periodontics, at Dr. Bhuvan&apos;s Dental Laser &amp; Implant Centre in Navodaya Colony, near Ameerpet and Yousufguda.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsapp("Hello, I would like to enquire about a dental implant consultation.")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#F97316] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-orange-500">Book an Implant Consultation ↗</a>
              <a href="tel:+918074528763" className="rounded-full border border-white/30 px-7 py-4 text-sm font-bold text-white hover:bg-white/10">Call the Clinic</a>
            </div>
            <p className="mt-6 text-sm leading-6 text-white/55">Ganapathi Complex, Navodaya Colony Road, Sri Krishna Nagar, Hyderabad 500073</p>
          </div>
          <div className="rounded-[2rem] border border-white/15 bg-white/[.07] p-5 shadow-2xl backdrop-blur-sm md:p-7">
            <div className="rounded-[1.5rem] bg-[#FFFCF7] p-7 text-[#211715] md:p-9">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-orange-700">A considered approach</p>
              <div className="mt-8 flex h-36 items-center justify-center"><div className="flex h-32 w-32 items-center justify-center rounded-full border border-orange-200 bg-orange-50"><span className="text-7xl" aria-hidden="true">✧</span></div></div>
              <h2 className="mt-7 font-serif text-3xl">Plan first. Treat thoughtfully.</h2>
              <p className="mt-3 leading-7 text-[#6E625B]">Every implant plan begins with an assessment of your teeth, gums, jawbone, bite and treatment goals.</p>
              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white p-4"><p className="text-xs text-[#8A7B70]">Consultation</p><p className="mt-1 text-sm font-bold">Individual assessment</p></div>
                <div className="rounded-xl bg-white p-4"><p className="text-xs text-[#8A7B70]">Treatment</p><p className="mt-1 text-sm font-bold">Planned for your needs</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK FACTS */}
      <section className="border-b border-[#EDE4D9] bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 py-6 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
          {[["Clinical focus", "Periodontics & implant dentistry"], ["Planning", "Assessment-led treatment planning"], ["Location", "Navodaya Colony, Hyderabad"], ["Enquiries", "+91 80745 28763"]].map(([label, value]) => (
            <div key={label} className="border-l-2 border-orange-400 pl-4"><p className="text-xs uppercase tracking-wider text-[#8A7B70]">{label}</p><p className="mt-1 font-semibold">{value}</p></div>
          ))}
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-5xl px-5 py-16 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-700">Understanding dental implants</p>
        <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">A tooth replacement option that starts with the right assessment</h2>
        <div className="mt-7 space-y-5 text-base leading-8 text-[#665A53] md:text-lg">
          <p>Missing teeth can affect chewing, speech and the way you feel about your smile. Dental implants are one option for replacing missing teeth. An implant is placed in the jawbone and can support a crown, bridge or other prosthesis, depending on the treatment plan.</p>
          <p>If you are searching for a dental implant specialist in Hyderabad, it is important to understand not only the procedure but also the health of your gums, available bone, bite, medical history and the final restoration. These factors help guide an individual plan.</p>
          <p>At Dr. Bhuvan&apos;s Dental Laser &amp; Implant Centre, patients can enquire about single-tooth implants, multiple missing teeth, full-mouth rehabilitation planning and related procedures.</p>
        </div>
      </section>

      {/* TREATMENT OPTIONS */}
      <section className="bg-[#F5EFE7] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-700">Implant treatment options</p>
          <h2 className="mt-4 max-w-3xl font-serif text-3xl md:text-5xl">Dental implant treatments and procedures</h2>
          <p className="mt-5 max-w-3xl leading-8 text-[#6E625B]">The appropriate option depends on how many teeth are missing, the condition of the surrounding tissues and the type of restoration required.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map(([number, title, description]) => (
              <article key={number} className="rounded-2xl border border-[#E8DCCF] bg-[#FFFCF7] p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#6B3B1D]/10">
                <span className="text-sm font-bold tracking-[.18em] text-orange-700">{number}</span>
                <h3 className="mt-5 font-serif text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#71645C]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PLANNING */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:items-center md:px-8 md:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-700">Before implant placement</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">What is assessed before dental implant surgery?</h2>
          <p className="mt-5 leading-8 text-[#6E625B]">Implant planning is more than choosing an implant. A careful evaluation helps identify clinical considerations and discuss realistic treatment options.</p>
          <ul className="mt-7 space-y-4">
            {["Gum and periodontal health", "Available jawbone and anatomical structures", "Bite, spacing and restorative requirements", "Medical history, medication and relevant risk factors", "Oral hygiene and long-term maintenance needs"].map((item) => (
              <li key={item} className="flex gap-3 leading-7"><span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-black text-orange-700">✓</span><span className="text-[#554A44]">{item}</span></li>
            ))}
          </ul>
        </div>
        <div className="rounded-[2rem] bg-[#211715] p-8 text-white md:p-10">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-orange-300">The treatment journey</p>
          <div className="mt-8 space-y-7">
            {[["01", "Consultation", "Discuss your concerns, dental history and treatment goals."], ["02", "Diagnosis & planning", "Clinical examination and appropriate imaging guide the plan."], ["03", "Implant procedure", "Placement is planned according to the clinical findings."], ["04", "Restoration & review", "The final crown or prosthesis is provided at the appropriate stage, followed by maintenance."]].map(([n, title, description]) => (
              <div key={n} className="flex gap-5"><span className="font-serif text-3xl text-orange-300">{n}</span><div><h3 className="text-lg font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-white/65">{description}</p></div></div>
            ))}
          </div>
          <p className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4 text-xs leading-6 text-white/60">Healing time and treatment sequence vary. Immediate placement or loading is not appropriate in every case.</p>
        </div>
      </section>

      {/* IMPLANT SYSTEMS */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-700">Implant systems</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">Implant options discussed during treatment planning</h2>
          <p className="mt-5 max-w-3xl leading-8 text-[#6E625B]">Implant selection is based on the clinical situation and restorative plan. The brand or model alone does not determine whether an implant is suitable for an individual patient.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {["Straumann BL and BLX implant systems", "Neodent Neopores and Acqua implant systems"].map((system) => (
              <div key={system} className="rounded-2xl border border-[#EDE4D9] bg-[#FFFCF7] p-6"><span className="text-xs font-bold uppercase tracking-widest text-orange-700">System options</span><h3 className="mt-3 font-serif text-2xl">{system}</h3></div>
            ))}
          </div>
        </div>
      </section>

      {/* EXISTING CASE GALLERY PATHS PRESERVED */}
      <section className="bg-[#F5EFE7] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-700">Clinical gallery</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">Dental implant treatment cases</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#6E625B]">Selected clinical photographs. The treatment shown is specific to each case; outcomes and treatment requirements vary between patients.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[{ title: "Implant case 01", before: "/implant-cases/case1-before.webp", after: "/implant-cases/case1-after.webp" }, { title: "Implant case 02", before: "/implant-cases/case2-before.webp", after: "/implant-cases/case2-after.webp" }].map((item) => (
              <article key={item.title} className="rounded-2xl border border-[#E8DCCF] bg-[#FFFCF7] p-5">
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div><img src={item.before} alt={`${item.title} clinical photograph before treatment`} className="aspect-square w-full rounded-xl bg-[#EEE5DA] object-cover" loading="lazy" /><p className="mt-2 text-center text-xs font-bold uppercase tracking-wider text-[#76675E]">Before</p></div>
                  <div><img src={item.after} alt={`${item.title} clinical photograph after treatment`} className="aspect-square w-full rounded-xl bg-[#EEE5DA] object-cover" loading="lazy" /><p className="mt-2 text-center text-xs font-bold uppercase tracking-wider text-[#76675E]">After</p></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTOR */}
      <section className="bg-[#211715] px-5 py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-300">Your treating dentist</p>
            <h2 className="mt-4 font-serif text-3xl md:text-5xl">Dr. Bhuvanesh Yanamala</h2>
            <p className="mt-4 text-lg font-semibold text-orange-300">BDS · MDS Periodontics · Implantologist</p>
            <p className="mt-6 leading-8 text-white/70">Dr. Bhuvanesh Yanamala is a periodontist and implantologist associated with Dr. Bhuvan&apos;s Dental Laser &amp; Implant Centre. His clinical interests include periodontal care, implant dentistry and soft-tissue management.</p>
            <p className="mt-4 leading-8 text-white/70">He has completed an Associate Fellowship in Laser Dentistry through the World Clinical Laser Institute and a Soft Tissue Masterclass focused on implants and teeth through Tufts University.</p>
            <a href={whatsapp("Hello Doctor, I would like to enquire about a dental implant consultation.")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-full bg-[#F97316] px-7 py-4 text-sm font-bold text-white hover:bg-orange-500">Enquire about a consultation ↗</a>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[.06] p-7 md:p-9">
            <h3 className="font-serif text-2xl">Our approach to implant care</h3>
            <div className="mt-7 space-y-6">
              {[["Listen", "Understand your concerns, expectations and dental history."], ["Assess", "Evaluate teeth, gums, bone, bite and relevant health factors."], ["Explain", "Discuss suitable options, limitations, stages and estimated costs."], ["Maintain", "Plan regular reviews and home-care guidance after treatment."]].map(([title, description]) => (
                <div key={title} className="border-l border-orange-400 pl-5"><h4 className="font-bold">{title}</h4><p className="mt-1 text-sm leading-6 text-white/60">{description}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COST */}
      <section className="mx-auto max-w-5xl px-5 py-16 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-700">Cost guide</p>
        <h2 className="mt-4 font-serif text-3xl md:text-5xl">Dental implant cost in Hyderabad</h2>
        <p className="mt-5 leading-8 text-[#6E625B]">Dental implant cost varies from one patient to another. A useful estimate should be based on the complete treatment plan rather than the implant fixture alone.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {["Number of implants required", "Implant system and components", "Type of crown, bridge or prosthesis", "Bone volume and gum condition", "Whether bone grafting or sinus lift is needed", "Imaging, laboratory and restorative requirements"].map((item) => (
            <div key={item} className="flex gap-3 rounded-xl border border-[#EDE4D9] bg-white p-4"><span className="font-black text-orange-600">+</span><span className="text-sm leading-6 text-[#554A44]">{item}</span></div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-7 text-[#85766D]">For an individual estimate, the clinic will need to assess your dental condition and the restoration you require.</p>
        <a href={whatsapp("Hello, I would like to know about dental implant consultation and treatment cost.")} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-full bg-[#211715] px-7 py-4 text-sm font-bold text-white hover:bg-orange-700">Ask about implant treatment cost ↗</a>
      </section>

      {/* RELATED INTERNAL LINKS */}
      <section className="border-y border-[#EDE4D9] bg-white px-5 py-14">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-700">Explore more</p>
          <h2 className="mt-3 font-serif text-3xl">Related dental care</h2>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[["/dental-implants-ameerpet", "Dental implants in Ameerpet"], ["/dentist-in-ameerpet", "Dentist in Ameerpet"], ["/dental-clinic-ameerpet", "Dental clinic in Ameerpet"], ["/dental-clinic-yousufguda", "Dental clinic near Yousufguda"], ["/gum-treatment-yousufguda", "Gum treatment"], ["/contact-us", "Contact the clinic"]].map(([href, label]) => (
              <Link key={href} href={href} className="rounded-xl border border-[#EDE4D9] bg-[#FFFCF7] p-4 text-sm font-semibold hover:border-orange-300 hover:text-orange-700">{label} ↗</Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F5EFE7] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-700">Patient information</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">Dental implant FAQs</h2>
          <div className="mt-9 space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-xl border border-[#E8DCCF] bg-[#FFFCF7] p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{question}<span className="text-xl text-orange-700 transition group-open:rotate-45">+</span></summary>
                <p className="mt-4 text-sm leading-7 text-[#6E625B]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-700">Find our clinic</p>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl">Dental implant consultation near Ameerpet and Yousufguda</h2>
            <p className="mt-5 leading-8 text-[#6E625B]">Our clinic is located at Ganapathi Complex, Navodaya Colony Road, Sri Krishna Nagar, Hyderabad. We welcome enquiries from patients in nearby Ameerpet, Yousufguda and surrounding areas.</p>
            <p className="mt-5 text-sm leading-7 text-[#76675E]">{clinic.address}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={clinic.maps} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#211715] px-6 py-3 text-sm font-bold text-white hover:bg-orange-700">Get directions ↗</a>
              <a href="tel:+918074528763" className="rounded-full border border-[#D9C9B9] px-6 py-3 text-sm font-bold hover:border-orange-500">Call clinic</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#E8DCCF] bg-white shadow-lg">
            <iframe title="Map to Dr. Bhuvan's Dental Laser and Implant Centre in Hyderabad" src="https://www.google.com/maps?q=Dr+Bhuvan%27s+Dental+Laser+%26+Implant+Centre%2C+Ganapathi+Complex%2C+Navodaya+Colony+Road%2C+Sri+Krishna+Nagar%2C+Hyderabad+500073&output=embed" width="100%" height="380" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="border-0" />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F97316] px-5 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-white/75">Start with a consultation</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">Exploring dental implants? Let&apos;s discuss your options.</h2>
          <p className="mt-5 leading-8 text-white/85">Contact Dr. Bhuvan&apos;s Dental Laser &amp; Implant Centre to discuss dental implant treatment options in Hyderabad.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={whatsapp("Hello, I would like to book a dental implant consultation.")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#211715] px-7 py-4 text-sm font-bold text-white hover:bg-black">WhatsApp the clinic ↗</a>
            <a href="tel:+918074528763" className="rounded-full border border-white/70 px-7 py-4 text-sm font-bold text-white hover:bg-white/10">Call +91 80745 28763</a>
          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 py-6 text-xs text-[#8A7B70]">
        <Link href="/" className="hover:text-orange-700">Home</Link><span className="mx-2">/</span><span className="text-[#4F433D]">Dental Implant Specialist Hyderabad</span>
      </nav>

      {/* MOBILE ACTION BAR */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-[#E8DCCF] bg-[#FFFCF7]/95 p-3 shadow-[0_-5px_20px_rgba(33,23,21,.12)] backdrop-blur md:hidden">
        <a href="tel:+918074528763" className="rounded-full bg-[#211715] px-3 py-3 text-center text-sm font-bold text-white">Call Clinic</a>
        <a href={whatsapp("Hello, I would like to book a dental implant consultation.")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#F97316] px-3 py-3 text-center text-sm font-bold text-white">WhatsApp</a>
      </div>
    </main>
  );
}
