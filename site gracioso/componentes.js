class MeuHeader extends HTMLElement {
    connectedCallback(){
      this.innerHTML = `
     <header>
    <nav class="menu-topo">
      <a href="maranhao.html"> Maranhão</a>
      <a href="artigos.html">Artigos</a>
      <a href="webtoons.html">Webtoons</a>
      <a href="#">Games</a>
      <a href="museu.html">Museu</a>
      <a href="#">Atlas</a>
      <a href="#">Manuscritos</a>
    </nav>
  </header>
      `;
    }
}
customElements.define("meu-header",MeuHeader);

class Meunav extends HTMLElement {
    connectedCallback(){
      this.innerHTML = `
      <nav class="artigo">
        <summary class="h1">Paigina inicial</summary>
        <summary class="h1">Organizacoes</summary>
        <ul>
      <li><a href="#">Igrejas</a></li>
      <li><a href="#">Raparigas</a></li>
      <li><a href="#">Clas</a></li>
      <li><a href="#">Dinastias</a></li>
        </ul>
             <summary class="h1">Personagens</summary>
        <ul>
      <li><a href="#">Camaroes / Homem primordial</a></li>
      <li><a href="#">RGB</a></li>
      <li><a href="#">CMYK</a></li>
      <li><a href="#">Sereias</a></li>
      <li><a href="#">Umanos</a></li>
      <li><a href="#">Galegos</a></li>
      <li><a href="#">Anjos</a></li>
        </ul>
               <summary class="h1">Etinias</summary>
        <ul>
      <li><a href="#">Camaroes / Homem primordial</a></li>
      <li><a href="#">RGB</a></li>
      <li><a href="#">CMYK</a></li>
      <li><a href="#">Sereias</a></li>
      <li><a href="#">Umanos</a></li>
      <li><a href="#">Galegos</a></li>
      <li><a href="anjos.html">Anjos</a></li>
        </ul>
              <summary class="h1">Planetas</summary>
        <ul>
      <li><a href="#">Sol</a></li>
      <li><a href="#">Maranhao</a></li>
      <li><a href="#">Marte</a></li>
      <li><a href="#">Venus</a></li>
        </ul>
               <summary class="h1">Planetas</summary>
        <ul>
      <li><a href="#">Sol</a></li>
      <li><a href="#">Maranhao</a></li>
      <li><a href="#">Marte</a></li>
      <li><a href="#">Venus</a></li>
        </ul>
    </nav>
      `;
    }
}
customElements.define("meu-nav",Meunav);