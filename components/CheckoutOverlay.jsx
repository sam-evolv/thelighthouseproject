export default function CheckoutOverlay() {
  return (
    <>
      <div className="checkout-ov" id="checkoutOv" role="dialog" aria-modal="true" aria-label="Light your star">
        <div className="checkout-card">
          <button className="share-close co-close" id="checkoutClose" type="button" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>
          <div className="co-ask" id="coAsk">
          <p className="co-eye">Almost there</p>
          <h3 className="co-title" id="coTitle">Name your Guiding Star</h3>
          <div className="co-reserve"><span className="dot" aria-hidden="true"></span><p id="coReserveTxt"></p></div>
          <div className="co-summary" id="coSummary"></div>
          <p className="co-impact" id="coImpact"></p>
          <label className="co-fld co-donor">
            <span>Your name on GoFundMe</span>
            <input id="coDonor" maxLength="60" autoComplete="name" placeholder="The name you&rsquo;ll donate under" />
            <small>This is how we find your gift and light your star. It&rsquo;s never shown on the Wall.</small>
          </label>
          <ol className="co-steps">
            <li><i>1</i><p>Tap below to open our GoFundMe page in a new tab.</p></li>
            <li><i>2</i><p>Give <b id="coAmtStep">&euro;15</b>, or any amount from &euro;5. The bigger the gift, the brighter your star.</p></li>
            <li><i>3</i><p>Come back here. Your star lights up the moment your gift lands.</p></li>
          </ol>
          <a className="btn btn-primary btn-lg co-pay-btn" id="coPay" href="https://www.gofundme.com/f/ffrkvu-the-light-house-project/donate?amt=15" target="_blank" rel="noopener"><span>Donate on GoFundMe</span><span className="arr">→</span></a>
          <p className="co-secure"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg>Payment is handled securely by GoFundMe</p>
          </div>

          <div className="co-wait" id="coWait" hidden>
            <div className="cw-star" aria-hidden="true"><span></span></div>
            <p className="co-eye">Waiting for your gift</p>
            <h3 className="co-title" id="cwTitle">Your star is ready to ignite.</h3>
            <p className="cw-txt">Finish your donation on GoFundMe. When you come back, your star lights up straight away, and takes its place in the sky for good once GoFundMe confirms your gift.</p>
            <p className="cw-status" id="cwStatus" aria-live="polite"><span className="cw-pulse" aria-hidden="true"></span>Watching for your gift&hellip;</p>
            <button className="btn btn-primary cw-done" id="cwDone" type="button">I&rsquo;ve donated. Light my star</button>
            <a className="btn btn-ghost cw-reopen" href="https://www.gofundme.com/f/ffrkvu-the-light-house-project/donate?amt=15" target="_blank" rel="noopener">Open GoFundMe again<span className="arr">→</span></a>
            <details className="cw-claim" id="cwClaimBox">
              <summary>Gave anonymously, or under a different name?</summary>
              <div className="cw-claim-body">
                <label className="co-fld"><span>Name on your donation</span><input id="cwName" maxLength="60" placeholder="e.g. Sam Kelly" /></label>
                <label className="co-fld"><span>Amount you gave (&euro;)</span><input id="cwAmt" type="number" inputMode="decimal" min="5" step="1" placeholder="15" /></label>
                <label className="cw-check"><input id="cwAnon" type="checkbox" /> I donated anonymously</label>
                <button className="btn btn-primary btn-sm" id="cwClaim" type="button">Find my gift</button>
              </div>
            </details>
            <p className="cw-foot">You can close this. We&rsquo;ll keep watching, and your star will be waiting when you&rsquo;re back.</p>
          </div>
        </div>
      </div>
    </>
  );
}
