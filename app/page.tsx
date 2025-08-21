export default function Page() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="h-screen flex flex-col items-center justify-center bg-cover bg-center px-6"
        style={{backgroundImage: "url('/hero.jpg')"}}>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center drop-shadow-lg">
          O poder do GLP-1 Natural
        </h1>
        <p className="text-lg md:text-xl max-w-2xl text-center mb-6">
          GENYON — sistema biológico inteligente: ativa naturalmente os mecanismos de saciedade e metabolismo associados ao GLP-1, sem invasividade e sem receita.
        </p>
        <a href="#produtos" className="bg-green-500 text-black px-6 py-3 rounded-full font-bold hover:bg-green-400 transition">
          Quero resultados reais
        </a>
      </section>

      {/* Produtos */}
      <section id="produtos" className="py-20 px-6 md:px-20 bg-zinc-950">
        <h2 className="text-4xl font-bold mb-6">SlimPro (AM)</h2>
        <p className="mb-4">Morning Activation — <strong>GLP-1 Boost</strong></p>
        <ul className="list-disc ml-6 space-y-2">
          <li>Acelera o metabolismo</li>
          <li>Induz saciedade imediata</li>
          <li>Energia e foco para o dia</li>
        </ul>
      </section>

      <section className="py-20 px-6 md:px-20 bg-black">
        <h2 className="text-4xl font-bold mb-6">ResetPro (PM)</h2>
        <p className="mb-4">Night Reset — Potencia o GLP-1 natural</p>
        <ul className="list-disc ml-6 space-y-2">
          <li>Repara o intestino</li>
          <li>Equilibra a imunidade</li>
          <li>Anti-inflamação profunda</li>
        </ul>
      </section>

      {/* GLP-1 Explicação */}
      <section className="py-20 px-6 md:px-20 bg-zinc-950 text-center">
        <h2 className="text-4xl font-bold mb-6">GLP-1: A revolução do emagrecimento</h2>
        <p className="max-w-3xl mx-auto text-lg">
          O GLP-1 é a hormona chave da saciedade e do metabolismo. GENYON recria este efeito de forma natural, 
          usando ingredientes premium aliados a inteligência artificial para prever, potenciar e prevenir. 
          Resultados reais, seguros e sem receita médica.
        </p>
      </section>

      {/* Selos + Frases */}
      <section className="py-20 px-6 md:px-20 text-center bg-black">
        <h2 className="text-2xl font-bold mb-6">GENYON — medicina antes da medicina.</h2>
        <p className="italic mb-10">“Não corrige. Prevê. Não repara. Previne.”</p>
        <div className="flex flex-wrap justify-center gap-6">
          <img src="/selo_glp1.png" alt="GLP-1 Natural" className="h-16"/>
          <img src="/selo_ai.png" alt="Inteligência Artificial" className="h-16"/>
          <img src="/selo_gmp.png" alt="GMP" className="h-16"/>
          <img src="/selo_capsulas.png" alt="Cápsulas vegetais" className="h-16"/>
          <img src="/selo_natural.png" alt="100% Natural" className="h-16"/>
        </div>
      </section>
    </main>
  );
}
