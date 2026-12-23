'use strict';
function start(){
  'use strict';
  const {read,report,dates,subjects,rowNames}=createModel();
  const $=id=>document.getElementById(id);
  const all=s=>Array.from(document.querySelectorAll(s));
  const state={week:0,pick:null,line:null,reply:false,cta:false,piece:'mail',subject:0,day:1,view:'test'};
  const format=x=>x.toLocaleString('en-US');
  const activate=(key,val)=>all(`[data-${key}]`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===String(val))));
  const jump=(el,reveal=true)=>{
    el.focus({preventScroll:true});
    if(reveal)el.scrollIntoView({block:'start',behavior:'instant'});
  };
  const btn=(label,action,kind='solid')=>`<button class="${kind}" data-action="${action}">${label}</button>`;
  const logo=kind=>`<svg viewBox="0 0 42 42" aria-hidden="true" class="logo" fill="currentColor">${kind==='ridge'?'<path d="M5 31 19 8h7L12 31zm11 0 12-20 4 6-9 14zm11 0 7-11 4 6-3 5z"/>':'<g fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M8 16q6-7 13-3t13-3M8 23q6-7 13-3t13-3M8 30q6-7 13-3t13-3"/></g>'}</svg>`;
  function panel(i){
    const x=read(state.week,i);
    return `<article class="candidate ${x.theme}${state.pick===i?' picked':''}">
      <div class="firm">${logo(x.brand)}<div><h3>${x.name}</h3><span>${x.business}</span></div><div class="sum">${x.amount}<small>${x.stage}</small></div></div>
      <div class="news"><div class="caps">${x.source} &nbsp; / &nbsp; ${x.date}</div>
      <p>“${x.excerpt}”</p></div>
      <div class="owner"><svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="9" cy="5" r="3"/><path d="M3 16v-1a6 5 0 0 1 12 0v1"/></svg>${x.person}<span>${x.role}</span></div>
      <button class="choose" data-pick="${i}" aria-pressed="${state.pick===i}">${state.pick===i?'Review':'Choose'} ${x.name}<span aria-hidden="true">→</span></button></article>`;
  }
  function showPair(){
    activate('week',state.week);
    $('pairs').innerHTML=panel(0)+panel(1);
    $('hint').hidden=state.pick!==null;
  }
  function changeWeek(n,refocus=true){
    Object.assign(state,{week:n,pick:null,line:null,reply:false,cta:false});
    showPair();$('analysis').innerHTML='';
    if(refocus)jump($('editions').querySelector(`[data-week="${n}"]`));
  }
  function opening(x){
    const specific=`<button class="choice" data-line="specific" aria-pressed="${state.line==='specific'}">${x.line}</button>`;
    const generic=`<button class="choice" data-line="generic" aria-pressed="${state.line==='generic'}">${x.generic}</button>`;
    return `<div class="exercise"><h3>Which opening fits the brief?</h3><div class="openings">${state.week===0?generic+specific:specific+generic}</div>
      <div id="outcome" tabindex="-1"></div></div>`;
  }
  function follow(){
    return `<div class="follow">${btn(state.week===0?'Move ahead one week →':'Return to 06 Jun →','switch','link')}<button class="link" data-view="kit">How I’d promote this →</button></div>`;
  }
  function decide(i){
    Object.assign(state,{pick:i,line:null,reply:false,cta:false});
    const x=read(state.week,i);
    showPair();
    const tag=(good,label)=>`<li class="${good?'yes':'no'}"><b aria-hidden="true">${good?'✓':'–'}</b>${label}</li>`;
    $('analysis').innerHTML=`<article class="verdict">
      <div class="caps">${dates[state.week]} &nbsp; / &nbsp; ${x.name} &nbsp; / &nbsp; Your decision</div>
      <h2>${x.ready?`Start with ${x.first}.`:x.window==='closed'?'The review has closed.':'Give this one time.'}</h2>
      <p>${x.why}</p>
      <ul class="checks">${tag(x.window==='open',x.event)}${tag(x.owns,x.owns?'Decision maker identified':'Decision maker unknown')}${tag(x.ready,x.ready?'Specific question to answer':'No open request')}</ul>
      ${x.ready?opening(x):`<div class="defer"><p><b>What to watch</b><br>${x.next}</p>${btn('Check '+read(state.week,1-i).name+' →','other')}</div>`}
      ${follow()}</article>`;
    jump($('analysis'));
  }
  function outcome(section){
    const x=read(state.week,state.pick);
    const el=$('outcome');
    activate('line',state.line);
    if(state.line==='generic'){
      el.innerHTML=`<div class="miss"><b>That could go to either team.</b> You’ve asked for time before explaining how you can help. Try the line that addresses ${x.first}’s review.</div>`;
      el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'});return;
    }
    el.innerHTML=`<div class="conversation">
    <div><div class="caps">Example introduction &nbsp; / &nbsp; Draft only</div>
      <div class="bubble">${x.line}<br><br>${x.body}</div>
      ${state.reply?`<div class="caps">${x.first} &nbsp; / &nbsp; Fictional reply</div><div class="bubble incoming" tabindex="-1" id="reply">${x.answer}</div>`:btn('Reveal a possible reply ↓','reply','link')}
    </div>
    <div class="offer" id="offer" tabindex="-1"><div class="caps">End of test &nbsp; / &nbsp; Example offer</div>
      <h3>Who’s next on your list?</h3>
      <p>Search NAUT for a project you follow. Find the person responsible for its next milestone and check whether your timing makes sense.</p>
      ${btn(state.cta?'Hide search preview ↑':'Preview a free search →','cta','white')}
      ${state.cta?`<div class="preview"><div class="caps">Mock directory result</div><p>${x.name} &nbsp;·&nbsp; ${x.first} &nbsp;·&nbsp; ${x.role}</p>In a live campaign this button would lead to free registration, then a directory search. The sample stays offline.</div>`:''}
    </div></div>`;
    jump(section ? $(section) : el);
  }
  function kit(){
    const p=state.piece,mail=p==='mail',post=p==='post';
    activate('piece',p);
    const content=mail?`<div class="mailbar"><span class="caps">Newsletter preview</span>
      <div class="switch small" role="group" aria-label="Email subject line"><button data-subject="0" aria-pressed="${state.subject===0}">A</button><button data-subject="1" aria-pressed="${state.subject===1}">B</button></div></div>
      <h3>${subjects[state.subject]}</h3>
      <p class="pre"><b>Preheader</b> &nbsp;Two launch updates. One minute to pick a team.</p>
      <p>Hi there,</p><p>A lending team just raised $12 million. A payments network raised $2 million. You have time to ask for one introduction before the end of the week.</p>
      <p>Which one would you pick?</p><p>Read two fictional announcements, choose a team and try your opening line. Then move the clock forward seven days. Would you still make the same call?</p>`:post?`<div class="caps">Partner newsletter &nbsp; / &nbsp; Proposed guest spot</div>
      <h3>Before you congratulate the founder…</h3>
      <p>Could you name the person picking a market maker? Do you know when they’ll decide?</p>
      <p>In this one-minute exercise for trading desks, a $12M round competes with a $2M seed for one introduction. Pick a team, try a first line, then see what changes in a week.</p>
      <p>Try the two-round test from NAUT. No contact details needed to play.</p>`:`<div class="caps">Workshop invitation &nbsp; / &nbsp; Fictional event</div>
      <h3>Bring one launch announcement.</h3>
      <p class="pre">18 June &nbsp;·&nbsp; 14:00–14:15 UTC &nbsp;·&nbsp; Online</p>
      <p>Which sentence tells you who’s picking a liquidity partner? Join a 15-minute working session for market makers. We’ll take two funding announcements, pick a team and write a first line together.</p>
      <p>Bring a public example or use ours. Leave with one question worth asking and a reason to wait on the other team.</p>`;
    $('piece').innerHTML=content+'<button class="solid" data-view="test">Try the two-round test →</button>';
    $('brief').innerHTML=`<div class="caps">Distribution plan</div><h3>${mail?'Test the subject line':post?'Borrow a relevant audience':'Let the audience decide'}</h3>
      <p>${mail?'Split a consenting list of market makers at random. Keep the message, landing page and send time identical. A leads with the size of the round. B leads with the need for a partner.':post?'Offer this exercise to a trading industry newsletter. Agree on placement and label any sponsorship. Share the campaign link with the partner. Each publisher keeps its own subscriber list.':'Ask a trading community to host a short session. Invite people to vote before revealing the selection deadline. Repeat the vote after the week changes.'}</p>
      <div class="rule"></div><div class="caps">${mail?'Conversion path':post?'What to measure':'Run of show · UTC'}</div>
      <ol>${(mail?['Choose a team and a useful opening.','Offer a free NAUT account.','Count the first directory search.']:post?['Visits from the partner placement.','Completions and first searches.','Report separately from email.']:['14:00  Vote on the first pair.','14:04  Rewrite one opening.','14:10  Change weeks and vote again.']).map(t=>`<li>${t}</li>`).join('')}</ol>
      <div class="rule"></div><div class="caps">Proposed source tags</div><code>utm_campaign=two_rounds<br>utm_source=${mail?'newsletter':post?'partner_digest':'workshop'}<br>utm_content=${mail?'subject_'+(state.subject?'b':'a'):post?'guest_spot':'live_vote'}</code>`;
  }
  function chart(){
    const {rows,visits,extra,gap}=report(state.day);
    const done=state.day===1;
    activate('day',state.day);
    $('results').innerHTML=`<div class="numbers">
      <div class="chart sheet"><div class="variants">${rows.map(r=>`<div><div class="caps"><i class="key ${r.label}"></i>${r.label} · ${r.theme}</div><p>${r.subject}</p></div>`).join('')}</div>
        <table><caption>Unique people, cumulative &nbsp;·&nbsp; ${done?'7 days':'24 hours'}</caption><thead><tr><th scope="col">Step</th><th scope="col">A</th><th scope="col">B</th></tr></thead>
        <tbody>${rowNames.map((name,i)=>`<tr><th scope="row">${name}</th>${rows.map(r=>`<td><div class="val">${format(r.vals[i])}<small>${r.rates[i].toFixed(1)}%</small></div><div class="track"><i class="${r.label}" style="width:${100*r.vals[i]/Math.max(...rows.map(v=>v.vals[i]))}%"></i></div></td>`).join('')}</tr>`).join('')}</tbody></table>
        <p class="footnote">Percent of delivered emails. Each pair of bars compares counts within that row.</p>
      </div>
      <aside><div class="caps">First searches per 1,000 emails</div>
        <div class="big"><span>${rows[0].vals[4]}<small>A</small></span><em>vs.</em><span>${rows[1].vals[4]}<small>B</small></span></div>
        <h3>${done?'A drew more visitors. B led on searches.':'Too early to choose.'}</h3>
        <p>${done?`A brought in ${visits} more visitors. B produced ${extra} more first searches, a lead of ${gap.toFixed(1)} percentage points. The ranking flipped after the first day.`:`A leads by ${-extra} searches, but the seven-day window is still open. Stopping the test now would leave slower readers out.`}</p>
        <p><b>${done?'Next send':'Next check'}</b><br>${done?'Repeat the split with a new audience before switching. A single small test can’t tell us whether the difference will hold.':'Keep the copy and audience split unchanged. Compare both groups at the end of day seven.'}</p>
        ${btn(done?'Look back at 24 hours →':'See the full week →','compare','white')}</aside>
    </div>
    <details class="method"><summary>How I’d count a first search</summary>
      <p>Randomly assign opted-in prospects who have no existing account to one subject line each. For this example, 1,000 messages reach each group. The denominator is delivered emails per group. Also check bounces and unsubscribes before repeating a real send.</p>
      <p>Count each reader once per step, in order. A completed test means they chose an available team and a relevant opening. A first search means the same person then created a free account and ran a directory query within seven days of email delivery. Exclude repeated searches, test accounts, staff, automated visits and other channels. A sample reply is never a real conversation.</p>
      <p>In production, use a consented first-party campaign identifier with a short expiry. Keep names and email addresses out of URLs. Report unmatched activity separately. All counts here are invented. This page records nothing.</p>
    </details>`;
  }
  function view(name){
    state.view=name;
    for(const page of ['test','kit','report'])$(page).hidden=page!==name;
    all('nav button').forEach(b=>{if(b.dataset.view===name)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
    if(name==='kit')kit();
    if(name==='report')chart();
    window.scrollTo(0,0);jump($('main'),false);
  }
  document.addEventListener('click',ev=>{
    const b=ev.target.closest('button');if(!b)return;
    const d=b.dataset;
    if('view'in d)view(d.view);
    if('week'in d && +d.week!==state.week)changeWeek(+d.week);
    if('pick'in d)decide(+d.pick);
    if('line'in d){state.line=d.line;state.cta=false;state.reply=false;outcome()}
    if('piece'in d){state.piece=d.piece;kit()}
    if('subject'in d){state.subject=+d.subject;kit();jump(document.querySelector(`[data-subject="${d.subject}"]`),false)}
    if('day'in d){state.day=+d.day;chart()}
    if(d.action==='switch')changeWeek(1-state.week);
    if(d.action==='reset'){changeWeek(0,false);view('test')}
    if(d.action==='reply'){state.reply=true;outcome('reply')}
    if(d.action==='cta'){state.cta=!state.cta;outcome('offer')}
    if(d.action==='other')decide(1-state.pick);
    if(d.action==='compare'){state.day=1-state.day;chart();jump(document.querySelector(`[data-day="${state.day}"]`))}
  });
  showPair();
}
start();
