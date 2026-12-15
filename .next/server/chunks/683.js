exports.id=683,exports.ids=[683],exports.modules={47361:(a,b,c)=>{"use strict";c.d(b,{Gx:()=>g,ib:()=>e,yo:()=>f});var d=c(44046);d.Ik({model:d.k5(["black-dragon","white-dragon"],{error:"Please select a model."}),fullName:d.Yj().min(2,"Full name must be at least 2 characters."),phone:d.Yj().min(9,"Please enter a valid phone number.").regex(/^[0-9+\s\-()]+$/,"Invalid phone number format."),email:d.Yj().email("Invalid email address.").optional().or(d.eu("")),city:d.Yj().min(2,"City is required."),address:d.Yj().min(5,"Please enter your full address."),notes:d.Yj().optional()});let e=d.Ik({fullName:d.Yj().trim().min(2,"Full name is required.").max(80),phone:d.Yj().trim().min(9,"Valid phone required.").max(25).regex(/^[0-9+\s\-()]+$/,"Invalid number."),city:d.Yj().trim().min(2,"City is required.").max(60),address:d.Yj().trim().min(5,"Full address is required.").max(200),items:d.YO(d.Ik({slug:d.Yj().regex(/^[a-z0-9-]+$/i).max(120),quantity:d.ai().int().min(1).max(20),options:d.YO(d.Yj().regex(/^[a-z0-9-]+$/i).max(120)).max(10).optional()})).min(1,"Your cart is empty.").max(30),coupon:d.Yj().trim().max(50).optional()}),f=d.Ik({name:d.Yj().trim().min(2).max(80),phone:d.Yj().trim().min(9).max(25).regex(/^[0-9+\s\-()]+$/),city:d.Yj().trim().min(2).max(60),message:d.Yj().trim().max(2e3).optional().default("")}),g=d.Ik({code:d.Yj().trim().min(1).max(50),items:d.YO(d.Ik({slug:d.Yj().regex(/^[a-z0-9-]+$/i).max(120),quantity:d.ai().int().min(1).max(20)})).min(1).max(30)})},53105:(a,b,c)=>{"use strict";c.d(b,{MS:()=>h,eP:()=>g,mU:()=>e,yZ:()=>f});let d=a=>({src:`/images/redesign/${a}.webp`,srcSm:`/images/redesign/${a}-sm.webp`}),e=[{slug:"one-piece",name:"One Piece",tagline:"Legendary katanas inspired by the world of the Straw Hat Pirates.",quote:{text:"Ore wa Monkey D. Luffy! Kaizoku ou ni, ore wa naru",author:"Monkey D. Luffy"},card:d("card-one-piece-zoro"),banner:{...d("banner-one-piece"),src4k:"/images/redesign/banner-one-piece-4k.webp"},glow:"rgba(230, 80, 20, 0.45)",characters:[{slug:"zoro",label:"Zoro",fullName:"Roronoa Zoro"},{slug:"luffy",label:"Luffy",fullName:"Monkey D. Luffy"},{slug:"ace",label:"Ace",fullName:"Portgas D. Ace"},{slug:"law",label:"Law",fullName:"Trafalgar D. Law"},{slug:"shanks",label:"Shanks",fullName:"Akagami no Shanks"},{slug:"admirals",label:"Admirals",fullName:"Marine Admirals"}]},{slug:"demon-slayer",name:"Demon Slayer",tagline:"Authentic katanas inspired by the Demon Slayer Corps.",quote:{text:"Hinokami Kagura… Nichiun no Ryuu",author:"Kamado Tanjiro"},card:d("card-demon-slayer"),banner:d("banner-demon-slayer"),glow:"rgba(215, 20, 60, 0.45)",characters:[{slug:"tanjiro",label:"Tanjiro",fullName:"Tanjiro Kamado"},{slug:"rengoku",label:"Rengoku",fullName:"Kyojuro Rengoku"},{slug:"zenitsu",label:"Zenitsu",fullName:"Zenitsu Agatsuma"},{slug:"shinobu",label:"Shinobu",fullName:"Shinobu Kocho"},{slug:"inosuke",label:"Inosuke",fullName:"Inosuke Hashibira"},{slug:"giyu",label:"Giyu",fullName:"Giyu Tomioka"}]},{slug:"naruto",name:"Naruto",tagline:"Iconic katanas from the world of ninjas and legendary shinobi.",quote:{text:"Kono sekai ni itami wo… SHINRA TENSEI",author:"Pain"},card:d("card-naruto"),banner:{...d("banner-naruto"),src4k:"/images/redesign/banner-naruto-4k.webp"},glow:"rgba(240, 110, 20, 0.45)",characters:[{slug:"sasuke",label:"Sasuke",fullName:"Sasuke Uchiha"},{slug:"itachi",label:"Itachi",fullName:"Itachi Uchiha"},{slug:"minato",label:"Minato",fullName:"Minato Namikaze"},{slug:"naruto-uzumaki",label:"Naruto",fullName:"Naruto Uzumaki"},{slug:"orochimaru",label:"Orochimaru",fullName:"Orochimaru"},{slug:"boruto",label:"Boruto",fullName:"Boruto Uzumaki"}]},{slug:"bleach",name:"Bleach",tagline:"Wield the power of Soul Reapers with our Bleach-inspired katanas.",quote:{text:"Bankai… Katen Kyokotsu Karamatsu Shinju",author:"Shunsui Kyōraku"},card:d("card-bleach"),banner:d("banner-bleach"),glow:"rgba(200, 30, 40, 0.4)",characters:[{slug:"ichigo",label:"Ichigo",fullName:"Ichigo Kurosaki"},{slug:"byakuya",label:"Byakuya",fullName:"Byakuya Kuchiki"},{slug:"aizen",label:"Aizen",fullName:"Sōsuke Aizen"},{slug:"toshiro",label:"Toshiro",fullName:"Tōshirō Hitsugaya"},{slug:"renji",label:"Renji",fullName:"Abarai Renji"}]}],f=a=>e.find(b=>b.slug===a);function g(a){let b=e.find(b=>a.includes(b.slug)),c=(b?b.characters:e.flatMap(a=>a.characters)).find(b=>a.includes(b.slug));return{series:b,character:c}}let h=[{icon:"truck",title:"Fast Delivery",sub:"24–48h Across Morocco"},{icon:"shield",title:"Premium Quality",sub:"& Finish"},{icon:"box",title:"Secure",sub:"Packaging"},{icon:"headset",title:"Dedicated",sub:"Support"}]},74126:(a,b,c)=>{"use strict";function d(a){return a.trim().toLowerCase()}async function e(a){let b=process.env.WC_REST_URL??"https://admin.nakamastore.ma/wp-json/wc/v3";if(!process.env.WC_CONSUMER_KEY)return null;let c=await fetch(`${b}/coupons?code=${encodeURIComponent(a)}`,{headers:{Authorization:"Basic "+Buffer.from(`${process.env.WC_CONSUMER_KEY??""}:${process.env.WC_CONSUMER_SECRET??""}`).toString("base64")},cache:"no-store"});if(!c.ok)throw console.error("[coupon] WooCommerce error",c.status),Error("coupon lookup failed");return(await c.json()).find(b=>d(b.code)===a)??null}c.d(b,{A:()=>g});let f=a=>{let b=parseFloat(a);return Number.isFinite(b)?b:0};async function g(a,b){let c,g=d(a);if(!g||g.length>50)return{ok:!1,error:"Please enter a promo code."};try{c=await e(g)}catch{return{ok:!1,error:"We couldn't check this code right now. Please try again."}}if(!c||"publish"!==c.status)return{ok:!1,error:"This promo code doesn't exist."};if(c.date_expires_gmt&&new Date(`${c.date_expires_gmt}Z`).getTime()<Date.now())return{ok:!1,error:"This promo code has expired."};if(null!=c.usage_limit&&c.usage_count>=c.usage_limit)return{ok:!1,error:"This promo code has already been used up."};let h=b.reduce((a,b)=>a+b.unit*b.quantity,0),i=f(c.minimum_amount),j=f(c.maximum_amount);if(i>0&&h<i)return{ok:!1,error:`This code needs an order of at least ${i} DH.`};if(j>0&&h>j)return{ok:!1,error:`This code is valid for orders up to ${j} DH.`};let k=b.filter(a=>(!c.product_ids.length||null!=a.productId&&c.product_ids.includes(a.productId))&&!(null!=a.productId&&c.excluded_product_ids.includes(a.productId))),l=k.reduce((a,b)=>a+b.unit*b.quantity,0);if(!l&&!c.free_shipping)return{ok:!1,error:"This code doesn't apply to the items in your cart."};let m=f(c.amount),n=0;n=Math.round(Math.min(n="percent"===c.discount_type?l*m/100:"fixed_product"===c.discount_type?k.reduce((a,b)=>a+Math.min(m,b.unit)*b.quantity,0):m,l));let o="percent"===c.discount_type?`−${m}%`:n>0?`−${n} DH`:c.free_shipping?"Free delivery":"";return{ok:!0,code:g,discount:n,freeShipping:!!c.free_shipping,label:o}}},75915:(a,b,c)=>{"use strict";c.d(b,{$g:()=>j,BN:()=>q,M$:()=>r,d$:()=>o,b:()=>s,QZ:()=>i});let d=process.env.WORDPRESS_GRAPHQL_URL??"https://admin.nakamastore.ma/graphql"??"https://admin.nakamastore.ma/graphql";async function e(a,b,c){let e,f=new AbortController,g=setTimeout(()=>f.abort(),1e4);try{e=await fetch(d,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:a,variables:b}),signal:f.signal,next:void 0!==c?{revalidate:c}:void 0})}finally{clearTimeout(g)}if(!e.ok)throw Error(`[Nakama] GraphQL HTTP ${e.status} ${e.statusText} — ${d}`);let h=await e.json();if(h.errors?.length){let a=h.errors[0].message;throw(a.toLowerCase().includes("products")||a.toLowerCase().includes("woo")||a.toLowerCase().includes("unknown field"))&&console.error("[Nakama] ⚠️  WooGraphQL may not be active. Enable 'WPGraphQL for WooCommerce' plugin in WordPress admin.","\nGraphQL error:",a),Error(`[Nakama] GraphQL error: ${a}`)}return h.data}let f=`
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
`;var h=c(83217);function i(a){return a?a.replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#(\d+);/g,(a,b)=>String.fromCodePoint(Number(b))).replace(/&#x([0-9a-f]+);/gi,(a,b)=>String.fromCodePoint(parseInt(b,16))).replace(/&amp;/g,"&").replace(/\s+/g," ").trim():""}function j(a){if(!a)return null;let b=i(a),c=b.match(/([\d\s,]+(?:\.\d{1,2})?)/);return c?c[1].replace(/\s/g,"").replace(/\.00$/,"").replace(/,00$/,"").trim():b}let k=["wado-ichimonji","shusui","sandai-kitetsu","enma","pack-3-zoro","tanjiro-nichirin-katana","rengoku-katana","zenitsu-katana","shinobu-katana"],l=["law-kikoku-katana","shanks-gryphon-katana","byakuya-senbonzakura-katana","aizen-katana","boruto-katana"];function m(){try{let a=c(29021),b=c(33873).join(process.cwd(),".nakama-cache","products.json");if(!a.existsSync(b))return null;let d=JSON.parse(a.readFileSync(b,"utf-8"));if(Date.now()-d.savedAt>18e5)return null;return d.products}catch{return null}}let n=[{databaseId:35,slug:"display-stand",name:"Katana Stand",price:99,image:null},{databaseId:37,slug:"double-display-stand",name:"Double Katana Stand",price:199,image:null},{databaseId:462,slug:"triple-katana-stand",name:"Triple Katana Stand",price:199,image:null},{databaseId:38,slug:"wall-mount",name:"Wall Stand",price:99,image:null}];async function o(){try{var a;let b,d=await e(f,void 0,1800),g=(a=d.products?.nodes??[],b=a=>{let b=l.indexOf(a);if(-1!==b)return k.length+1+b;let c=k.indexOf(a);return -1===c?k.length:c},[...a].sort((a,c)=>b(a.slug)-b(c.slug)));return g.length>0&&function(a){try{let b=c(29021),d=c(33873),e=d.join(process.cwd(),".nakama-cache");b.existsSync(e)||b.mkdirSync(e,{recursive:!0}),b.writeFileSync(d.join(e,"products.json"),JSON.stringify({products:a,savedAt:Date.now()}),"utf-8")}catch(a){console.error("[Nakama] Failed to write product cache:",a)}}(g),g}catch(b){console.error("[Nakama] getProducts() failed.",b);let a=m();if(a)return console.log("[Nakama] Using disk-cached product data."),a;return[]}}function p(a){return a.filter(a=>a.price>0).map(a=>({...a,price:(0,h.OX)(a.price)}))}async function q(){try{let a=(await o()).filter(a=>a.productCategories?.nodes?.some(a=>"accessories"===a.slug||"accessories"===a.name.toLowerCase()));if(!a.length)return p(n);return p(a.map(a=>({databaseId:a.databaseId,slug:a.slug,name:a.name,price:parseInt((j(a.price)??"0").replace(/[^0-9]/g,""),10)||0,image:a.image?.sourceUrl??null})))}catch{return p(n)}}async function r(a){try{return(await e(g,{slug:a},1800)).product??null}catch(d){let b=String(d).toLowerCase();if(b.includes("no product id")||b.includes("not found"))return null;console.error(`[Nakama] getProductBySlug("${a}") failed.`,d);let c=m();if(c)return c.find(b=>b.slug===a)??null;return null}}async function s(a){let b=new Map((await o()).filter(b=>a.includes(b.slug)).map(a=>[a.slug,a])),c=a.filter(a=>!b.has(a));return(await Promise.all(c.map(a=>r(a)))).forEach((a,d)=>a&&b.set(c[d],a)),b}},78335:()=>{},83217:(a,b,c)=>{"use strict";c.d(b,{BZ:()=>d,OX:()=>e,aZ:()=>g});let d=0,e=a=>d??a,f=["black-dragon","white-dragon"],g=a=>f.includes(a)},90666:(a,b,c)=>{"use strict";c.d(b,{UV:()=>i,R9:()=>k,ZC:()=>l,bM:()=>n,bK:()=>m,bZ:()=>p,z1:()=>q,n$:()=>r,_E:()=>s,jW:()=>t});var d=c(75915),e=c(53105);let f=["display-stand","wall-mount","double-display-stand","triple-katana-stand"];function g(a){let b=f.indexOf(a);return -1===b?f.length:b}var h=c(83217);let i={requires:["black-dragon","white-dragon"],giftSlug:"double-display-stand",giftName:"Double Katana Stand"},j=new Set(["accessories","uncategorized","mystery-box"]);function k(a){return a.productCategories?.nodes?.map(a=>a.slug)??[]}function l(a){return k(a).includes("accessories")}function m(a){return k(a).includes("mystery-box")}function n(a){return!l(a)&&!m(a)}function o(a){let b=(0,d.$g)(a);if(!b)return null;let c=parseInt(b.replace(/[^0-9]/g,""),10);return Number.isFinite(c)&&c>0?c:null}function p(a){return"OUT_OF_STOCK"===a.stockStatus}function q(a){let b=o(a.salePrice),c=o(a.regularPrice),d=b??o(a.price)??c;return null!=h.BZ&&(null!=d||n(a)&&null!=(0,e.eP)(k(a)).series)?{price:h.BZ,compareAt:null}:{price:d,compareAt:b&&c&&c>b?c:null}}function r(a){return a.filter(l).map(s).filter(a=>null!=a.price).sort((a,b)=>g(a.slug)-g(b.slug))}function s(a){let{series:b,character:c}=(0,e.eP)(k(a).filter(a=>!j.has(a)));return{slug:a.slug,name:a.name,character:c?.fullName,seriesName:b?.name,seriesSlug:b?.slug,characterSlug:c?.slug,price:q(a).price??(p(a)?0:null),compareAt:q(a).compareAt,image:a.image?.sourceUrl??null,soldOut:p(a)}}function t(a){var b;let c=s(a),e=[a.image?.sourceUrl,...a.galleryImages?.nodes?.map(a=>a.sourceUrl)??[]].filter((a,b,c)=>!!a&&c.indexOf(a)===b);return{...c,databaseId:a.databaseId,gallery:e,description:(b=a.description)?b.split(/<\/p>|<br\s*\/?>|\n{2,}/i).map(a=>(0,d.QZ)(a)).filter(a=>a.length>0):[],summary:(0,d.QZ)(a.shortDescription)}}},96487:()=>{}};