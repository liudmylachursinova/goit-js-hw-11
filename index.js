import{a as f,S as m,i as a}from"./assets/vendor-CMFIJsrw.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function o(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function s(e){if(e.ep)return;e.ep=!0;const t=o(e);fetch(e.href,t)}})();const d="57082357-3240ea2d70ca9c2f5d0d59e3a",g="https://pixabay.com/api/";function h(i){const r={key:d,q:i,image_type:"photo",orientation:"horizontal",safesearch:!0};return f.get(g,{params:r}).then(o=>o.data)}const y=new m(".gallery a",{captionsData:"alt",captionDelay:250}),c=document.querySelector(".gallery"),l=document.querySelector(".loader");function b(i){const r=i.map(({webformatURL:o,largeImageURL:s,tags:e,likes:t,views:n,comments:u,downloads:p})=>`
        <li class="gallery-item">
          <a class="gallery-link" href="${s}">
            <img class="gallery-image" src="${o}" alt="${e}" />
          </a>
          <div class="info">
            <p class="info-item"><b>Likes</b> <span>${t}</span></p>
            <p class="info-item"><b>Views</b> <span>${n}</span></p>
            <p class="info-item"><b>Comments</b> <span>${u}</span></p>
            <p class="info-item"><b>Downloads</b> <span>${p}</span></p>
          </div>
        </li>
      `).join("");c.insertAdjacentHTML("beforeend",r),y.refresh()}function L(){c.innerHTML=""}function S(){l.classList.add("is-visible")}function v(){l.classList.remove("is-visible")}const w=document.querySelector(".form");w.addEventListener("submit",P);function P(i){i.preventDefault();const r=i.currentTarget,o=r.elements["search-text"].value.trim();if(!o){a.warning({message:"Please enter a search term!",position:"topRight"});return}L(),S(),h(o).then(s=>{if(s.hits.length===0){a.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}b(s.hits)}).catch(s=>{a.error({message:"Something went wrong. Please try again later.",position:"topRight"}),console.error(s)}).finally(()=>{v(),r.reset()})}
//# sourceMappingURL=index.js.map
