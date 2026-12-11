interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  imageSrc: string;
  pdfSrc: string;
  alt: string;
  cardBg: string;
}

const CERTIFICATES: readonly CertificateItem[] = [
  {
    id: 'cert-outskill-genai',
    title: 'Generative AI Mastermind',
    issuer: 'Outskill',
    imageSrc: '/certificates/outskill-genai-mastermind.png',
    pdfSrc: '/c6661c43-db36-44ee-b3ab-a9fb3a35fd3d_cert_copy.pdf',
    alt: 'Outskill Certificate of Completion — Generative AI Mastermind by Priyanshu Dubey',
    cardBg: 'bg-[#091A0B]',
  },
  {
    id: 'cert-codebasehub-vibe-coding',
    title: 'Certified AI & Vibe Coding Practitioner',
    issuer: 'CodeBaseHub',
    imageSrc: '/certificates/codebasehub-vibe-coding.png',
    pdfSrc: '/codebasehub-certificate-CBH-2026-CHB7HNJBXVS2.pdf',
    alt: 'CodeBaseHub Certificate of Achievement — Certified AI & Vibe Coding Practitioner by Priyanshu Dubey',
    cardBg: 'bg-white',
  },
] as const;

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative w-full min-h-screen bg-[#F4F4F2] text-[#121212] flex flex-col justify-between pt-24 md:pt-28 pb-8 md:pb-12"
    >
      {/* 2 Large Certificate Cards */}
      <div className="my-auto w-full max-w-[1440px] mx-auto px-6 md:px-12 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 w-full">
          {CERTIFICATES.map((cert) => (
            <a
              key={cert.id}
              href={cert.pdfSrc}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${cert.title} — ${cert.issuer} (opens PDF)`}
              className={`group block aspect-[3/2] w-full overflow-hidden rounded-lg border border-black/15 ${cert.cardBg} transition-colors duration-200 hover:border-black/35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121212]`}
            >
              <img
                src={cert.imageSrc}
                alt={cert.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom-Left Bold Heading */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-[-0.03em] leading-none text-[#121212]">
          CERTIFICATIONS
        </h2>
      </div>
    </section>
  );
}
