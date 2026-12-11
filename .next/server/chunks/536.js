"use strict";exports.id=536,exports.ids=[536],exports.modules={14490:(a,b,c)=>{c.d(b,{cn:()=>f});var d=c(99314),e=c(96862);function f(...a){return(0,e.QP)((0,d.$)(a))}},15570:(a,b,c)=>{c.d(b,{A:()=>l});var d=c(48249),e=c(61666),f=c(48581),g=c(35107),h=c(3661),i=c(35723),j=c(14490);let k={truck:e.A,shield:f.A,box:g.A,headset:h.A};function l({className:a}){return(0,d.jsx)("section",{"aria-label":"Why shop with Nakama",className:(0,j.cn)("relative border-y border-white/[0.07] bg-gradient-to-b from-black/40 to-black/70 backdrop-blur-sm",a),children:(0,d.jsx)("ul",{className:"mx-auto grid max-w-5xl grid-cols-4 divide-x divide-white/10 py-5 md:py-7",children:i.MS.map(({icon:a,title:b,sub:c})=>{let e=k[a];return(0,d.jsxs)("li",{className:"flex flex-col items-center gap-2 px-1 text-center md:flex-row md:justify-center md:gap-3 md:text-left",children:[(0,d.jsx)(e,{className:"size-7 shrink-0 text-[#F4F1EA] md:size-8",strokeWidth:1.3}),(0,d.jsxs)("p",{className:"text-[0.68rem] leading-tight text-[#F4F1EA]/90 md:text-sm",children:[(0,d.jsx)("span",{className:"block font-medium",children:b}),(0,d.jsx)("span",{className:"block text-[#F4F1EA]/60",children:c})]})]},b)})})})}},40480:(a,b,c)=>{c.d(b,{UV:()=>f,R9:()=>h,ZC:()=>i,bM:()=>k,bK:()=>j,z1:()=>m,n$:()=>o,_E:()=>p,jW:()=>q});var d=c(75915),e=c(53105);let f={requires:["black-dragon","white-dragon"],giftSlug:"double-display-stand",giftName:"Double Katana Stand"},g=new Set(["accessories","uncategorized","mystery-box"]);function h(a){return a.productCategories?.nodes?.map(a=>a.slug)??[]}function i(a){return h(a).includes("accessories")}function j(a){return h(a).includes("mystery-box")}function k(a){return!i(a)&&!j(a)}function l(a){let b=(0,d.$g)(a);if(!b)return null;let c=parseInt(b.replace(/[^0-9]/g,""),10);return Number.isFinite(c)&&c>0?c:null}function m(a){let b=l(a.salePrice),c=l(a.regularPrice);return{price:b??l(a.price)??c,compareAt:b&&c&&c>b?c:null}}let n=["display-stand","double-display-stand","triple-katana-stand","wall-mount"];function o(a){let b=a=>{let b=n.indexOf(a);return -1===b?n.length:b};return a.filter(i).map(p).filter(a=>null!=a.price).sort((a,c)=>b(a.slug)-b(c.slug))}function p(a){let{series:b,character:c}=(0,e.eP)(h(a).filter(a=>!g.has(a)));return{slug:a.slug,name:a.name,character:c?.fullName,seriesName:b?.name,seriesSlug:b?.slug,characterSlug:c?.slug,price:m(a).price,compareAt:m(a).compareAt,image:a.image?.sourceUrl??null}}function q(a){var b;let c=p(a),e=[a.image?.sourceUrl,...a.galleryImages?.nodes?.map(a=>a.sourceUrl)??[]].filter((a,b,c)=>!!a&&c.indexOf(a)===b);return{...c,databaseId:a.databaseId,gallery:e,description:(b=a.description)?b.split(/<\/p>|<br\s*\/?>|\n{2,}/i).map(a=>(0,d.QZ)(a)).filter(a=>a.length>0):[],summary:(0,d.QZ)(a.shortDescription)}}},68258:(a,b,c)=>{c.d(b,{default:()=>s});var d=c(48249),e=c(67484),f=c(2116),g=c.n(f),h=c(81220),i=c(16795),j=c(2372),k=c(90707),l=c(21262),m=c(14490);let n="nakama-wishlist",o="nakama-wishlist-change";function p(a){try{let b=JSON.parse(a);return Array.isArray(b)?b:[]}catch{return[]}}function q(){try{return localStorage.getItem(n)??"[]"}catch{return"[]"}}function r(a){return window.addEventListener("storage",a),window.addEventListener(o,a),()=>{window.removeEventListener("storage",a),window.removeEventListener(o,a)}}function s({product:a,showSeries:b=!1,showWishlist:c=!0}){let{addToCart:f}=(0,l._)(),t=p((0,e.useSyncExternalStore)(r,q,()=>"[]")).includes(a.slug),u=`/product/${a.slug}`;return(0,d.jsxs)("article",{className:"nk-card group flex flex-col",children:[(0,d.jsxs)(g(),{href:u,className:"relative block aspect-[4/3] overflow-hidden",tabIndex:-1,"aria-hidden":!0,children:[a.image?(0,d.jsx)(h.default,{src:a.image,alt:"",fill:!0,sizes:"(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw",className:"object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"}):(0,d.jsx)("div",{className:"absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(215,20,31,0.25),transparent_65%)]"}),(0,d.jsx)("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--ink)] to-transparent"})]}),c&&(0,d.jsx)("button",{type:"button",onClick:function(){let b=p(q()),c=t?b.filter(b=>b!==a.slug):[...b,a.slug];try{localStorage.setItem(n,JSON.stringify(c))}catch{}window.dispatchEvent(new Event(o))},"aria-pressed":t,"aria-label":t?`Remove ${a.name} from wishlist`:`Add ${a.name} to wishlist`,className:"absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-black/25 backdrop-blur-sm transition hover:bg-black/50",children:(0,d.jsx)(i.A,{className:(0,m.cn)("size-[18px] transition",t?"fill-[var(--blood)] text-[var(--blood)]":"text-white"),strokeWidth:1.8})}),(0,d.jsxs)("div",{className:"flex flex-1 flex-col gap-1 px-3 pb-3 pt-1 md:px-4 md:pb-4",children:[(0,d.jsx)("h3",{className:"text-[0.95rem] font-semibold leading-snug text-[#F4F1EA] md:text-base",children:(0,d.jsx)(g(),{href:u,className:"hover:text-white focus-visible:underline",children:a.name})}),a.character&&(0,d.jsxs)("p",{className:"text-[0.78rem] leading-tight text-[#F4F1EA]/65 md:text-[0.82rem]",children:["(",a.character,")"]}),b&&a.seriesName&&(0,d.jsx)("p",{className:"mt-1 text-[0.6rem] uppercase tracking-[0.24em] text-[#F4F1EA]/45",children:a.seriesName}),(0,d.jsxs)("div",{className:"mt-auto flex items-end justify-between gap-2 pt-2",children:[(0,d.jsx)("p",{className:"text-lg font-bold tracking-wide text-[#F4F1EA] md:text-xl",children:null!=a.price?(0,d.jsxs)(d.Fragment,{children:[a.price,(0,d.jsx)("span",{className:"ml-1 text-[0.8em]",children:"DH"}),a.compareAt?(0,d.jsxs)("s",{className:"ml-2 align-middle text-xs font-normal text-white/40",children:[a.compareAt," DH"]}):null]}):(0,d.jsx)("span",{className:"text-sm font-normal text-[#F4F1EA]/50",children:"Price on request"})}),(0,d.jsx)("button",{type:"button",onClick:function(){null!=a.price&&(f({slug:a.slug,name:a.name,nameAr:"",nameJa:"",price:a.price,image:a.image}),k.o.success(`${a.name} added to cart`))},disabled:null==a.price,className:"btn-blood-icon disabled:opacity-40","aria-label":`Add ${a.name} to cart`,children:(0,d.jsx)(j.A,{className:"size-[18px]",strokeWidth:2})})]})]})]})}},75915:(a,b,c)=>{c.d(b,{$g:()=>i,BN:()=>m,M$:()=>n,d$:()=>l,QZ:()=>h});let d=process.env.WORDPRESS_GRAPHQL_URL??"https://admin.nakamastore.ma/graphql"??"https://admin.nakamastore.ma/graphql";async function e(a,b,c){let e,f=new AbortController,g=setTimeout(()=>f.abort(),1e4);try{e=await fetch(d,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:a,variables:b}),signal:f.signal,next:void 0!==c?{revalidate:c}:void 0})}finally{clearTimeout(g)}if(!e.ok)throw Error(`[Nakama] GraphQL HTTP ${e.status} ${e.statusText} — ${d}`);let h=await e.json();if(h.errors?.length){let a=h.errors[0].message;throw(a.toLowerCase().includes("products")||a.toLowerCase().includes("woo")||a.toLowerCase().includes("unknown field"))&&console.error("[Nakama] ⚠️  WooGraphQL may not be active. Enable 'WPGraphQL for WooCommerce' plugin in WordPress admin.","\nGraphQL error:",a),Error(`[Nakama] GraphQL error: ${a}`)}return h.data}let f=`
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
      }
      ... on VariableProduct {
        price
        regularPrice
        salePrice
      }
    }
  }
`;function h(a){return a?a.replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#(\d+);/g,(a,b)=>String.fromCodePoint(Number(b))).replace(/&#x([0-9a-f]+);/gi,(a,b)=>String.fromCodePoint(parseInt(b,16))).replace(/&amp;/g,"&").replace(/\s+/g," ").trim():""}function i(a){if(!a)return null;let b=h(a),c=b.match(/([\d\s,]+(?:\.\d{1,2})?)/);return c?c[1].replace(/\s/g,"").replace(/\.00$/,"").replace(/,00$/,"").trim():b}function j(){try{let a=c(29021),b=c(33873).join(process.cwd(),".nakama-cache","products.json");if(!a.existsSync(b))return null;let d=JSON.parse(a.readFileSync(b,"utf-8"));if(Date.now()-d.savedAt>18e5)return null;return d.products}catch{return null}}let k=[{databaseId:35,slug:"display-stand",name:"Katana Stand",price:99,image:null},{databaseId:37,slug:"double-display-stand",name:"Double Katana Stand",price:199,image:null},{databaseId:462,slug:"triple-katana-stand",name:"Triple Katana Stand",price:199,image:null},{databaseId:38,slug:"wall-mount",name:"Wall Stand",price:99,image:null}];async function l(){try{let a=await e(f,void 0,1800),b=a.products?.nodes??[];return b.length>0&&function(a){try{let b=c(29021),d=c(33873),e=d.join(process.cwd(),".nakama-cache");b.existsSync(e)||b.mkdirSync(e,{recursive:!0}),b.writeFileSync(d.join(e,"products.json"),JSON.stringify({products:a,savedAt:Date.now()}),"utf-8")}catch(a){console.error("[Nakama] Failed to write product cache:",a)}}(b),b}catch(b){console.error("[Nakama] getProducts() failed.",b);let a=j();if(a)return console.log("[Nakama] Using disk-cached product data."),a;return[]}}async function m(){try{let a=(await l()).filter(a=>a.productCategories?.nodes?.some(a=>"accessories"===a.slug||"accessories"===a.name.toLowerCase()));if(!a.length)return k;return a.map(a=>({databaseId:a.databaseId,slug:a.slug,name:a.name,price:parseInt((i(a.price)??"0").replace(/[^0-9]/g,""),10)||0,image:a.image?.sourceUrl??null}))}catch{return k}}async function n(a){try{return(await e(g,{slug:a},1800)).product??null}catch(d){let b=String(d).toLowerCase();if(b.includes("no product id")||b.includes("not found"))return null;console.error(`[Nakama] getProductBySlug("${a}") failed.`,d);let c=j();if(c)return c.find(b=>b.slug===a)??null;return null}}}};