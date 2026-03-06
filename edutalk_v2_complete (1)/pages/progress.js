
import { Line } from 'react-chartjs-2'

export default function Progress(){

const data = {
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
datasets:[{
label:"Tasks Completed",
data:[3,4,5,2,6,4,7]
}]
}

return (
<div className="page">
<h1>Progress Analytics</h1>

<div className="card">
<Line data={data}/>
</div>

</div>
)
}
