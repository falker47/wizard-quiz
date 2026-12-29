// Il telaio della pagina: gli stessi elementi per ogni quiz. I testi li scrive teatro.js.
document.getElementById('teatro').innerHTML = `
  <div id="scena" aria-hidden="true"><canvas id="cielo"></canvas><svg id="fondali"></svg><canvas id="aria"></canvas></div>
  <div id="quinta" aria-hidden="true"></div>
  <ol id="ribalta" role="img"></ol>

  <section id="scheda" aria-labelledby="domanda">
    <h1 id="domanda" tabindex="-1"></h1>
    <div id="risposte" role="group" aria-labelledby="domanda"></div>
  </section>

  <section id="esito" hidden>
    <h1 id="casa" tabindex="-1"></h1>
    <p id="frase"></p>
    <p id="nota" hidden></p>
    <div id="azioni">
      <button type="button" class="biglietto" id="scopri" hidden></button>
      <div id="strumenti">
        <button type="button" id="condividi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7 7.500L12 2.500L17 7.500M5 11.500V21H19V11.500"/></svg><span></span></button>
        <button type="button" id="profilo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 3.500H20.500V20.500H3.500ZM12 7a3 3 0 1 0 .1 0ZM6.500 20.500q0-6 5.500-6t5.500 6"/></svg><span></span></button>
        <button type="button" id="ricomincia"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.500 13A7.500 7.500 0 1 1 17 6.500L20 9M20 3.500V9H14.500"/></svg><span></span></button>
        <a id="menu" href="../index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.500L12 4L21 11.500M5.500 10V20H18.500V10M10 20V14.500H14V20"/></svg><span></span></a>
        <a id="prossimo" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 12H20M13.500 5.500L20 12L13.500 18.500"/></svg><span></span></a>
      </div>
    </div>
  </section>

  <ol id="quote" role="img" hidden></ol>

  <div id="sipario" aria-hidden="true"></div>

  <section id="proscenio">
    <h1 id="titolo"></h1>
    <p id="voce" aria-live="polite"></p>
    <svg id="ribaltina" viewBox="0 0 600 620" preserveAspectRatio="xMidYMax meet" aria-hidden="true"></svg>
    <div id="biglietteria">
      <button type="button" class="biglietto" id="alza"></button>
      <button type="button" class="filo" id="dacapo" hidden></button>
      <div id="versioni" role="radiogroup" hidden></div>
      <div id="contorno">
      <button type="button" id="esplora"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.500Q8 3.500 2.500 4.500V18.500Q8 17.500 12 20.500Q16 17.500 21.500 18.500V4.500Q16 3.500 12 6.500ZM12 6.500V20.500"/></svg><span></span></button>
      <button type="button" id="mostra" role="switch" aria-checked="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="foglio" d="M2 3L12 1.500L22.500 2.500L22 12.500L23 21.500L11 22.500L1.500 21.500L2.500 12Z"/><path class="segno" d="M6.500 12.500L10.500 16.500L17.500 7.500"/></svg><span class="piena"></span><span class="breve"></span></button>
      </div>
      <button type="button" id="credito"></button>
      <footer id="firma"><a href="https://falker47.github.io/" target="_blank" rel="noopener">© <span id="anno"></span> Maurizio Falconi - falker47</a></footer>
    </div>
  </section>

  <div id="comandi">
    <div id="sinistra">
    <a id="raccolta" href="../index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.500L12 4L21 11.500M5.500 10V20H18.500V10M10 20V14.500H14V20"/></svg></a>
    <button type="button" id="indietro" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 5L3.500 11.500L10 18M4 11.500H14.500a5 5 0 0 1 0 10H12"/></svg></button>
    </div>
    <div id="destra">
      <button type="button" id="audio" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pieno" d="M3 9h4l6-5v16l-6-5H3z"/><path class="onde" d="M16.500 8.500q2.500 3.500 0 7M19 5.500q5 6.500 0 13"/><path class="barra" d="M16 9l6 6M22 9l-6 6"/></svg></button>
      <div id="lingua"></div>
    </div>
  </div>`;
