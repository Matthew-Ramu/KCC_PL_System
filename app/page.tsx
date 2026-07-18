import Link from 'next/link';

export default function Home(){
return <main style={{padding:40,fontFamily:'Arial'}}>
<h1>KCC P&L System</h1>
<p>Independent P&L Management System</p>
<ul>
<li><Link href="/dashboard">Dashboard</Link></li>
<li><Link href="/daily-entry">Daily Entry</Link></li>
<li><Link href="/monthly-report">Monthly Report</Link></li>
<li><Link href="/import">Excel Import</Link></li>
</ul>
</main>
}
