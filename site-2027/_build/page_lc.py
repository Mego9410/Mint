def article(id_, title, mins, paras, close, n=1, short=(), notes=None, nxt=None):
    notes = notes or {}
    out = []
    for p in paras:
        if p.startswith('<h3>') and p in notes:
            out.append(f'<div class="h3-wrap">{p}<p class="hand margin-note" aria-hidden="true">{notes[p]}</p></div>')
        else:
            out.append(p if p.startswith('<') else f'<p>{p}</p>')
    body = ''.join(out).replace('<h3>', '<h2>').replace('</h3>', '</h2>')
    shortl = ''.join(f'<li>{s}</li>' for s in short)
    nx = f'<a class="next-guide" href="{nxt[0]}"><span class="mono">Next guide</span><b>{nxt[1]}</b></a>' if nxt else ''
    return f"""
<section class="art-page on-paper" aria-labelledby="h-{id_}">
  <div class="wrap art-wrap">
    <p class="art-back"><a class="textlink mk-link" href="learning-centre.html">All guides</a><span class="mono">Guide {n:02d} of 02</span></p>
    <article class="guide-art" id="{id_}">
      <p class="art-meta"><span class="tag">Draft · pending review</span><span class="mono">About {mins} minutes</span></p>
      <h1 id="h-{id_}">{title}</h1>
      <div class="slip in-short"><div class="in-short-in"><p class="mono in-short-top"><span>In short</span><span>General guidance</span></p><ul>{shortl}</ul></div></div>
      <div class="prose">{body}</div>
      <aside class="art-next"><p>{close}</p><div class="row"><a class="btn btn-s" href="ask-mint.html"><span class="btn-fill" aria-hidden="true"></span><span class="roll"><span>Ask Mint one question</span><span aria-hidden="true">Ask Mint one question</span></span></a><a class="textlink mk-link" href="index.html#checklist">Get the free checklist</a></div></aside>
      {nx}
    </article>
  </div>
</section>"""

a1 = article('expenses', 'What expenses can new dentists claim?', 3, [
 'You have bought something for work. Someone says, &ldquo;Just claim it back.&rdquo; That phrase can make it sound as though the whole cost will come back to you. <b class="mk" data-mark="underline">It will not.</b>',
 'If you are self-employed, allowable business expenses can reduce the profit you are taxed on. That is different from receiving a refund for the full amount you spent. Whether a cost qualifies depends on what it was for, how it is used and the rules that apply to your situation.',
 '<h3>Start with the reason for the purchase</h3>',
 'Before you add a cost to your records, ask: what was this for, and how was it connected to your work? Keep the invoice or receipt and make a short note if the reason will not be obvious later. A bank payment on its own may show that you spent the money, but not what you bought or why.',
 'Some items are straightforward to identify. Others need a closer look. Equipment, professional subscriptions, training, travel, clothing, items with personal use and larger purchases can all raise different questions. A dentist&rsquo;s role and contract can matter too. Do not assume that a cost qualifies simply because it is useful at work, and do not assume every item follows the same tax treatment.',
 '<h3>Keep the record while it is fresh</h3>',
 'A simple routine is easier than trying to reconstruct the year later: save the receipt, record the date and amount, note what the item was for, and keep the related pay or practice information together. If something has both a work and personal use, flag that rather than claiming the whole amount without checking.',
 'You do not usually send receipts with a Self Assessment return, but you need to keep accurate records and be able to show proof if HMRC asks. HMRC says sole traders filing online normally need to keep records for at least five years after the 31 January submission deadline for that tax year. Different circumstances, including very late returns, can change the period, so check the current guidance.',
 '<h3>Unsure? Pause before you claim it</h3>',
 'If the item is expensive, used partly for personal reasons, or you are unsure how it should be treated, ask before including it. This is especially sensible when the answer could depend on your contract, accounting method or personal circumstances.',
 '<p class="pull">Keep the proof, write down the business reason, and <span class="mk" data-mark="underline">check</span> the uncertain items.</p>',
], 'For a general starting point, use Ask Mint to send one question. If the answer depends on your own income, contract or circumstances, speak with an accountant who can look at the detail.', n=1, short=['An allowable expense reduces the profit you&rsquo;re taxed on. It isn&rsquo;t a refund.', 'Keep the receipt and a note of what it was for.', 'Check mixed-use or expensive items before you claim them.'], notes={'<h3>Start with the reason for the purchase</h3>':'why did you buy it?', '<h3>Keep the record while it is fresh</h3>':'photo it today', '<h3>Unsure? Pause before you claim it</h3>':'ask first'}, nxt=('guide-monthly-routine.html','The simple monthly finance routine'))

