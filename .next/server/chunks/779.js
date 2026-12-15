"use strict";exports.id=779,exports.ids=[779],exports.modules={14490:(a,b,c)=>{c.d(b,{cn:()=>f});var d=c(99314),e=c(96862);function f(...a){return(0,e.QP)((0,d.$)(a))}},68258:(a,b,c)=>{c.r(b),c.d(b,{default:()=>s});var d=c(48249),e=c(67484),f=c(2116),g=c.n(f),h=c(81220),i=c(16795),j=c(2372),k=c(90707),l=c(21262),m=c(14490);let n="nakama-wishlist",o="nakama-wishlist-change";function p(a){try{let b=JSON.parse(a);return Array.isArray(b)?b:[]}catch{return[]}}function q(){try{return localStorage.getItem(n)??"[]"}catch{return"[]"}}function r(a){return window.addEventListener("storage",a),window.addEventListener(o,a),()=>{window.removeEventListener("storage",a),window.removeEventListener(o,a)}}function s({product:a,showSeries:b=!1,showWishlist:c=!0}){let{addToCart:f}=(0,l._)(),t=p((0,e.useSyncExternalStore)(r,q,()=>"[]")).includes(a.slug),u=null!=a.price&&!a.soldOut,v=`/product/${a.slug}`;return(0,d.jsxs)("article",{className:"nk-card group flex flex-col",children:[(0,d.jsxs)(g(),{href:v,className:"relative block aspect-[4/3] overflow-hidden",tabIndex:-1,"aria-hidden":!0,children:[a.image?(0,d.jsx)(h.default,{src:a.image,alt:"",fill:!0,sizes:"(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw",className:(0,m.cn)("object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]",a.soldOut&&"opacity-60 grayscale-[60%]")}):(0,d.jsx)("div",{className:"absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(215,20,31,0.25),transparent_65%)]"}),a.soldOut&&(0,d.jsx)("span",{className:"absolute left-2.5 top-2.5 z-10 rounded-full bg-black/75 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-white ring-1 ring-white/25",children:"Sold out"}),(0,d.jsx)("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--ink)] to-transparent"})]}),c&&(0,d.jsx)("button",{type:"button",onClick:function(){let b=p(q()),c=t?b.filter(b=>b!==a.slug):[...b,a.slug];try{localStorage.setItem(n,JSON.stringify(c))}catch{}window.dispatchEvent(new Event(o))},"aria-pressed":t,"aria-label":t?`Remove ${a.name} from wishlist`:`Add ${a.name} to wishlist`,className:"absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-black/25 backdrop-blur-sm transition hover:bg-black/50",children:(0,d.jsx)(i.A,{className:(0,m.cn)("size-[18px] transition",t?"fill-[var(--blood)] text-[var(--blood)]":"text-white"),strokeWidth:1.8})}),(0,d.jsxs)("div",{className:"flex flex-1 flex-col gap-1 px-3 pb-3 pt-1 md:px-4 md:pb-4",children:[(0,d.jsx)("h3",{className:"text-[0.95rem] font-semibold leading-snug text-[#F4F1EA] md:text-base",children:(0,d.jsx)(g(),{href:v,className:"hover:text-white focus-visible:underline",children:a.name})}),a.character&&(0,d.jsxs)("p",{className:"text-[0.78rem] leading-tight text-[#F4F1EA]/65 md:text-[0.82rem]",children:["(",a.character,")"]}),b&&a.seriesName&&(0,d.jsx)("p",{className:"mt-1 text-[0.6rem] uppercase tracking-[0.24em] text-[#F4F1EA]/45",children:a.seriesName}),(0,d.jsxs)("div",{className:"mt-auto flex items-end justify-between gap-2 pt-2",children:[(0,d.jsx)("p",{className:"text-lg font-bold tracking-wide text-[#F4F1EA] md:text-xl",children:null!=a.price?(0,d.jsxs)(d.Fragment,{children:[a.price,(0,d.jsx)("span",{className:"ml-1 text-[0.8em]",children:"DH"}),a.compareAt?(0,d.jsxs)("s",{className:"ml-2 align-middle text-xs font-normal text-white/40",children:[a.compareAt," DH"]}):null]}):(0,d.jsx)("span",{className:"text-sm font-normal text-[#F4F1EA]/50",children:"Price on request"})}),(0,d.jsx)("button",{type:"button",onClick:function(){u&&null!=a.price&&(f({slug:a.slug,name:a.name,nameAr:"",nameJa:"",price:a.price,image:a.image}),k.o.success(`${a.name} added to cart`))},disabled:!u,className:"btn-blood-icon disabled:cursor-not-allowed disabled:opacity-40","aria-label":a.soldOut?`${a.name} is sold out`:`Add ${a.name} to cart`,children:(0,d.jsx)(j.A,{className:"size-[18px]",strokeWidth:2})})]})]})]})}},75915:(a,b,c)=>{c.d(b,{$g:()=>j,BN:()=>q,M$:()=>r,d$:()=>o,b:()=>s,QZ:()=>i});let d=process.env.WORDPRESS_GRAPHQL_URL??"https://admin.nakamastore.ma/graphql"??"https://admin.nakamastore.ma/graphql";async function e(a,b,c){let e,f=new AbortController,g=setTimeout(()=>f.abort(),1e4);try{e=await fetch(d,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:a,variables:b}),signal:f.signal,next:void 0!==c?{revalidate:c}:void 0})}finally{clearTimeout(g)}if(!e.ok)throw Error(`[Nakama] GraphQL HTTP ${e.status} ${e.statusText} — ${d}`);let h=await e.json();if(h.errors?.length){let a=h.errors[0].message;throw(a.toLowerCase().includes("products")||a.toLowerCase().includes("woo")||a.toLowerCase().includes("unknown field"))&&console.error("[Nakama] ⚠️  WooGraphQL may not be active. Enable 'WPGraphQL for WooCommerce' plugin in WordPress admin.","\nGraphQL error:",a),Error(`[Nakama] GraphQL error: ${a}`)}return h.data}let f=`
  query GetProducts {
    products(first: 100, where: { status: "publish" }) {
      nodes {
        id
        databaseId
        name
        slug
        description
        shortDescription
        image {
          sourceUrl
        }
        galleryImages {
          nodes {
            sourceUrl
          }
        }
        productCategories {
          nodes {
            name
            slug
          }
        }
        ... on SimpleProduct {
          price
          regularPrice
          salePrice
          stockStatus
        }
        ... on VariableProduct {
          price
          regularPrice
          salePrice
        }
      }
    }
  }
`,g=`
  query GetProductBySlug($slug: ID!) {
    product(id: $slug, idType: SLUG) {
      id
      databaseId
      name
      slug
      description
      shortDescription
      image {
        sourceUrl
      }
      galleryImages {
        nodes {
          sourceUrl
        }
      }
      productCategories {
        nodes {
          name
          slug
        }
      }
      ... on SimpleProduct {
        price
        regularPrice
        salePrice
        stockStatus
      }
      ... on VariableProduct {
        price
        regularPrice
        salePrice
      }
    }
  }
`;var h=c(83217);function i(a){return a?a.replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#(\d+);/g,(a,b)=>String.fromCodePoint(Number(b))).replace(/&#x([0-9a-f]+);/gi,(a,b)=>String.fromCodePoint(parseInt(b,16))).replace(/&amp;/g,"&").replace(/\s+/g," ").trim():""}function j(a){if(!a)return null;let b=i(a),c=b.match(/([\d\s,]+(?:\.\d{1,2})?)/);return c?c[1].replace(/\s/g,"").replace(/\.00$/,"").replace(/,00$/,"").trim():b}let k=["wado-ichimonji","shusui","sandai-kitetsu","enma","pack-3-zoro","tanjiro-nichirin-katana","rengoku-katana","zenitsu-katana","shinobu-katana"],l=["law-kikoku-katana","shanks-gryphon-katana","byakuya-senbonzakura-katana","aizen-katana","boruto-katana"];function m(){try{let a=c(29021),b=c(33873).join(process.cwd(),".nakama-cache","products.json");if(!a.existsSync(b))return null;let d=JSON.parse(a.readFileSync(b,"utf-8"));if(Date.now()-d.savedAt>18e5)return null;return d.products}catch{return null}}let n=[{databaseId:35,slug:"display-stand",name:"Katana Stand",price:99,image:null},{databaseId:37,slug:"double-display-stand",name:"Double Katana Stand",price:199,image:null},{databaseId:462,slug:"triple-katana-stand",name:"Triple Katana Stand",price:199,image:null},{databaseId:38,slug:"wall-mount",name:"Wall Stand",price:99,image:null}];async function o(){try{var a;let b,d=await e(f,void 0,1800),g=(a=d.products?.nodes??[],b=a=>{let b=l.indexOf(a);if(-1!==b)return k.length+1+b;let c=k.indexOf(a);return -1===c?k.length:c},[...a].sort((a,c)=>b(a.slug)-b(c.slug)));return g.length>0&&function(a){try{let b=c(29021),d=c(33873),e=d.join(process.cwd(),".nakama-cache");b.existsSync(e)||b.mkdirSync(e,{recursive:!0}),b.writeFileSync(d.join(e,"products.json"),JSON.stringify({products:a,savedAt:Date.now()}),"utf-8")}catch(a){console.error("[Nakama] Failed to write product cache:",a)}}(g),g}catch(b){console.error("[Nakama] getProducts() failed.",b);let a=m();if(a)return console.log("[Nakama] Using disk-cached product data."),a;return[]}}function p(a){return a.filter(a=>a.price>0).map(a=>({...a,price:(0,h.OX)(a.price)}))}async function q(){try{let a=(await o()).filter(a=>a.productCategories?.nodes?.some(a=>"accessories"===a.slug||"accessories"===a.name.toLowerCase()));if(!a.length)return p(n);return p(a.map(a=>({databaseId:a.databaseId,slug:a.slug,name:a.name,price:parseInt((j(a.price)??"0").replace(/[^0-9]/g,""),10)||0,image:a.image?.sourceUrl??null})))}catch{return p(n)}}async function r(a){try{return(await e(g,{slug:a},1800)).product??null}catch(d){let b=String(d).toLowerCase();if(b.includes("no product id")||b.includes("not found"))return null;console.error(`[Nakama] getProductBySlug("${a}") failed.`,d);let c=m();if(c)return c.find(b=>b.slug===a)??null;return null}}async function s(a){let b=new Map((await o()).filter(b=>a.includes(b.slug)).map(a=>[a.slug,a])),c=a.filter(a=>!b.has(a));return(await Promise.all(c.map(a=>r(a)))).forEach((a,d)=>a&&b.set(c[d],a)),b}},83217:(a,b,c)=>{c.d(b,{BZ:()=>d,OX:()=>e,aZ:()=>g});let d=0,e=a=>d??a,f=["black-dragon","white-dragon"],g=a=>f.includes(a)},90666:(a,b,c)=>{c.d(b,{UV:()=>i,R9:()=>k,ZC:()=>l,bM:()=>n,bK:()=>m,bZ:()=>p,z1:()=>q,n$:()=>r,_E:()=>s,jW:()=>t});var d=c(75915),e=c(53105);let f=["display-stand","wall-mount","double-display-stand","triple-katana-stand"];function g(a){let b=f.indexOf(a);return -1===b?f.length:b}var h=c(83217);let i={requires:["black-dragon","white-dragon"],giftSlug:"double-display-stand",giftName:"Double Katana Stand"},j=new Set(["accessories","uncategorized","mystery-box"]);function k(a){return a.productCategories?.nodes?.map(a=>a.slug)??[]}function l(a){return k(a).includes("accessories")}function m(a){return k(a).includes("mystery-box")}function n(a){return!l(a)&&!m(a)}function o(a){let b=(0,d.$g)(a);if(!b)return null;let c=parseInt(b.replace(/[^0-9]/g,""),10);return Number.isFinite(c)&&c>0?c:null}function p(a){return"OUT_OF_STOCK"===a.stockStatus}function q(a){let b=o(a.salePrice),c=o(a.regularPrice),d=b??o(a.price)??c;return null!=h.BZ&&(null!=d||n(a)&&null!=(0,e.eP)(k(a)).series)?{price:h.BZ,compareAt:null}:{price:d,compareAt:b&&c&&c>b?c:null}}function r(a){return a.filter(l).map(s).filter(a=>null!=a.price).sort((a,b)=>g(a.slug)-g(b.slug))}function s(a){let{series:b,character:c}=(0,e.eP)(k(a).filter(a=>!j.has(a)));return{slug:a.slug,name:a.name,character:c?.fullName,seriesName:b?.name,seriesSlug:b?.slug,characterSlug:c?.slug,price:q(a).price??(p(a)?0:null),compareAt:q(a).compareAt,image:a.image?.sourceUrl??null,soldOut:p(a)}}function t(a){var b;let c=s(a),e=[a.image?.sourceUrl,...a.galleryImages?.nodes?.map(a=>a.sourceUrl)??[]].filter((a,b,c)=>!!a&&c.indexOf(a)===b);return{...c,databaseId:a.databaseId,gallery:e,description:(b=a.description)?b.split(/<\/p>|<br\s*\/?>|\n{2,}/i).map(a=>(0,d.QZ)(a)).filter(a=>a.length>0):[],summary:(0,d.QZ)(a.shortDescription)}}}};