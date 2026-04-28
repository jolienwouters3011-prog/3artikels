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
            Het verzet van Dario Amodei tegen minister van “Oorlog” Pete Hegseth
          </h1>
          <p className="text-gray-600 text-lg md:text-xl">
            Dominique Deckmyn | 13 maart 2026 om 23:59
          </p>
        </header>

        {/* KLEINERE AFBEELDING */}
        <div className="w-full flex justify-center">
          <Image
            src="/artikel3foto.jpeg"
            alt="AI politiek"
            width={1100}
            height={700}
            className="shadow-lg w-full max-w-4xl h-auto object-cover "
          />
        </div>

        {/* BREDE TEKST */}
        <div className="space-y-6 text-gray-800 text-lg md:text-xl leading-relaxed">

          <p>
            Het verzet van Dario Amodei tegen minister van “Oorlog” Pete Hegseth, en de rechtszaak waar dat nu op uitdraait, lijkt steeds meer op een keerpunt. Al keert Silicon Valley nooit meer terug naar vroeger.
          </p>

          <p>
            Big tech schaarde zich deze week haast eenstemmig achter Dario Amodei, de bevlogen en tegendraadse oprichter van Anthropic die de confrontatie met Maga (Make America Great Again) aandurft.
          </p>

          <p>
            Ze doen dat weliswaar niet via grote publieke verklaringen. En ze hoeden er zich voor om Trump frontaal aan te vallen. De kritiek zit, in advocatentaal omzwachteld, in een aantal zogenoemde amicus briefs, documenten waarin deze bedrijven hun steun uitspreken voor Anthropic in zijn juridische strijd tegen het Pentagon.
          </p>

          <p>
            Toch staat er rake taal in. De strafmaatregel die minister van “Oorlog” Pete Hegseth Anthropic oplegt, namelijk het uitroepen tot “risico voor de toeleveringsketen”, creëert een cultuur van dwang, medeplichtigheid en stilte.
          </p>

          <p>
            En dat staat in een document dat – indirect – ondertekend is door Amazon, Google en Apple (via de belangengroep Chamber of Progress).
          </p>

          <p>
            Is dit nu het “Ik ben Spartacus!” moment van Silicon Valley? Nee, daarvoor is het allemaal veel te voorzichtig.
          </p>

          <p>
            Chamber of Progress argumenteert vooral dat Anthropics recht op vrije meningsuiting wordt geschonden. Microsoft gaat iets verder en spreekt zelfs voorzichtige steun uit voor die ethische bezwaren.
          </p>

          <p>
            Opkomen voor het recht op vrije meningsuiting, daarmee steek je in de VS je nek niet te ver uit. Trump en zijn Maga-beweging hebben daar wel een eigen invulling aan gegeven.
          </p>

          <p>
            Heeft big tech deze week echt een bocht genomen? Waarschijnlijk wel. Of dat komt door Amodei of door een veranderende politieke wind, is moeilijk te zeggen.
          </p>

          <p>
            Maar hoe dan ook: het wordt niet meer zoals vroeger. We zullen van deze CEO’s waarschijnlijk minder politieke uitspraken horen.
          </p>

          <p>
            In het verleden waren hun progressieve standpunten vaak niet ideologisch, maar ingegeven door werknemers.
          </p>

          <p>
            Vandaag hebben werknemers minder macht, behalve de top AI-experts. Die zijn zo gewild dat ze nog wel volgens hun overtuiging kunnen handelen.
          </p>

          <p>
            Daarom is het geen toeval dat bedrijven nu hun rug rechten: Amodei neemt een duidelijk ethisch standpunt in over AI, en dat wordt sterk gesteund binnen de sector.
          </p>

        </div>

      </article>
    </div>
  );
}