
import Link from "next/link";

export default function Navbar(){
  return (
    <nav className="nav">
      <h2>EduTalk</h2>
      <div className="links">
        <Link href="/">Dashboard</Link>
        <Link href="/ai">Ask AI</Link>
        <Link href="/chat">Chat</Link>
        <Link href="/quiz">Quiz</Link>
        <Link href="/studyplan">Study Plan</Link>
        <Link href="/progress">Progress</Link>
        <Link href="/leaderboard">Leaderboard</Link>
      </div>
    </nav>
  )
}
