opts = lambda xs: ''.join(f'<option>{x}</option>' for x in xs)
main = '''
<section class="ask-hero on-deep" aria-labelledby="h-askp">
  <div class="wrap ask-grid">
    <div>
    <h1 id="h-askp">One question? <b><span class="mk" data-mark="underline">Ask Mint.</span></b></h1>
    <p class="read">Tell us where you are in your dental career, leave your email and ask one question. If we can answer generally, we&rsquo;ll point you to a useful explanation or resource. If your question needs personal advice, we may suggest the right Mint support.</p>
    </div>
    <div class="note-art" aria-hidden="true"><div class="slip note-slip"><div class="note-in mono">
      <div class="ps-top"><span>Ask Mint</span><span>One question</span></div>
      <div class="line"><span>Your question</span><span class="fill"></span><span class="amt"><span class="q mk" data-mark="ring">?</span></span></div>
      <div class="line"><span>Questions per slip</span><span class="fill"></span><span class="amt">1</span></div>
      <div class="line"><span>Personal details</span><span class="fill"></span><span class="amt">leave out</span></div>
      <div class="line"><span>Reply</span><span class="fill"></span><span class="amt">general guidance</span></div>
      <p class="hand note-hand">just the one. make it count.</p>
    </div></div></div>
  </div>
</section>

<section class="band-tight on-mint ask-desk" aria-label="Ask your question">
  <div class="wrap ask-page">
    <div class="ask-form-col">
      <div class="slip ask-slip"><div class="ask-slip-in">
      <p class="mono ask-slip-top" aria-hidden="true"><span>Ask Mint</span><span>Question slip</span></p>
      <form class="form ask-form" id="ask-form" novalidate>
        <div class="field-row">
          <div class="field"><label for="ak-name">First name</label><input id="ak-name" name="first_name" autocomplete="given-name" required><p class="err" id="ak-name-err"></p></div>
          <div class="field"><label for="ak-email">Email address</label><input id="ak-email" name="email" type="email" inputmode="email" autocomplete="email" required><p class="err" id="ak-email-err"></p></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="ak-stage">Where are you now?</label><select id="ak-stage" required><option value="">Choose your stage</option>''' + opts(['Final-year dental student','Foundation dentist (FD)','New associate','Self-employed associate','Something else']) + '''</select><p class="err" id="ak-stage-err"></p></div>
          <div class="field"><label for="ak-topic">What&rsquo;s it about?</label><select id="ak-topic" required><option value="">Choose a topic</option>''' + opts(['Getting organised','Records and receipts','Expenses basics','Preparing for tax','Moving from FD to associate','Choosing the right support','Whether Mint might be able to help']) + '''</select><p class="err" id="ak-topic-err"></p></div>
        </div>
        <div class="warn" role="note"><b>Please don&rsquo;t include sensitive details.</b> No income figures, tax reference numbers, National Insurance numbers or other personal tax or accountancy details.</div>
        <div class="field">
          <label for="ak-q">Your one question</label>
          <textarea id="ak-q" name="question" rows="5" maxlength="600" required aria-describedby="ak-q-count ak-q-err ak-q-soft"></textarea>
          <div class="q-meta"><p class="err" id="ak-q-err"></p><p class="soft" id="ak-q-soft" aria-live="polite"></p><span class="count" id="ak-q-count">0 / 600</span></div>
        </div>
        <label class="check"><input type="checkbox" id="ak-consent" name="consent" required><span>I understand Ask Mint gives general guidance only, not personal tax, accountancy or financial advice.</span></label>
        <p class="err" id="ak-consent-err"></p>
        <label class="check"><input type="checkbox" id="ak-mkt" name="marketing"><span>Send me occasional useful emails from Mint. Optional.</span></label>
        <p class="small">We use your details to reply to your question. See the Privacy Policy (page coming before launch).</p>
        <div class="stub perf ask-stub"><button class="btn" type="submit"><span class="btn-fill" aria-hidden="true"></span><span class="roll"><span>Send my question</span><span aria-hidden="true">Send my question</span></span> <span class="arr" aria-hidden="true">&rarr;</span></button></div>
        <div class="done" id="ak-done" role="status" hidden tabindex="-1"></div>
      </form>
      </div></div>
    </div>
    <aside class="ask-aside" aria-label="How Ask Mint works">
      <h2>How it works</h2>
      <ol class="how">
        <li><b>Ask one question</b><span>One per submission keeps answers clear and Ask Mint manageable.</span></li>
        <li><b>We read it</b><span>General questions get a reviewed answer or a pointer to a useful guide.</span></li>
        <li><b>Or we point you on</b><span>If it depends on your own income or circumstances, it needs an accountant. We&rsquo;ll say so.</span></li>
      </ol>
      <h2>Good things to ask about</h2>
      <ul class="dot-list">
        <li>Getting organised</li><li>Records and receipts</li><li>Expenses basics</li><li>Preparing for tax</li><li>Moving from FD to associate</li><li>Choosing the right support</li><li>Whether Mint might be able to help</li>
      </ul>
      <p class="bound">Ask Mint isn&rsquo;t a free advice line. It provides general guidance only and doesn&rsquo;t replace personalised tax, accountancy or financial advice.</p>
    </aside>
  </div>
</section>
'''
page('ask-mint.html', 'Ask Mint — one question about the financial side of dentistry', 'Ask Mint one question about the financial side of dentistry. General guidance only.', 'ask-mint.html', main)
