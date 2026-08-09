import{a as f,S as d,i as a}from"./assets/vendor-CMFIJsrw.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&r(n)}).observe(document,{childList:!0,subtree:!0});function o(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function r(e){if(e.ep)return;e.ep=!0;const t=o(e);fetch(e.href,t)}})();const g="57082357-3240ea2d70ca9c2f5d0d59e3a",h="https://pixabay.com/api/";function y(i){const s={key:g,q:i,image_type:"photo",orientation:"horizontal",safesearch:!0};return f.get(h,{params:s}).then(o=>o.data)}const b=new d(".gallery a",{captionsData:"alt",captionDelay:250}),c=document.querySelector(".gallery"),l=document.querySelector(".loader");function L(i){const o=i.hits.map(({webformatURL:r,largeImageURL:e,tags:t,likes:n,views:u,comments:p,downloads:m})=>`
        <li class="gallery-item">
          <a class="gallery-link" href="${e}">
            <img class="gallery-image" src="${r}" alt="${t}" />
          </a>
          <div class="info">
            <p class="info-item"><b>Likes</b> <span>${n}</span></p>
            <p class="info-item"><b>Views</b> <span>${u}</span></p>
            <p class="info-item"><b>Comments</b> <span>${p}</span></p>
            <p class="info-item"><b>Downloads</b> <span>${m}</span></p>
          </div>
        </li>
      `).join("");c.insertAdjacentHTML("beforeend",o),b.refresh()}function S(){c.innerHTML=""}function v(){l.classList.add("is-visible")}function w(){l.classList.remove("is-visible")}const P=document.querySelector(".form");P.addEventListener("submit",$);function $(i){i.preventDefault();const s=i.currentTarget,o=s.elements["search-text"].value.trim();if(!o){a.warning({message:"Please enter a search term!",position:"topRight"});return}S(),v(),y(o).then(r=>{if(!r.hits||r.hits.length===0){a.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}L(r)}).catch(r=>{a.error({message:"Something went wrong. Please try again later.",position:"topRight"}),console.error(r)}).finally(()=>{w(),s.reset()})}
//# sourceMappingURL=index.js.map
