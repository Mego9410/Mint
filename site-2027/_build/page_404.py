main = '''
<section class="nf on-mint" aria-labelledby="h-nf">
  <article class="payslip slip">
    <div class="payslip-in">
      <div class="ps-top nf-top"><span class="mono">Error 404</span><span class="mono">Page not found</span></div>
      <h1 id="h-nf">This page isn&rsquo;t on the slip.</h1>
      <div class="ps-table mono">
        <div class="line"><span>Page you asked for</span><span class="fill" aria-hidden="true"></span><span class="amt"><span class="mk" data-mark="ring">?</span></span></div>
        <div class="line total"><span>Pages we do have</span><span class="fill" aria-hidden="true"></span><span class="amt">4</span></div>
      </div>
      <div class="stub perf">
        <a class="btn" href="index.html"><span class="btn-fill" aria-hidden="true"></span><span class="roll"><span>Back to the homepage</span><span aria-hidden="true">Back to the homepage</span></span></a>
        <a class="textlink mk-link" href="ask-mint.html">Ask Mint</a>
      </div>
    </div>
  </article>
</section>
'''
page('404.html', 'Page not found — Mint', 'This page does not exist. Mint: modern accountancy for dentists.', 'none', main)
