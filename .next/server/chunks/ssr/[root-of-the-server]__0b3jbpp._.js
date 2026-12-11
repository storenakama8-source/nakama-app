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
`;function f(a){return a?a.replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#(\d+);/g,(a,b)=>String.fromCodePoint(Number(b))).replace(/&#x([0-9a-f]+);/gi,(a,b)=>String.fromCodePoint(parseInt(b,16))).replace(/&amp;/g,"&").replace(/\s+/g," ").trim():""}function g(a){if(!a)return null;let b=f(a),c=b.match(/([\d\s,]+(?:\.\d{1,2})?)/);return c?c[1].replace(/\s/g,"").replace(/\.00$/,"").replace(/,00$/,"").trim():b}function h(){try{let b=a.r(22734),c=a.r(14747).join(process.cwd(),".nakama-cache","products.json");if(!b.existsSync(c))return null;let d=JSON.parse(b.readFileSync(c,"utf-8"));if(Date.now()-d.savedAt>18e5)return null;return d.products}catch{return null}}let i=[{databaseId:35,slug:"display-stand",name:"Katana Stand",price:99,image:null},{databaseId:37,slug:"double-display-stand",name:"Double Katana Stand",price:199,image:null},{databaseId:462,slug:"triple-katana-stand",name:"Triple Katana Stand",price:199,image:null},{databaseId:38,slug:"wall-mount",name:"Wall Stand",price:99,image:null}];async function j(){try{let b=await c(d,void 0,1800),e=b.products?.nodes??[];return e.length>0&&function(b){try{let c=a.r(22734),d=a.r(14747),e=d.join(process.cwd(),".nakama-cache");c.existsSync(e)||c.mkdirSync(e,{recursive:!0}),c.writeFileSync(d.join(e,"products.json"),JSON.stringify({products:b,savedAt:Date.now()}),"utf-8")}catch(a){console.error("[Nakama] Failed to write product cache:",a)}}(e),e}catch(b){console.error("[Nakama] getProducts() failed.",b);let a=h();if(a)return console.log("[Nakama] Using disk-cached product data."),a;return[]}}async function k(){try{let a=(await j()).filter(a=>a.productCategories?.nodes?.some(a=>"accessories"===a.slug||"accessories"===a.name.toLowerCase()));if(!a.length)return i;return a.map(a=>({databaseId:a.databaseId,slug:a.slug,name:a.name,price:parseInt((g(a.price)??"0").replace(/[^0-9]/g,""),10)||0,image:a.image?.sourceUrl??null}))}catch{return i}}async function l(a){try{return(await c(e,{slug:a},1800)).product??null}catch(d){let b=String(d).toLowerCase();if(b.includes("no product id")||b.includes("not found"))return null;console.error(`[Nakama] getProductBySlug("${a}") failed.`,d);let c=h();if(c)return c.find(b=>b.slug===a)??null;return null}}a.s(["formatPrice",0,g,"getAccessoriesProducts",0,k,"getProductBySlug",0,l,"getProducts",0,j,"stripHtml",0,f],48983);var m=a.i(32218);let n=new Set(["accessories","uncategorized","mystery-box"]);function o(a){return a.productCategories?.nodes?.map(a=>a.slug)??[]}function p(a){return o(a).includes("accessories")}function q(a){return o(a).includes("mystery-box")}function r(a){let b=g(a);if(!b)return null;let c=parseInt(b.replace(/[^0-9]/g,""),10);return Number.isFinite(c)&&c>0?c:null}function s(a){let b=r(a.salePrice),c=r(a.regularPrice);return{price:b??r(a.price)??c,compareAt:b&&c&&c>b?c:null}}let t=["display-stand","double-display-stand","triple-katana-stand","wall-mount"];function u(a){let{series:b,character:c}=(0,m.classifyProduct)(o(a).filter(a=>!n.has(a)));return{slug:a.slug,name:a.name,character:c?.fullName,seriesName:b?.name,seriesSlug:b?.slug,characterSlug:c?.slug,price:s(a).price,compareAt:s(a).compareAt,image:a.image?.sourceUrl??null}}a.s(["categorySlugs",0,o,"isAccessory",0,p,"isKatana",0,function(a){return!p(a)&&!q(a)},"isMysteryBox",0,q,"pricing",0,s,"toAccessoryCards",0,function(a){let b=a=>{let b=t.indexOf(a);return -1===b?t.length:b};return a.filter(p).map(u).filter(a=>null!=a.price).sort((a,c)=>b(a.slug)-b(c.slug))},"toKatanaCard",0,u,"toKatanaDetail",0,function(a){var b;let c=u(a),d=[a.image?.sourceUrl,...a.galleryImages?.nodes?.map(a=>a.sourceUrl)??[]].filter((a,b,c)=>!!a&&c.indexOf(a)===b);return{...c,databaseId:a.databaseId,gallery:d,description:(b=a.description)?b.split(/<\/p>|<br\s*\/?>|\n{2,}/i).map(a=>f(a)).filter(a=>a.length>0):[],summary:f(a.shortDescription)}}],63213)},25333,a=>{a.v("/_next/static/media/icon.3t8wxve7ty6ab.png"+(globalThis.NEXT_CLIENT_ASSET_SUFFIX||""))},21646,a=>{"use strict";let b={src:a.i(25333).default,width:512,height:512};a.s(["default",0,b])},37769,a=>{a.v("/_next/static/media/apple-icon.2p3xlfki4oicc.png"+(globalThis.NEXT_CLIENT_ASSET_SUFFIX||""))},9361,a=>{"use strict";let b={src:a.i(37769).default,width:180,height:180};a.s(["default",0,b])},10585,a=>{a.v("/_next/static/media/favicon.0y6_yrjigz-3a.ico"+(globalThis.NEXT_CLIENT_ASSET_SUFFIX||""))},68611,a=>{"use strict";let b={src:a.i(10585).default,width:64,height:64};a.s(["default",0,b])},11746,a=>{"use strict";a.s(["default",()=>b]);let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call the default export of [project]/src/app/product/[slug]/ProductPageClient.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/src/app/product/[slug]/ProductPageClient.tsx <module evaluation>","default")},7710,a=>{"use strict";a.s(["default",()=>b]);let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call the default export of [project]/src/app/product/[slug]/ProductPageClient.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/src/app/product/[slug]/ProductPageClient.tsx","default")},26507,a=>{"use strict";a.i(11746);var b=a.i(7710);a.n(b)},81209,a=>{"use strict";var b=a.i(7997);a.i(70396);var c=a.i(73727),d=a.i(48983),e=a.i(63213);let f={"pack-3-zoro":{pick:3,options:[{slug:"wado-ichimonji",name:"Wado Ichimonji"},{slug:"enma",name:"Enma"},{slug:"sandai-kitetsu",name:"Sandai Kitetsu"},{slug:"shusui",name:"Shusui"}]}};var g=a.i(26507);async function h({params:a}){let b=await (0,d.getProductBySlug)((await a).slug);if(!b)return{};let c=(0,e.toKatanaDetail)(b);return{title:`${c.name}${c.character?` (${c.character})`:""} — Nakama Store Morocco`,description:c.summary||`${c.name}${c.seriesName?` — ${c.seriesName} katana`:""}. Delivery across Morocco, cash on delivery.`,openGraph:c.image?{images:[c.image]}:void 0}}async function i({params:a}){let{slug:h}=await a,j=await (0,d.getProductBySlug)(h);j||(0,c.notFound)();let k=(0,e.isAccessory)(j),l=(0,e.toKatanaDetail)(j);k&&null==l.price&&(0,c.notFound)();let m=await (0,d.getProducts)(),n=f[h],o=n&&{pick:n.pick,options:n.options.map(a=>({...a,image:m.find(b=>b.slug===a.slug)?.image?.sourceUrl??null}))};if(k){let a=(0,e.toAccessoryCards)(m).filter(a=>a.slug!==h).slice(0,4);return(0,b.jsx)(g.default,{product:l,related:a,accessory:!0})}let p=m.filter(a=>(0,e.isKatana)(a)&&a.slug!==h).map(e.toKatanaCard),q=[...p.filter(a=>l.seriesSlug&&a.seriesSlug===l.seriesSlug),...p.filter(a=>!l.seriesSlug||a.seriesSlug!==l.seriesSlug)].slice(0,4);return(0,b.jsx)(g.default,{product:l,related:q,pack:o})}a.s(["default",0,i,"generateMetadata",0,h],81209)},15240,a=>{a.n(a.i(81209))}];

//# sourceMappingURL=%5Broot-of-the-server%5D__0b3jbpp._.js.map