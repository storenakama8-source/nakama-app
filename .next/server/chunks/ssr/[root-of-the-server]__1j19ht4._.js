module.exports=[93695,(a,b,c)=>{b.exports=a.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},50640,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"InvariantError",{enumerable:!0,get:function(){return d}});class d extends Error{constructor(a,b){super(`Invariant: ${a.endsWith(".")?a:a+"."} This is a bug in Next.js.`,b),this.name="InvariantError"}}},22734,(a,b,c)=>{b.exports=a.x("fs",()=>require("fs"))},48983,63213,a=>{"use strict";let b=process.env.WORDPRESS_GRAPHQL_URL??"https://admin.nakamastore.ma/graphql"??"https://admin.nakamastore.ma/graphql";async function c(a,c,d){let e,f=new AbortController,g=setTimeout(()=>f.abort(),1e4);try{e=await fetch(b,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:a,variables:c}),signal:f.signal,next:void 0!==d?{revalidate:d}:void 0})}finally{clearTimeout(g)}if(!e.ok)throw Error(`[Nakama] GraphQL HTTP ${e.status} ${e.statusText} — ${b}`);let h=await e.json();if(h.errors?.length){let a=h.errors[0].message;throw(a.toLowerCase().includes("products")||a.toLowerCase().includes("woo")||a.toLowerCase().includes("unknown field"))&&console.error("[Nakama] ⚠️  WooGraphQL may not be active. Enable 'WPGraphQL for WooCommerce' plugin in WordPress admin.","\nGraphQL error:",a),Error(`[Nakama] GraphQL error: ${a}`)}return h.data}let d=`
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
`,e=`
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
`;function f(a){return a?a.replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#(\d+);/g,(a,b)=>String.fromCodePoint(Number(b))).replace(/&#x([0-9a-f]+);/gi,(a,b)=>String.fromCodePoint(parseInt(b,16))).replace(/&amp;/g,"&").replace(/\s+/g," ").trim():""}function g(a){if(!a)return null;let b=f(a),c=b.match(/([\d\s,]+(?:\.\d{1,2})?)/);return c?c[1].replace(/\s/g,"").replace(/\.00$/,"").replace(/,00$/,"").trim():b}function h(){try{let b=a.r(22734),c=a.r(14747).join(process.cwd(),".nakama-cache","products.json");if(!b.existsSync(c))return null;let d=JSON.parse(b.readFileSync(c,"utf-8"));if(Date.now()-d.savedAt>18e5)return null;return d.products}catch{return null}}let i=[{databaseId:35,slug:"display-stand",name:"Katana Stand",price:99,image:null},{databaseId:37,slug:"double-display-stand",name:"Double Katana Stand",price:199,image:null},{databaseId:462,slug:"triple-katana-stand",name:"Triple Katana Stand",price:199,image:null},{databaseId:38,slug:"wall-mount",name:"Wall Stand",price:99,image:null}];async function j(){try{let b=await c(d,void 0,1800),e=b.products?.nodes??[];return e.length>0&&function(b){try{let c=a.r(22734),d=a.r(14747),e=d.join(process.cwd(),".nakama-cache");c.existsSync(e)||c.mkdirSync(e,{recursive:!0}),c.writeFileSync(d.join(e,"products.json"),JSON.stringify({products:b,savedAt:Date.now()}),"utf-8")}catch(a){console.error("[Nakama] Failed to write product cache:",a)}}(e),e}catch(b){console.error("[Nakama] getProducts() failed.",b);let a=h();if(a)return console.log("[Nakama] Using disk-cached product data."),a;return[]}}async function k(){try{let a=(await j()).filter(a=>a.productCategories?.nodes?.some(a=>"accessories"===a.slug||"accessories"===a.name.toLowerCase()));if(!a.length)return i;return a.map(a=>({databaseId:a.databaseId,slug:a.slug,name:a.name,price:parseInt((g(a.price)??"0").replace(/[^0-9]/g,""),10)||0,image:a.image?.sourceUrl??null}))}catch{return i}}async function l(a){try{return(await c(e,{slug:a},1800)).product??null}catch(d){let b=String(d).toLowerCase();if(b.includes("no product id")||b.includes("not found"))return null;console.error(`[Nakama] getProductBySlug("${a}") failed.`,d);let c=h();if(c)return c.find(b=>b.slug===a)??null;return null}}a.s(["formatPrice",0,g,"getAccessoriesProducts",0,k,"getProductBySlug",0,l,"getProducts",0,j,"stripHtml",0,f],48983);var m=a.i(32218);let n=new Set(["accessories","uncategorized","mystery-box"]);function o(a){return a.productCategories?.nodes?.map(a=>a.slug)??[]}function p(a){return o(a).includes("accessories")}function q(a){return o(a).includes("mystery-box")}function r(a){let b=g(a);if(!b)return null;let c=parseInt(b.replace(/[^0-9]/g,""),10);return Number.isFinite(c)&&c>0?c:null}function s(a){let b=r(a.salePrice),c=r(a.regularPrice);return{price:b??r(a.price)??c,compareAt:b&&c&&c>b?c:null}}let t=["display-stand","double-display-stand","triple-katana-stand","wall-mount"];function u(a){let{series:b,character:c}=(0,m.classifyProduct)(o(a).filter(a=>!n.has(a)));return{slug:a.slug,name:a.name,character:c?.fullName,seriesName:b?.name,seriesSlug:b?.slug,characterSlug:c?.slug,price:s(a).price,compareAt:s(a).compareAt,image:a.image?.sourceUrl??null}}a.s(["categorySlugs",0,o,"isAccessory",0,p,"isKatana",0,function(a){return!p(a)&&!q(a)},"isMysteryBox",0,q,"pricing",0,s,"toAccessoryCards",0,function(a){let b=a=>{let b=t.indexOf(a);return -1===b?t.length:b};return a.filter(p).map(u).filter(a=>null!=a.price).sort((a,c)=>b(a.slug)-b(c.slug))},"toKatanaCard",0,u,"toKatanaDetail",0,function(a){var b;let c=u(a),d=[a.image?.sourceUrl,...a.galleryImages?.nodes?.map(a=>a.sourceUrl)??[]].filter((a,b,c)=>!!a&&c.indexOf(a)===b);return{...c,databaseId:a.databaseId,gallery:d,description:(b=a.description)?b.split(/<\/p>|<br\s*\/?>|\n{2,}/i).map(a=>f(a)).filter(a=>a.length>0):[],summary:f(a.shortDescription)}}],63213)},58288,85978,a=>{"use strict";var b=a.i(92277);let c=(0,b.default)("truck",[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]]);a.s(["Truck",0,c],58288);let d=(0,b.default)("shield-check",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);a.s(["ShieldCheck",0,d],85978)},32112,a=>{"use strict";let b=(0,a.i(92277).default)("package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);a.s(["Package",0,b],32112)},11601,a=>{"use strict";var b=a.i(7997),c=a.i(58288),d=a.i(85978),e=a.i(32112);let f=(0,a.i(92277).default)("headset",[["path",{d:"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z",key:"12oyoe"}],["path",{d:"M21 16v2a4 4 0 0 1-4 4h-5",key:"1x7m43"}]]);var g=a.i(32218),h=a.i(39138);let i={truck:c.Truck,shield:d.ShieldCheck,box:e.Package,headset:f};a.s(["default",0,function({className:a}){return(0,b.jsx)("section",{"aria-label":"Why shop with Nakama",className:(0,h.cn)("relative border-y border-white/[0.07] bg-gradient-to-b from-black/40 to-black/70 backdrop-blur-sm",a),children:(0,b.jsx)("ul",{className:"mx-auto grid max-w-5xl grid-cols-4 divide-x divide-white/10 py-5 md:py-7",children:g.TRUST_ITEMS.map(({icon:a,title:c,sub:d})=>{let e=i[a];return(0,b.jsxs)("li",{className:"flex flex-col items-center gap-2 px-1 text-center md:flex-row md:justify-center md:gap-3 md:text-left",children:[(0,b.jsx)(e,{className:"size-7 shrink-0 text-[#F4F1EA] md:size-8",strokeWidth:1.3}),(0,b.jsxs)("p",{className:"text-[0.68rem] leading-tight text-[#F4F1EA]/90 md:text-sm",children:[(0,b.jsx)("span",{className:"block font-medium",children:c}),(0,b.jsx)("span",{className:"block text-[#F4F1EA]/60",children:d})]})]},c)})})})}],11601)},45442,a=>{"use strict";a.s(["default",()=>b]);let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call the default export of [project]/src/components/product/KatanaCard.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/src/components/product/KatanaCard.tsx <module evaluation>","default")},76368,a=>{"use strict";a.s(["default",()=>b]);let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call the default export of [project]/src/components/product/KatanaCard.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/src/components/product/KatanaCard.tsx","default")},59156,a=>{"use strict";a.i(45442);var b=a.i(76368);a.n(b)},37769,a=>{a.v("/_next/static/media/apple-icon.2p3xlfki4oicc.png"+(globalThis.NEXT_CLIENT_ASSET_SUFFIX||""))},9361,a=>{"use strict";let b={src:a.i(37769).default,width:180,height:180};a.s(["default",0,b])},25333,a=>{a.v("/_next/static/media/icon.3t8wxve7ty6ab.png"+(globalThis.NEXT_CLIENT_ASSET_SUFFIX||""))},21646,a=>{"use strict";let b={src:a.i(25333).default,width:512,height:512};a.s(["default",0,b])},10585,a=>{a.v("/_next/static/media/favicon.0y6_yrjigz-3a.ico"+(globalThis.NEXT_CLIENT_ASSET_SUFFIX||""))},68611,a=>{"use strict";let b={src:a.i(10585).default,width:64,height:64};a.s(["default",0,b])},98780,a=>{"use strict";var b=a.i(7997),c=a.i(48983),d=a.i(63213),e=a.i(59156),f=a.i(11601);async function g(){let a=(await (0,c.getProducts)()).filter(d.isMysteryBox).map(d.toKatanaCard).filter(a=>null!=a.price);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("header",{className:"relative isolate overflow-hidden pt-16 md:pt-20",children:[(0,b.jsxs)("div",{className:"relative mx-auto max-w-[1600px]",children:[(0,b.jsxs)("picture",{children:[(0,b.jsx)("source",{media:"(min-width: 768px)",srcSet:"/images/redesign/banner-mystery-box.webp"}),(0,b.jsx)("img",{src:"/images/redesign/banner-mystery-box-sm.webp",alt:"Mystery Box collection",fetchPriority:"high",className:"aspect-[1.55/1] w-full object-cover object-top md:aspect-[2.6/1] md:object-[center_25%] lg:aspect-[3.2/1]"})]}),(0,b.jsx)("div",{"aria-hidden":!0,className:"absolute inset-0 bg-gradient-to-t from-[#070606] via-[#070606]/10 to-transparent"}),(0,b.jsx)("div",{"aria-hidden":!0,className:"absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-[#070606] to-transparent"}),(0,b.jsx)("div",{"aria-hidden":!0,className:"absolute inset-y-0 right-0 w-[8%] bg-gradient-to-l from-[#070606] to-transparent"})]}),(0,b.jsxs)("div",{className:"relative -mt-10 px-5 text-center md:-mt-20",children:[(0,b.jsx)("h1",{className:"nk-display nk-reveal text-[1.75rem] sm:text-4xl md:text-6xl",children:"Mystery Box"}),(0,b.jsx)("div",{"aria-hidden":!0,className:"nk-rule mt-3"}),(0,b.jsx)("p",{className:"mx-auto mt-4 max-w-[44ch] text-[0.98rem] leading-relaxed text-[#F4F1EA]/80 md:text-lg",children:"Feeling lucky? A surprise katana from one of our anime universes."}),(0,b.jsxs)("div",{"aria-hidden":!0,className:"mx-auto mt-5 flex max-w-xs items-center gap-3",children:[(0,b.jsx)("span",{className:"h-px flex-1 bg-gradient-to-r from-transparent to-[var(--gold)]"}),(0,b.jsx)("span",{className:"size-2 rotate-45 border border-[var(--gold)]"}),(0,b.jsx)("span",{className:"h-px flex-1 bg-gradient-to-l from-transparent to-[var(--gold)]"})]})]})]}),(0,b.jsx)("section",{className:"mx-auto max-w-6xl px-3 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14",children:a.length>0?(0,b.jsx)("ul",{className:"grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4",children:a.map(c=>(0,b.jsx)("li",{className:1===a.length?"col-span-2 mx-auto w-full max-w-sm md:col-span-3 lg:col-span-4":void 0,children:(0,b.jsx)(e.default,{product:c})},c.slug))}):(0,b.jsx)("p",{className:"text-center text-[#F4F1EA]/70",children:"The Mystery Box is being prepared. Come back soon."})}),(0,b.jsx)(f.default,{})]})}a.s(["default",0,g,"metadata",0,{title:"Mystery Box — Nakama Store Morocco",description:"A surprise katana from One Piece, Naruto, Bleach or Demon Slayer. Delivery across Morocco, cash on delivery."}])},4357,a=>{a.n(a.i(98780))}];

//# sourceMappingURL=%5Broot-of-the-server%5D__1j19ht4._.js.map