def steps(n):
    return '<span class="mini-steps" aria-hidden="true">' + ''.join(f'<i class="{"on" if i < n else ""}" style="--h:{(i+1)*33}%"></i>' for i in range(3)) + '</span>'

def stage(id_, n, name, who, intro, right_if, support, ground, extra=''):
    li = lambda xs, cls: f'<ul class="{cls}">' + ''.join(f'<li>{x}</li>' for x in xs) + '</ul>'
    return f'''
<section class="band {ground} stage-sec" id="{id_}" aria-labelledby="h-{id_}">
  <div class="wrap stage-grid">
    <div class="stage-head slip stage-slip" data-in="rise"><div class="stage-slip-in">
      <p class="mono ss-top"><span>Stage {n} of 3</span>{steps(n)}</p>
      <h2 id="h-{id_}">{name}</h2>
      <p class="who">{who}</p>
      <p class="read">{intro}</p>
      {extra}
      <div class="mono line total stub perf ss-price"><span>Price</span><span class="fill" aria-hidden="true"></span><span class="amt"><span class="mk" data-mark="circle">To confirm</span></span></div>
    </div></div>
    <div class="stage-lists" data-in="rise">
      <div><h3>This may be right if</h3>{li(right_if, 'tick-list')}</div>
      <div><h3>Possible support</h3>{li(support, 'dot-list')}</div>
    </div>
  </div>
</section>'''

main = '''
<section class="svc-hero on-mint" aria-labelledby="h-svc-page">
  <div class="wrap">
    <h1 id="h-svc-page">Support for where you are now, and where you&rsquo;re going next.</h1>
    <p class="read">The support you need as a dentist changes over time. Mint helps you understand the financial side of your career, stay organised and get proper accountancy support when you need it.</p>
    <nav class="stages-ix" aria-label="The three stages">
      <a href="#starting-out"><span class="mono six-n">01</span><b>Starting Out</b><span class="six-w">FDs and new associates</span><span class="six-a" aria-hidden="true"></span></a>
      <a href="#getting-established"><span class="mono six-n">02</span><b>Getting Established</b><span class="six-w">Earning associates who want a proper system</span><span class="six-a" aria-hidden="true"></span></a>
      <a href="#growing"><span class="mono six-n">03</span><b>Growing</b><span class="six-w">More income streams, more moving parts</span><span class="six-a" aria-hidden="true"></span></a>
    </nav>
  </div>
</section>
''' + stage('starting-out', 1, 'Starting Out',
  'For FDs, new associates and dentists moving into self-employment.',
  'For dentists who want to understand what changes, what to keep, what to save and how to avoid common early mistakes.',
  ['You&rsquo;re a foundation dentist preparing for associate work.', 'You&rsquo;re a new associate.', 'You&rsquo;re becoming self-employed and want to get organised.', 'You&rsquo;re not sure what you need yet, but you know you don&rsquo;t want to leave it too late.'],
  ['Getting organised from day one', 'Understanding what to keep and track', 'Expenses guidance', 'Tax set-aside guidance', 'Help knowing when accountancy support becomes useful'],
  'on-paper') + stage('getting-established', 2, 'Getting Established',
  'For associates who want proper accountancy support, clearer organisation and fewer surprises.',
  'For dentists who are already earning and want to feel more in control of their finances.',
  ['You&rsquo;re working as a self-employed associate.', 'You want ongoing accountancy support.', 'You want clearer visibility of tax, expenses and deadlines.', 'You want to stop guessing and have a proper system.'],
  ['Self Assessment support', 'Expense and record-keeping guidance', 'Tax planning and reminders', 'Ongoing accountancy support', 'Help staying organised through the year'],
  'on-mint') + stage('growing', 3, 'Growing',
  'For dentists whose finances are becoming more complex.',
  'Support as your needs develop: higher-earning associates, more than one income stream, or moving towards practice ownership.',
  ['Your income has grown and your finances have more moving parts.', 'You have more than one income stream.', 'You&rsquo;re thinking about the next step, such as practice ownership.'],
  ['Support shaped around your situation, agreed in conversation'],
  'on-deep', '<p class="note-cap">Available by discussion and subject to capacity, so each client gets the right level of attention.</p>') + '''

<section class="band on-paper" id="pricing" aria-labelledby="h-pricing">
  <div class="wrap pricing">
    <div data-in="rise">
      <h2 id="h-pricing">How pricing will work.</h2>
      <p class="read">Prices will be shown here, plainly, once they&rsquo;re confirmed. No packages to decode, and no guessing what&rsquo;s included.</p>
    </div>
    <div class="todo" data-in="rise">
      <p class="placeholder">Pricing to confirm before launch</p>
      <ul class="dot-list">
        <li>Final prices for each stage, and what&rsquo;s included</li>
        <li>Monthly or annual</li>
        <li>Whether prices include VAT</li>
        <li>How Xero and other software costs are handled</li>
        <li>Whether there&rsquo;s a setup fee</li>
      </ul>
    </div>
  </div>
</section>


'''
page('services.html', 'Services &amp; Pricing — Mint', 'Three stages of support for dentists: Starting Out, Getting Established and Growing. Pricing to be confirmed.', 'services.html', main)
