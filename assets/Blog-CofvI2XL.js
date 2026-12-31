import{r,j as s,L as d}from"./vendor-cHNNFzQY.js";import{c as n,a as g}from"./sanityClient-D19_6zqS.js";import{P as x}from"./PageHero-BqzY7svO.js";import{c as h}from"./fab-16-BVSPmHZj.js";import"./index-MJ37MKEz.js";const p=g(n),u=t=>p.image(t);function w(){const[t,c]=r.useState([]),[i,l]=r.useState(!0);r.useEffect(()=>{n.fetch(`*[_type == "post"] | order(date desc){
          _id,
          title,
          "slug": slug.current,
          tag,
          date,
          excerpt,
          mainImage
        }`).then(e=>{c(e||[]),l(!1)}).catch(()=>l(!1))},[]);const o=(e,a,m)=>u(e.mainImage).width(a).height(m).auto("format").quality(78).url();return s.jsxs(s.Fragment,{children:[s.jsx(x,{lines:["Build logs"],image:h,focus:"50% 50%",description:"Notes from the workshop and the flying field."}),s.jsxs("section",{className:"wrap",children:[i&&s.jsx("div",{className:"h-72 animate-pulse bg-panel"}),!i&&t.length===0&&s.jsx("p",{className:"py-16 text-center text-xl text-inkdim",children:"No posts to show right now. Please check back soon."}),s.jsx("div",{className:"posts",children:t.map((e,a)=>s.jsxs(d,{to:`/blog/${e.slug}`,"data-rise":"",className:"post",children:[e.mainImage&&s.jsx("img",{src:a?o(e,900,620):o(e,1600,900),alt:"",loading:a?"lazy":"eager"}),s.jsxs("span",{className:"post-text",children:[s.jsx("span",{className:"font-semibold text-inkdim",children:[e.tag,e.date].filter(Boolean).join(", ")}),s.jsx("b",{children:e.title}),e.excerpt&&s.jsx("span",{className:"post-more",children:e.excerpt})]})]},e._id))})]})]})}export{w as default};
