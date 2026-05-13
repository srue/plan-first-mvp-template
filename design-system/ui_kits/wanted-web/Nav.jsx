function TopNav({ active = "채용" }) {
  const items = ["채용", "이벤트", "직군별 연봉", "커리어 성장", "프리랜서", "AI 합격예측"];
  return (
    <nav style={{position:"sticky",top:0,zIndex:30,background:"#fff",borderBottom:"1px solid var(--line-neutral-normal)",height:50,display:"flex",alignItems:"center",padding:"0 32px",gap:32,fontFamily:"var(--font-sans)"}}>
      <a href="#" style={{display:"flex",alignItems:"center",height:50}}>
        <img src="../../assets/logos/wanted-logotype.svg" style={{height:18}} alt="wanted"/>
      </a>
      <div style={{display:"flex",gap:24,alignItems:"center",height:50,flex:1}}>
        {items.map(it => (
          <a key={it} href="#" style={{height:50,display:"flex",alignItems:"center",fontSize:15,fontWeight:active===it?700:500,color:active===it?"#171719":"rgba(46,47,51,0.88)",letterSpacing:"-0.01em",borderBottom:active===it?"2px solid #171719":"2px solid transparent",textDecoration:"none"}}>{it}</a>
        ))}
      </div>
      <div style={{display:"flex",gap:14,alignItems:"center",color:"rgba(46,47,51,0.88)"}}>
        <i data-lucide="search" width="20" height="20"></i>
        <i data-lucide="bell" width="20" height="20"></i>
        <div style={{width:28,height:28,borderRadius:"50%",background:"linear-gradient(135deg,#dcdde0,#c2c4c8)"}}></div>
        <button style={{height:32,padding:"0 14px",borderRadius:8,background:"#0066ff",color:"#fff",border:0,fontWeight:600,fontSize:13,letterSpacing:"0.014em",cursor:"pointer"}}>회원가입/로그인</button>
      </div>
    </nav>
  );
}

function SubNav() {
  const cats = ["전체","개발","경영·비즈니스","마케팅·광고","디자인","영업","고객 서비스·리테일","미디어","HR","게임 제작","엔지니어링·설계","금융","제조·생산","의료·제약·바이오","교육"];
  return (
    <div style={{borderBottom:"1px solid var(--line-neutral-normal)",background:"#fff",padding:"12px 32px",display:"flex",gap:24,overflowX:"auto",fontFamily:"var(--font-sans)",fontSize:14}}>
      {cats.map((c,i)=>(
        <a key={c} href="#" style={{whiteSpace:"nowrap",color:i===0?"#171719":"rgba(46,47,51,0.88)",fontWeight:i===0?700:500,textDecoration:"none",padding:"4px 0",borderBottom:i===0?"2px solid #171719":"2px solid transparent"}}>{c}</a>
      ))}
    </div>
  );
}

function FilterBar() {
  const filters = ["경력 전체","국가","지역 전체","정렬"];
  return (
    <div style={{padding:"16px 32px",display:"flex",gap:8,fontFamily:"var(--font-sans)"}}>
      {filters.map(f => (
        <button key={f} style={{height:38,padding:"0 14px",borderRadius:8,background:"#fff",border:"1px solid rgba(112,115,124,0.22)",fontSize:13,fontWeight:500,color:"rgba(46,47,51,0.88)",display:"flex",alignItems:"center",gap:6,cursor:"pointer"}}>
          {f}
          <i data-lucide="chevron-down" width="14" height="14"></i>
        </button>
      ))}
    </div>
  );
}

window.TopNav = TopNav;
window.SubNav = SubNav;
window.FilterBar = FilterBar;
