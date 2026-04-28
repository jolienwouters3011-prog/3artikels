import Image from "next/image";
import Link from "next/link";

export default function AboutPage1() {
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-6 md:px-20">

      {/* 🔙 TERUG KNOP */}
      <div className="max-w-5xl mx-auto mb-10">
        <Link
          href="/about"
          className="text-gray-600 hover:text-black text-sm md:text-base font-medium transition"
        >
          ← Terug
        </Link>
      </div>

      <article className="max-w-4xl mx-auto space-y-16">

        {/* Titel */}
        <header className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Vibecoding: zo maak je in enkele minuten je eigen games, websites en apps met AI.
          </h1>
          <p className="text-gray-500 text-base md:text-lg">
            Dominique Deckmyn | 23 januari 2026 om 23:59
          </p>
        </header>

        {/* Afbeelding */}
                <div className="flex justify-center">
                  <Image
                    src="/artikel2foto.jpeg"
                    alt="AI video concept"
                    width={1000}
                    height={500}
                    className="shadow-lg w-full md:w-4/5 object-cover"
                  />
                </div>

        {/* Tekst */}
        <div className="text-gray-800 text-lg md:text-xl leading-relaxed space-y-10">

          <p className="text-sm text-gray-400">© De Standaard</p>

          <p>Waarom zou je een app gebruiken die geld kost of een abonnement vereist, en toch niet helemaal doet wat je nodig hebt? Met vibecoding maak je een app of website op maat. Of liever: AI maakt die voor je.</p>

          <p>Het is nog maar januari, maar ‘vibecoding’, ofwel coderen met AI, maakt al een goede kans om het woord van 2026 te worden. AI gebruiken om je eigen apps en websites te bouwen is eigenlijk al twee jaar in opmars. Maar de jongste weken lijkt het fenomeen in een stroomversnelling te zijn gekomen.</p>

          <p>Claude, Gemini en ChatGPT zo betrouwbaar kunnen programmeren, dat je er zonder noemenswaardige voorkennis aan zou kunnen beginnen.</p>

          <p>Maar is dat zo? Wel: ja en nee. Ja: een simpel programma, zoals een spelletje dat je in je browser kunt spelen, dat kun je nu werkelijk in een-twee-drie maken met alleen maar een prompt. Denk aan “maak een spel waarbij je cocktails moet mixen”. Al helpt het wel om eerst een paar handigheidjes te leren.</p>

          <p>Wil je iets ambitieuzers ontwikkelen, zoals de gezinskalender-app die ik vorige week bouwde, dan moet je wel een beetje weten waar je mee bezig bent. Je hoeft niet te kunnen programmeren, je hoeft zelfs geen programmacode te kunnen lezen, wel moet je nadenken over wat je precies wilt bouwen en welke componenten daarvoor nodig zijn.</p>

          {/* SECTION */}
          <section className="pt-6 space-y-6">
            <h2 className="font-bold text-3xl mt-10 mb-4">Een eenvoudig spel</h2>

            <p>Hoe klein? Wel, laten we beginnen met zo’n spelletje. Open een chatbot naar keuze: Gemini, ChatGPT, Copilot of Claude. De gratis versie volstaat. Vraag vervolgens om een simpel spel.</p>

            <p>Ik probeerde bijvoorbeeld: “Schrijf een spel waarbij een dinosaurus een bal moet koppen.”</p>

            <Image src="/pap.jpeg" alt="" width={800} height={400} className="rounded-lg shadow my-8" />

            <p>Dit soort spelletjes in Javascript wordt vaak in enkele seconden gegenereerd met één simpele prompt.</p>

            <p>Zowel Gemini als ChatGPT produceren dan een hoop code in een combinatie van HTML (de opmaaktaal van het web) en Javascript.</p>

            <p>Wat doe je met die code? Je bewaart ze in een document met de extensie ‘.html’, bijvoorbeeld ‘mijnspelletje.html’ op je computer.</p>

            <p>Op een Windows-pc kun je de stappen zo volgen:</p>

<ol className="list-decimal list-inside space-y-2 my-4 text-lg">
  <li><strong>Klik op de code</strong> die de chatbot genereerde (via de copy-knop).</li>
  <li><strong>Plak de code</strong> in een programma zoals Kladblok of TextEdit.</li>
  <li><strong>Bewaar het bestand</strong> als <em>‘dinospel.html’</em>.</li>
  <li><strong>Open het bestand</strong> door erop te dubbelklikken.</li>
  <li><strong>Het spel start automatisch</strong> in je browser en je kunt spelen!</li>
</ol>

<p className="italic text-gray-600">
  Tip: Microsoft Kladblok kan per ongeluk een bestand als ‘.txt’ opslaan. Controleer dus altijd dat de extensie echt <em>.html</em> is.
</p>

            <p>Let op: als je Microsoft Kladblok gebruikt, kan het bestand per ongeluk als ‘.txt’ opgeslagen worden. Controleer dus dat het echt ‘.html’ blijft.</p>

            <p>Ik vibecode meestal op mijn laptop, maar het kan ook perfect op een smartphone. Je kunt bijvoorbeeld het bestand naar jezelf mailen en het daar openen.</p>

            <p>Werkt dat altijd? Nee, maar meestal wel. Soms begrijpt de chatbot je niet helemaal, en moet je je opdracht verduidelijken. Bijvoorbeeld: “Schrijf het programma in Javascript en zet alles in één bestand.”</p>

            <p>Je kunt ook extra aanwijzingen geven over de stijl (zoals een 8-bit look), de bediening (met pijltjestoetsen) of het spelverloop.</p>

            <p>Vaak is de eerste versie niet perfect: er ontbreekt een score, of het spel is te snel of te traag. Dan vraag je gewoon een verbeterde versie aan de AI.</p>

            <p>Op die manier bouw je stap voor stap een beter spel.</p>

            <p>Meestal lijken de spelletjes nog op bestaande ideeën, maar met een gedetailleerdere beschrijving kun je ook originelere concepten maken.</p>

            <p>Zo bouwde ik in vijf stappen een ‘cocktailspel’, waarbij je snel een cocktail moet mixen op basis van een recept. De eerste versie was wat saai, dus voegde ik extra opties toe zoals ‘schudden’ en een ‘parasolletje’.</p>

            <Image src="/ja.jpeg" alt="" width={800} height={400} className="rounded-lg shadow my-8" />

            <p>Elke keer dat een programma een foutmelding geeft, kleef je die foutmelding in ChatGPT met de vraag om die fout te repareren. Dat lukt vaak meteen, soms moet je een paar keer proberen.</p>
          </section>

          {/* SECTION */}
          <section className="pt-10 space-y-6">
            <h2 className="font-bold text-3xl mt-10 mb-4">Ambitieuzer: een gezinskalender</h2>

            <p>Na een tijdje durfde ik iets complexere apps aan. Terwijl AI voor eenvoudige apps zoals spelletjes en websites meestal spontaan naar HTML en Javascript grijpt, kom je voor toepassingen met meer tekst of cijfers vaak uit bij de programmeertaal Python.</p>

            <p>Dat is een krachtige taal om mee te werken, maar je moet wel eerst een werkende Python-omgeving op je computer installeren. Dat kan gratis via python.org.</p>

            <p>Wil je iets met Python uitproberen, dan kun je op dezelfde manier te werk gaan als met Javascript: ChatGPT of Gemini schrijft de code, je plakt die in Kladblok en bewaart het bestand – maar dan met de extensie ‘.py’.</p>

            <p>Om het programma uit te voeren, moet je via de opdrachtprompt naar de juiste map gaan en ‘python mijnprogramma.py’ intypen. Dat is iets omslachtiger.</p>

            <p>Voor mijn app Gezinskalender koos ik uiteindelijk toch voor Javascript. Het moest een app worden voor alle leden van een gezin: een plek waar iedereen elkaars activiteiten kan zien, en bijvoorbeeld ook wie het kind naar de voetbaltraining brengt.</p>

            <p>Elk gezinslid moet activiteiten kunnen toevoegen. Dat maakt het meteen complexer dan een simpel programma met één bestand.</p>

            <Image src="/nee.jpeg" alt="" width={800} height={400} className="rounded-lg shadow my-8" />

            <p>De app bestaat opnieuw uit HTML en Javascript, maar gebruikt ook een centrale databank. Die tabel met activiteiten moet namelijk voor iedereen toegankelijk zijn.</p>

            <p>ChatGPT stelde verschillende opties voor, en ik koos Supabase als cloud-database. Om de app online beschikbaar te maken, gebruikte ik Vercel als hostingplatform.</p>

            <p>Voor beide diensten maakte ik gratis accounts aan. Ik liet elke stap uitleggen door ChatGPT, en het lukte zonder dat ik echt moest leren hoe Supabase of Vercel werken.</p>
          </section>

          {/* SECTION */}
          <section className="pt-10 space-y-6">
            <h2 className="font-bold text-3xl mt-10 mb-4">Echt agentic werken</h2>

            <p>Wie verder wil gaan dan dat – zonder zelf te gaan programmeren – moet ‘agentic’ gaan werken: met een AI-systeem dat zelfstandig aan de slag gaat en je programmabestanden kan zien en zelf kan wijzigen. Dan gaat alles veel sneller en kun je eigenlijk haast alles bouwen. Je kunt de werking en de vormgeving eindeloos verfijnen. Maar je moet wel een beetje begrijpen waar je mee bezig bent.</p>

            <p>Je hoort dezer dagen veel over Claude Code, maar ik opteerde voor het gelijkaardige ChatGPT Codex. Dat vereist de betaalversie van ChatGPT, ChatGPT Plus (ongeveer 23 euro per maand). Codex is een ‘agent’: je geeft nog altijd een instructie via een tekstprompt, maar daarna gaat de AI zelfstandig verschillende stappen na elkaar zetten en ook zelf verbeteringen voorstellen. Jij hoeft meestal alleen nog te bevestigen.</p>

            <p>Er zijn ook talloze gespecialiseerde vibecoding-instrumenten, zoals Cursor, Replit en Lovable. Die laatste twee heb ik vrij uitgebreid uitgeprobeerd: ze werken minstens even goed als Codex en hebben een rijkere interface.</p>

            <p>Het probleem is dat je er doorgaans niet in slaagt om een app volledig af te werken met de gratis versie van Replit of Lovable. Je moet dus betalen – en dan betaal ik liever voor ChatGPT Plus of Gemini Pro, zodat ik én kan vibecoden én een betere chatbot ter beschikking heb.</p>

            <p>Mijn gezinskalender besloot ik verder af te werken met ChatGPT Codex. Dat kan gewoon in de browser, maar ik installeerde ook ChatGPT Codex CLI. Zo had Codex rechtstreeks toegang tot de bestanden op mijn pc.</p>

            <p>En, simpel gezegd: wat toen gebeurde, leek wel toverij. Stap voor stap begon Codex mijn programma te verbeteren, op basis van mijn suggesties maar ook op eigen initiatief. Twintig minuten later leek de app bijna klaar om te publiceren.</p>

            <p>Strikt genomen is het geen echte app, maar een zogenaamde Progressive Web App. Je kunt ze opslaan met een icoontje op je smartphone, maar je downloadt ze niet via de appstores van Apple of Google.</p>
          </section>

          {/* SECTION */}
          <section className="pt-10 space-y-6">
            <h2 className="font-bold text-3xl mt-10 mb-4">Voorkennis</h2>

            <p>Nog een tip voor wie zijn weg zoekt in vibecoding: in plaats van Kladblok te gebruiken, heb ik intussen een ander gratis programma van Microsoft geïnstalleerd, VS Code. Met Codex, VS Code en Github, soms nog gecombineerd met Supabase en Vercel, kun je haast alles bouwen. Letterlijk zonder een lijn code te schrijven, of zelfs maar te lezen.</p>

            <p>Tussen mijn eerste Javascript-game en de apps die ik nu met Codex bouw, moest ik wel heel wat kennis opbouwen over al die componenten. Ik schat dat ik daar twee of drie dagen over heb gedaan.</p>

            <p>Hoe groot je voorkennis is, maakt een verschil. Ik heb in mijn jeugd wat leren programmeren, in de programmeertaal Basic (op een Sinclair ZX-81, heus!). Net voldoende om een beetje te begrijpen wat er aan het gebeuren is als die chatbot code genereert. Dat heeft mij zeker geholpen, maar mensen zonder enige programmeerkennis slagen er ook in om gelijkaardige apps te vibecoden.</p>

            <p>Nog iets: agentic programmeren evolueert momenteel razendsnel. Wat zes maanden geleden uren werk kostte, komt nu in één keer uit ChatGPT gerold. Iets vrij complex als mijn gezinskalender duurt nu enkele uren, maar kun je over een paar weken of maanden waarschijnlijk met twee à drie prompts genereren.</p>
          </section>

        </div>

      </article>
    </div>
  );
}