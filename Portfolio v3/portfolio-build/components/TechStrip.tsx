interface TechItem {
  name: string;
  category: string;
  iconPath: string;
}

const TECH_ITEMS: TechItem[] = [
  {
    name: "Java",
    category: "Core Language",
    iconPath: "/assets/tech/java.svg",
  },
  {
    name: "Spring Boot",
    category: "Framework",
    iconPath: "/assets/tech/spring.svg",
  },
  {
    name: "Spring Security",
    category: "Stateless JWT",
    iconPath: "/assets/tech/springsecurity.svg",
  },
  {
    name: "MySQL",
    category: "Relational DB",
    iconPath: "/assets/tech/mysql.svg",
  },
  {
    name: "PostgreSQL",
    category: "Cloud DB (Neon)",
    iconPath: "/assets/tech/postgresql.svg",
  },
  {
    name: "Docker",
    category: "Containers",
    iconPath: "/assets/tech/docker.svg",
  },
  {
    name: "AWS EC2",
    category: "Cloud Compute",
    iconPath: "/assets/tech/amazonwebservices.svg",
  },
  {
    name: "JWT Auth",
    category: "Security Token",
    iconPath: "/assets/tech/jwt.svg",
  },
];

export default function TechStrip() {
  return (
    <section
      aria-labelledby="stack-heading"
      className="surface-paper border-y border-line py-10 sm:py-12"
    >
      <div className="shell">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-3">
            <h2
              id="stack-heading"
              className="font-display text-[1.7rem] font-bold leading-[1.05] tracking-[-0.03em] text-fg"
            >
              Core Stack
            </h2>
            <p className="mt-1.5 max-w-[26ch] text-[13.5px] leading-relaxed text-muted">
              Eight technologies running across my deployed services.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 lg:col-span-9">
            {TECH_ITEMS.map((item) => (
              <li
                key={item.name}
                className="group flex items-center gap-3.5"
              >
                <img
                  src={item.iconPath}
                  alt=""
                  width={28}
                  height={28}
                  loading="lazy"
                  className="h-7 w-7 shrink-0 object-contain"
                />
                <div className="min-w-0">
                  <p className="font-sans text-[14px] font-semibold leading-tight text-fg underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-150 group-hover:decoration-flag">
                    {item.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[10.5px] leading-snug text-muted">
                    {item.category}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
