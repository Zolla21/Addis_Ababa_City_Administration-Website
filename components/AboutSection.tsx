
import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Image */}
          <div className="relative overflow-hidden rounded-xl">
            <Image
              src="/images/addis-ababa-city.jpg"
              alt="Addis Ababa City"
              width={900}
              height={600}
              className="h-[380px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#071F33]/60 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 rounded-md bg-[#123B5D]/90 px-5 py-3 text-white backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
                Capital City of Ethiopia
              </p>

              <p className="mt-1 text-sm font-semibold">
                Addis Ababa
              </p>
            </div>
          </div>

          {/* Content */}
          <div>

            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-[#D4A72C]" />

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                About Addis Ababa
              </p>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
              A City of Opportunity,
              <span className="block text-[#D4A72C]">
                Growth and Transformation
              </span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-gray-600">
              Addis Ababa is the capital city of Ethiopia and a major center
              for government, business, diplomacy, education, and culture.
              The city administration works to provide quality public
              services and support sustainable urban development.
            </p>

            <p className="mt-4 text-base leading-relaxed text-gray-600">
              Through modern infrastructure, digital services, inclusive
              development, and citizen-focused administration, Addis Ababa
              continues to evolve as a vibrant and connected capital city.
            </p>

            {/* Highlights */}
            <div className="mt-7 grid grid-cols-2 gap-5 border-t border-gray-100 pt-6">

              <div>
                <p className="text-xl font-bold text-[#123B5D]">
                  Digital
                </p>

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

            {/* Button */}
            <div className="mt-7">
              <Link
                href="/about#about-content"
                className="inline-flex items-center gap-2 rounded-md bg-[#123B5D] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#0F334F]"
              >
                Learn More
                <span>→</span>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

