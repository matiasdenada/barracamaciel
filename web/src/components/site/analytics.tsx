import Script from 'next/script'

// Same tags as the Framer site: GTM container + GA4, plus the lead events
// (whatsapp_click, phone_click, email_click, tech_sheet_click, contact_form_submit).
export function Analytics() {
  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-K34SFM2Q');`}
      </Script>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-DQ9QJK14Q7" strategy="afterInteractive" />
      <Script id="gtag" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-DQ9QJK14Q7');`}
      </Script>
      <Script id="lead-events" strategy="afterInteractive">
        {`(function(){function send(n,p){try{if(typeof window.gtag==="function"){window.gtag("event",n,p)}else{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:n},p))}}catch(e){}}
document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(!a)return;var h=a.getAttribute("href")||"";var p={link_url:h.slice(0,200),link_text:(a.textContent||"").trim().slice(0,100),page_path:location.pathname};
if(/^https?:\\/\\/(wa\\.me|api\\.whatsapp\\.com|(www\\.)?whatsapp\\.com)\\//i.test(h)||/^whatsapp:/i.test(h))send("whatsapp_click",p);
else if(/^tel:/i.test(h))send("phone_click",p);else if(/^mailto:/i.test(h))send("email_click",p);else if(/drive\\.google\\.com\\/file/i.test(h))send("tech_sheet_click",p)},true);
window.addEventListener("bm:contact-form-submit",function(){send("contact_form_submit",{page_path:location.pathname})});})();`}
      </Script>
    </>
  )
}
