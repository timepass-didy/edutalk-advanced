
import { useState } from "react";

export default function AI(){
const [msg,setMsg]=useState("");
const [chat,setChat]=useState([]);

function send(){
setChat([...chat,{role:"user",text:msg}]);
setMsg("");
}

return (
<div className="page">
<h1>Ask AI Tutor</h1>

<div className="card">
{chat.map((c,i)=>(
<div key={i}>
<b>{c.role}</b>: {c.text}
</div>
))}
</div>

<input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Ask a doubt"/>
<button onClick={send}>Send</button>

</div>
)
}
