import Image from "next/image";
import Link from "next/link";

export default function AboutPage1() {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-6 md:px-20">
      <article className="max-w-6xl mx-auto space-y-12">

        {/* Terug knop */}
        <div className="mb-6">
          <Link
            href="/about"
            className="text-gray-600 hover:text-black text-sm md:text-base font-medium transition"
          >
            ← Terug
          </Link>
        </div>

        {/* Titel */}
        <header className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Leidt AI-slop tot de dood van socialemedia?
          </h1>
          <p className="text-gray-600 text-lg md:text-xl">
            Dominique Deckmyn | 2 januari 2026 om 23:59
          </p>
        </header>

        {/* Afbeelding (iets kleiner + gecentreerd) */}
        <div className="w-full flex justify-center">
          <Image
            src="/artikel1foto.jpeg"
            alt="AI video concept"
            width={1200}
            height={700}
            className="shadow-lg w-full max-w-4xl h-auto object-cover"
          />
        </div>

        {/* BREDE TEKST */}
        <div className="space-y-2 text-gray-800 text-lg md:text-xl leading-relaxed">

          <p>Sociale media slibben de jongste paar maanden angstwekkend snel dicht met AI-slop: video’s met mensen die niet bestaan en gebeurtenissen die zich niet hebben voorgedaan. Blijven we daar in 2026 naar kijken?</p>

          <p>De grootste technologische doorbraak van 2025 zijn de videogenerators zoals Sora en Veo, waardoor iedereen in enkele seconden realistische video’s kan maken. De grote vraag voor 2026 is: willen we daarnaar blijven kijken?</p>

          <p>Dat we zoveel AI-slop zien, heeft niet alleen te maken met productie, maar ook met algoritmes die bepalen wat we te zien krijgen.</p>

          <p>Mark Zuckerberg zegt dat AI-inhoud een nieuw tijdperk in sociale media betekent.</p>

          <p>Hoe meer AI in onze feed, hoe minder echte content we nog zien van mensen en makers.</p>

          <p>Zuckerberg stelt dat dit is wat we willen: nog meer gepersonaliseerde content, gegenereerd door AI.</p>

          <p>Maar die beelden zijn niet echt. De mensen bestaan niet en de gebeurtenissen zijn nooit gebeurd.</p>

          <p>Zelf merk ik dat ik steeds gevoeliger word voor AI-content. In het begin was het nieuw en verrassend, maar dat effect verdwijnt snel.</p>

          <p>Misschien zien we hier wel een kantelpunt in sociale media.</p>

          <p>Technocraat Dominique Deckmyn is elke vrijdag te horen in de podcast ‘Bits & atomen’.</p>

        </div>

      </article>
    </div>
  );
}