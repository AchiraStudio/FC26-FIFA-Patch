import './Snippets.css';

export default function Snippets() {
  return (
    <section className="snippets-cinematic">
      <div className="container">
        <div className="dev-terminal">
          <div className="terminal-header">
            <span>CONFIG.INI OVERRIDE</span>
            <div className="term-status">SECURE</div>
          </div>
          <div className="terminal-body">
            <pre><code>
<span className="comment"># CORE LOGIC</span>
<span className="keyword">[COMPETITION]</span>
EnableExpandedWorldCup = <span className="value">true</span>
TotalTeams = <span className="value">48</span>
GroupStageFormat = <span className="string">"12x4"</span>
            </code></pre>
          </div>
        </div>
      </div>
    </section>
  );
}