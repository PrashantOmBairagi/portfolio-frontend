"use client";

import { motion } from "motion/react";
import {
  Broadcast,
  GraduationCap,
  MapPin,
  type Icon,
} from "@phosphor-icons/react";

const SUKTI_DEVANAGARI =
  "\u0909\u0926\u094D\u092F\u092E\u0903 \u0938\u093E\u0939\u0938\u0902 \u0927\u0948\u0930\u094D\u092F\u0902 \u092C\u0941\u0926\u094D\u0927\u093F\u0903 \u0936\u0915\u094D\u0924\u093F\u0903 \u092A\u0930\u093E\u0915\u094D\u0930\u092E\u0903 \u0964 \u0937\u0921\u0947\u0924\u0947 \u092F\u0924\u094D\u0930 \u0935\u0930\u094D\u0924\u0928\u094D\u0924\u0947 \u0924\u0924\u094D\u0930 \u0926\u0947\u0935\u0903 \u0938\u0939\u093E\u092F\u0915\u0903 \u0965";

interface Fact {
  label: string;
  value: string;
  year?: string;
  icon: Icon;
}

const FACTS: Fact[] = [
  {
    label: "Location",
    value: "Jabalpur, Madhya Pradesh, India",
    icon: MapPin,
  },
  {
    label: "College",
    value: "Jabalpur Engineering College",
    year: "2023–2027",
    icon: GraduationCap,
  },
  {
    label: "Degree",
    value: "B.Tech Electronics & Telecommunication",
    icon: Broadcast,
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="surface-canvas pt-24 sm:pt-28"
    >
      <div className="shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Identity and facts */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="label">Approach / Hardware → Backend</p>
            <h2
              id="about-heading"
              className="display mt-5 text-[2.5rem] text-fg sm:text-[3rem] lg:text-[3.5rem]"
            >
              Hardware brain, <em>server-side heart.</em>
            </h2>

            <dl className="mt-10 border-t border-line">
              {FACTS.map(({ label, value, year, icon: FactIcon }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 border-b border-line py-4"
                >
                  <FactIcon
                    size={16}
                    weight="regular"
                    aria-hidden="true"
                    className="mt-[3px] shrink-0 text-muted"
                  />
                  <div className="min-w-0 flex-1">
                    <dt className="label">{label}</dt>
                    <dd className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="font-sans text-[13.5px] leading-snug text-fg">
                        {value}
                      </span>
                      {year && (
                        <span className="tabular font-mono text-[10px] text-muted">
                          {year}
                        </span>
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Narrative */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.4,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-7"
          >
            <div className="max-w-[62ch] space-y-6 font-sans text-[16px] leading-[1.75] text-muted sm:text-[17px] sm:leading-[1.8]">
              <p>
                <span className="text-fg">
                  I came into software through hardware.
                </span>{" "}
                My degree is in Electronics &amp; Telecommunication, which means
                my first year went into signal propagation, clock cycles, and
                circuit design before it ever went into Java. That foundation
                stuck.
              </p>

              <p>
                I think about software the way an electrical engineer thinks
                about a circuit: what happens when this thing is under load?
                Where does the current leak? What fails first? That instinct
                drives how I build backends: every API endpoint is a
                load-bearing connection, every database query a signal path, and
                every security filter a fuse.
              </p>

              <p>
                Most of my projects stay deployed.{" "}
                <strong className="font-semibold text-fg">
                  Kharcha Pani
                </strong>{" "}
                is a containerized Spring Boot service on AWS EC2 that handles
                daily expenses for 40+ real Android clients. It has been running
                for months. I built it, deployed it, and now I maintain it. That
                cycle of{" "}
                <span className="text-fg">build, ship, learn, repeat</span> is how
                I grow.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-bleed sukti slip */}
      <motion.div
        initial={{ y: 12 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mt-16 bg-flag text-flag-ink sm:mt-20"
      >
        <div className="shell py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
            <p className="font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-flag-ink md:col-span-3">
              Sukti / Sanskrit
            </p>

            <div className="md:col-span-9">
              <p className="font-devanagari text-[1.5rem] leading-[1.8] text-flag-ink sm:text-[1.75rem] lg:text-[2rem]">
                {SUKTI_DEVANAGARI}
              </p>
              <p className="mt-5 font-sans text-[13px] italic leading-relaxed text-flag-ink/80">
                &ldquo;Effort, courage, patience, intellect, strength, and
                valor.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
