import{i as l,S as d}from"./assets/vendor-5ObWk2rO.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const r of t.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function s(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function n(e){if(e.ep)return;e.ep=!0;const t=s(e);fetch(e.href,t)}})();const m=document.querySelector("#search-form"),c=document.querySelector('input[name="searchQuery"]'),p=document.querySelector("#gallery"),f=document.querySelector("#loader"),h="54907109-429faa856423ba5faafb15309",g="https://pixabay.com/api/";let a;function y(){f.classList.remove("is-hidden")}function u(){f.classList.add("is-hidden")}m.addEventListener("submit",i=>{i.preventDefault();const o=c.value.trim();o&&(p.innerHTML="",y(),c.value="",fetch(`${g}?key=${h}&q=${o}&image_type=photo&orientation=horizontal&safesearch=true`).then(s=>s.json()).then(s=>{if(u(),!s.hits||s.hits.length===0){l.error({message:"Sorry, there are no images matching your search query!",position:"topRight"});return}const n=s.hits.map(e=>`
        <li>
          <a href="${e.largeImageURL}">
            <img src="${e.webformatURL}" alt="${e.tags}" />
          </a>
          <div class="info">
            <p>
              <span class="info-label">Likes</span>
              <span class="info-value">${e.likes}</span>
            </p>
            <p>
              <span class="info-label">Views</span>
              <span class="info-value">${e.views}</span>
            </p>
            <p>
              <span class="info-label">Comments</span>
              <span class="info-value">${e.comments}</span>
            </p>
            <p>
              <span class="info-label">Downloads</span>
              <span class="info-value">${e.downloads}</span>
            </p>
          </div>
        </li>`).join("");p.innerHTML=n,a?a.refresh():a=new d("#gallery a",{captionsData:"alt",captionDelay:250})}).catch(s=>{u(),l.error({message:s.message,position:"topRight"})}))});
//# sourceMappingURL=index.js.map
