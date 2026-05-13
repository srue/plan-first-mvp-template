function JobCard({ logo, title, company, location, bonus = null, tag = null, saved = false, onToggle }) {
  return (
    <div style={{background:"#fff",borderRadius:8,overflow:"hidden",cursor:"pointer",fontFamily:"var(--font-sans)",position:"relative"}}>
      <div style={{aspectRatio:"3/4",background:logo || "linear-gradient(135deg,#ebebec,#dcdde0)",position:"relative",borderRadius:8,backgroundSize:"cover",backgroundPosition:"center"}}>
        <button onClick={onToggle} style={{position:"absolute",right:10,bottom:10,width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,0.92)",border:0,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",backdropFilter:"blur(4px)"}}>
          <i data-lucide="bookmark" width="16" height="16" style={{color: saved ? "#0066ff" : "rgba(55,56,60,0.61)", fill: saved ? "#0066ff" : "none"}}></i>
        </button>
        {tag && <span style={{position:"absolute",left:10,top:10,height:24,padding:"0 10px",borderRadius:9999,background:"rgba(0,0,0,0.74)",color:"#fff",fontSize:11,fontWeight:600,display:"flex",alignItems:"center",letterSpacing:"0.025em"}}>{tag}</span>}
      </div>
      <div style={{padding:"12px 4px 8px",display:"flex",flexDirection:"column",gap:4}}>
        <div style={{fontSize:15,fontWeight:600,color:"#171719",letterSpacing:"-0.012em",lineHeight:1.4,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{title}</div>
        <div style={{fontSize:13,fontWeight:500,color:"rgba(46,47,51,0.88)",letterSpacing:"0.014em"}}>{company}</div>
        <div style={{fontSize:12,fontWeight:500,color:"rgba(55,56,60,0.61)",letterSpacing:"0.025em"}}>{location}</div>
        {bonus && <div style={{fontSize:12,fontWeight:600,color:"#0066ff",marginTop:4,letterSpacing:"0.025em"}}>합격보너스 {bonus}</div>}
      </div>
    </div>
  );
}

function JobGrid({ jobs, savedSet, onToggle }) {
  return (
    <div style={{padding:"8px 32px 64px",display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"32px 16px"}}>
      {jobs.map(j => <JobCard key={j.id} {...j} saved={savedSet.has(j.id)} onToggle={() => onToggle(j.id)} />)}
    </div>
  );
}

window.JobCard = JobCard;
window.JobGrid = JobGrid;
