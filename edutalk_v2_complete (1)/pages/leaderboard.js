
export default function Leaderboard(){

const users=[
{name:"Aman",score:120},
{name:"Riya",score:110},
{name:"You",score:95}
]

return (
<div className="page">
<h1>Leaderboard</h1>

<div className="card">
{users.map((u,i)=>(
<div key={i}>
{i+1}. {u.name} — {u.score} pts
</div>
))}
</div>

</div>
)
}