a2 = article('monthly-routine', 'The simple monthly finance routine for self-employed dentists', 3, [
 'You do not need to spend every weekend thinking about tax. But leaving all the paperwork until January can turn a small monthly job into a stressful catch-up.',
 'A short routine once a month can help you see what has come in, keep the records together and spot questions while you still remember what happened. It does not need to be a complicated spreadsheet or a new finance system.',
 '<div class="h3-wrap"><p class="hand margin-note" aria-hidden="true">ten minutes, honestly</p></div><ol class="routine"><li><h3>Check the pay information</h3><p>Keep the schedule or statement that explains the payment, not just the amount that arrived in your bank. Check which period it covers and note any deductions, adjustments or items you do not recognise. If something looks wrong, ask while the details are still fresh.</p></li>'
 '<li><h3>Save the paperwork as you go</h3><p>Put receipts, invoices and other proof somewhere you can find them again. Add a short note for anything that might be hard to identify later. Keep business and personal spending easy to tell apart, and flag mixed-use costs so you can check how to record them.</p></li>'
 '<li><h3>Update your income and spending record</h3><p>Record the month&rsquo;s income and costs in the system you have agreed with your accountant. The aim is not to make the numbers look tidy; it is to have an accurate record that helps you understand how the work is going and supports the figures in your tax return.</p></li>'
 '<li><h3>Look ahead, but do not guess</h3><p>Review upcoming bills and deadlines and check how your tax reserve is progressing. The amount to set aside depends on your income and circumstances, so use an estimate agreed with your accountant rather than copying somebody else&rsquo;s percentage from social media.</p></li>'
 '<li><h3>Keep a short list of questions</h3><p>If you spot something you do not understand, write it down. Ask a general question through Ask Mint, or take personal and technical questions to your accountant. You do not have to solve every issue during the monthly check.</p></li></ol>',
 'That is the routine: check the pay schedule, save the proof, update the record, look ahead and note what needs an answer. Ten minutes a month may not remove every tax question, but it can make the next conversation much easier.',
], 'Download the checklist for a simple starting point, or use Ask Mint for one general question. For a personal estimate or decision, get advice based on your own figures.', n=2, short=['Once a month: check the pay schedule, save the proof, update the record.', 'Look ahead with an estimate agreed with your accountant, not someone else&rsquo;s percentage.', 'Write questions down instead of guessing.'], nxt=('guide-expenses.html','What expenses can new dentists claim?'))

main = '''
<section class="lc-hero on-mint" aria-labelledby="h-lcp">
  <div class="wrap lc-hero-in">
    <div>
      <h1 id="h-lcp">Practical guides for dentists starting out.</h1>
      <p class="read">The financial side of dentistry can feel confusing when nobody has explained it clearly. These are plain-English guides on the topics dentists ask about most.</p>
    </div>
    <div class="note-art" aria-hidden="true"><div class="slip note-slip"><div class="note-in mono">
      <div class="ps-top"><span>Learning Centre</span><span>How these work</span></div>
      <div class="line"><span>Guides so far</span><span class="fill"></span><span class="amt">2</span></div>
      <div class="line"><span>Reading time</span><span class="fill"></span><span class="amt">3 min each</span></div>
      <div class="line"><span>Status</span><span class="fill"></span><span class="amt">draft, in review</span></div>
      <div class="line dim"><span>Personal advice</span><span class="fill"></span><span class="amt">not here</span></div>
      <p class="hand note-hand">plain English, no jargon</p>
    </div></div></div>
  </div>
</section>

<section class="band-tight on-mint lc-desk" aria-labelledby="h-guides">
  <div class="wrap">
    <h2 id="h-guides" class="sr">Guides</h2>
    <p class="bound-box lc-bound"><b>General guidance only.</b> If your question depends on your income, tax position, business structure or circumstances, you may need proper accountancy advice.</p>
    <ol class="guide-slips">
      <li><a class="slip guide-slip" href="guide-expenses.html"><span class="gs-in"><span class="mono gs-top"><span>Guide 01</span><span>About 3 minutes</span></span><span class="tag">Draft · pending review</span><b class="gs-t">What expenses can new dentists claim?</b><span class="gs-d">&ldquo;Just claim it back&rdquo; doesn&rsquo;t mean the cost comes back to you. What an allowable expense actually does, and what to keep.</span><span class="gs-go">Read the guide</span></span></a></li>
      <li><a class="slip guide-slip" href="guide-monthly-routine.html"><span class="gs-in"><span class="mono gs-top"><span>Guide 02</span><span>About 3 minutes</span></span><span class="tag">Draft · pending review</span><b class="gs-t">The simple monthly finance routine</b><span class="gs-d">Five small checks, once a month, so January isn&rsquo;t a catch-up.</span><span class="gs-go">Read the guide</span></span></a></li>
    </ol>
    <div class="slip soon-slip"><div class="soon-in">
      <p class="mono gs-top"><span>In progress</span><span>Coming soon</span></p>
      <ul class="soon-list">
        <li>What changes when you move from FD to associate?</li>
        <li>What records should a new dentist keep?</li>
        <li>How to avoid being surprised by your first tax bill</li>
        <li>When does a dentist actually need an accountant?</li>
        <li>Why your pay schedule matters more than your bank payment</li>
        <li>What they don&rsquo;t teach you at dental school about money</li>
      </ul>
      <p class="suggest">Got a question you&rsquo;d like a guide on? <a class="textlink mk-link" href="ask-mint.html">Ask Mint</a>.</p>
    </div></div>
  </div>
</section>
'''
page('learning-centre.html', 'Learning Centre — Mint', 'Plain-English guides on the financial side of dentistry for FDs and new associates. General guidance only.', 'learning-centre.html', main)
page('guide-expenses.html', 'What expenses can new dentists claim? — Mint', 'A plain-English guide to allowable expenses for new dentists. General guidance only, draft pending review.', 'learning-centre.html', a1)
page('guide-monthly-routine.html', 'The simple monthly finance routine for self-employed dentists — Mint', 'A ten-minute monthly routine for self-employed dentists. General guidance only, draft pending review.', 'learning-centre.html', a2)
