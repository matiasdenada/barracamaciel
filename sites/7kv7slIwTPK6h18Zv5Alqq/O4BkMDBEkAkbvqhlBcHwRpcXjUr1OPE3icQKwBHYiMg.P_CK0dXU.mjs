import{t as e}from"./rolldown-runtime.s3yPkF3n.mjs";async function t(e,t,i){let a=r[e],o=a?await a(t,i):void 0,s={bodyEnd:[],bodyStart:[],headEnd:[],headStart:[]};for(let t of n){if(t.pageIds&&!t.pageIds.has(e))continue;let n=t.code(o);n&&s[t.placement].push({...t,code:n})}return s}var n,r,i,a;e((()=>{n=[{code:e=>`<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-DQ9QJK14Q7"><\/script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-DQ9QJK14Q7');
<\/script>`,id:`legacy-headStart-hMBFiUDUa`,loadMode:`once`,name:`Custom Code (Legacy)`,pageIds:new Set([`hMBFiUDUa`]),placement:`headStart`}],r={},i={bodyEnd:[],bodyStart:[`legacy-bodyStart`],headEnd:[],headStart:[`legacy-headStart`,`legacy-headStart-hMBFiUDUa`]},a={exports:{snippetsSorting:{type:`variable`,annotations:{framerContractVersion:`1`}},getSnippets:{type:`function`,annotations:{framerContractVersion:`1`}},__FramerMetadata__:{type:`variable`}}}}))();export{a as __FramerMetadata__,t as getSnippets,i as snippetsSorting};
//# sourceMappingURL=O4BkMDBEkAkbvqhlBcHwRpcXjUr1OPE3icQKwBHYiMg.P_CK0dXU.mjs.map