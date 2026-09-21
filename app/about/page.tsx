import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
return ( <main className="min-h-screen bg-white"> <Header />

  {/* Hero Section */}
  <section className="relative h-[560px] w-full overflow-hidden">
    <Image
      src="/images/addis-ababa-city.jpg"
      alt="Addis Ababa City"
      fill
      priority
      sizes="100vw"
      className="object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/90 via-[#123B5D]/65 to-[#123B5D]/20" />
    <div className="relative z-10 flex h-full items-center">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="max-w-3xl text-white">
          <div className="mb-5 flex items-center gap-3">
            <div className="h-[2px] w-12 bg-[#D4A72C]" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
              Addis Ababa City Administration
            </p>
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            About
            <span className="block text-[#D4A72C]">Addis Ababa</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            Learn about Addis Ababa, its administration, vision, mission,
            development priorities, and commitment to serving its citizens.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#about-content"
              className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
            >
              Explore About Us
            </Link>

            <Link
              href="/contact#contact-information"
              className="rounded-md border border-white/80 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#123B5D]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>

    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#123B5D]/30 to-transparent" />
  </section>

  <div id="about-content">
    {/* About Addis Ababa */}
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-xl">
            <Image
              src="/images/addis-ababa-city.jpg"
              alt="Addis Ababa City"
              width={900}
              height={600}
              className="h-[400px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#071F33]/60 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 rounded-md bg-[#123B5D]/90 px-5 py-3 text-white backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
                Capital City of Ethiopia
              </p>
              <p className="mt-1 text-sm font-semibold">Addis Ababa</p>
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-[#D4A72C]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                About the City
              </p>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
              Addis Ababa
              <span className="block text-[#D4A72C]">
                The Capital City of Ethiopia
              </span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-gray-600">
              Addis Ababa is the capital city of Ethiopia and a major
              center for government, business, diplomacy, education,
              culture, and international activity. The city brings
              together diverse communities and plays an important role in
              the social and economic development of the country.
            </p>

            <p className="mt-4 text-base leading-relaxed text-gray-600">
              The Addis Ababa City Administration works to provide
              effective public services, support sustainable urban
              development, improve infrastructure, and create a better
              environment for residents, businesses, and communities.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-5 border-t border-gray-100 pt-6">
              <div>
                <p className="text-xl font-bold text-[#123B5D]">Digital</p>
                <p className="mt-1 text-xs text-gray-500">
                  Public Services
                </p>
              </div>

              <div>
                <p className="text-xl font-bold text-[#123B5D]">
                  Sustainable
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Urban Development
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Administration, Vision and Mission */}
    <section className="bg-[#F4F7F9] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[#D4A72C]" />

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Who We Are
            </p>

            <div className="h-px w-10 bg-[#D4A72C]" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#123B5D] md:text-4xl">
            Our Administration
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            Our work is guided by effective administration, a clear
            direction, and a commitment to improving the lives of citizens.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
              🏛️
            </div>

            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#D4A72C]">
              Administration
            </p>

            <h3 className="text-xl font-bold text-[#123B5D]">
              City Administration
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              The Addis Ababa City Administration coordinates public
              services, urban development, infrastructure, municipal
              activities, and city-wide programs to support residents and
              communities.
            </p>

            <Link
              href="/about/administration#administration-content"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#123B5D] transition-colors duration-300 hover:text-[#D4A72C]"
            >
              Learn More
              <span>→</span>
            </Link>
          </div>

          <div className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
              🎯
            </div>

            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#D4A72C]">
              Direction
            </p>

            <h3 className="text-xl font-bold text-[#123B5D]">Vision</h3>

            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              To build a modern, inclusive, sustainable, and prosperous
              capital city that creates better opportunities and quality
              services for its residents.
            </p>

            <Link
              href="/about/vision#vision-content"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#123B5D] transition-colors duration-300 hover:text-[#D4A72C]"
            >
              Learn More
              <span>→</span>
            </Link>
          </div>

          <div className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
              🤝
            </div>

            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#D4A72C]">
              Commitment
            </p>

            <h3 className="text-xl font-bold text-[#123B5D]">Mission</h3>

            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              To provide efficient public services, promote sustainable
              urban development, and work together with communities to
              improve the quality of life in Addis Ababa.
            </p>

            <Link
              href="/about/mission#mission-content"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#123B5D] transition-colors duration-300 hover:text-[#D4A72C]"
            >
              Learn More
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* City Development */}
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-[#D4A72C]" />

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                Our City
              </p>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
              A City of Opportunity,
              <span className="block text-[#D4A72C]">
                Growth and Transformation
              </span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-gray-600">
              Addis Ababa serves as Ethiopia's political, economic,
              cultural, and diplomatic center. The city continues to grow
              while working to improve infrastructure, public services,
              investment opportunities, and the well-being of its
              communities.
            </p>

            <p className="mt-4 text-base leading-relaxed text-gray-600">
              Through modern infrastructure, digital services, inclusive
              development, and citizen-focused administration, Addis
              Ababa continues to evolve as a vibrant and connected capital
              city.
            </p>

            <div className="mt-7">
              <Link
                href="/about/leadership#leadership-content"
                className="inline-flex items-center gap-2 rounded-md bg-[#123B5D] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#0F334F]"
              >
                Meet Our Leadership
                <span>→</span>
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl">
            <Image
              src="/images/addis-ababa-city.jpg"
              alt="Addis Ababa City Development"
              width={900}
              height={600}
              className="h-[400px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#071F33]/50 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>

    {/* Citizen CTA */}
    <section className="bg-white pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-2xl bg-[#123B5D] px-8 py-12 shadow-xl md:px-12 md:py-14">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-[#D4A72C]/20" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <div className="mb-4 flex items-center gap-3">
                <div className="h-px w-10 bg-[#D4A72C]" />

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Citizen First
                </p>
              </div>

              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white md:text-4xl">
                Learn More and Connect With Your City
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                Explore city services, learn about Addis Ababa City
                Administration, and connect with us for information and
                citizen support.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/services"
                className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-md bg-[#D4A72C] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
              >
                Explore Services
                <span>→</span>
              </Link>

              <Link
                href="/contact#contact-information"
                className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-md border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#123B5D]"
              >
                Contact Us
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

  <Footer />
</main>
);
}
