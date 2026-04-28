import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 md:px-20">
      {/* Container */}
      <div className="max-w-6xl mx-auto space-y-16">

        {/* Hoofdtitel */}
        <header className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900">
            3 Artikels
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Hier vind je mijn drie artikelen die ik heb gemaakt. Klik op een artikel om het volledig te lezen.
          </p>
        </header>

        {/* Artikelen sectie */}
        <section className="space-y-12">

          {/* Artikel 1 */} 
          <article className="md:flex md:items-center md:space-x-8 bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <Link href="/about/page1" className="md:w-1/2 group">
              <Image
                src="/artikel1foto.jpeg"
                alt="Artikel 1 afbeelding"
                width={600}
                height={400}
                className="rounded-lg shadow group-hover:scale-105 transition-transform w-full h-auto object-cover"
              />
            </Link>
            <div className="mt-4 md:mt-0 md:w-1/2 space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Leidt AI-slop tot de dood van socialemedia?</h2>
            
              <Link
                href="page1"
                className="inline-block bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
              >
                Lees verder →
              </Link>
            </div>
          </article>

          {/* Artikel 2 */}
          <article className="md:flex md:flex-row-reverse md:items-center md:space-x-8 bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <Link href="/about/page2" className="md:w-1/2 group">
              <Image
                src="/artikel2foto.jpeg"
                alt="Artikel 2 afbeelding"
                width={600}
                height={400}
                className="rounded-lg shadow group-hover:scale-105 transition-transform w-full h-auto object-cover"
              />
            </Link>
            <div className="mt-4 md:mt-0 md:w-1/2 space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Vibecoding: zo maak je in enkele minuten
je eigen games, websites en apps met AI.</h2>
              
              <Link
                href="page2"
                className="inline-block bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
              >
                Lees verder →
              </Link>
            </div>
          </article>

          {/* Artikel 3 */}
          <article className="md:flex md:items-center md:space-x-8 bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <Link href="/about/page3" className="md:w-1/2 group">
              <Image
                src="/artikel3foto.jpeg"
                alt="Artikel 3 afbeelding"
                width={600}
                height={400}
                className="rounded-lg shadow group-hover:scale-105 transition-transform w-full h-auto object-cover"
              />
            </Link>
            <div className="mt-4 md:mt-0 md:w-1/2 space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Was het verzet van Dario Amodei tegenminister Hegseth het “Ik ben Spartacus!”-moment van Silicon Valley?</h2>
            
              <Link
                href="page3"
                className="inline-block bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
              >
                Lees verder →
              </Link>
            </div>
          </article>

        </section>
      </div>
    </div>
  );
}