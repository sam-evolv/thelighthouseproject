export default function CheckoutOverlay() {
  return (
    <>
      <div className="checkout-ov" id="checkoutOv" role="dialog" aria-modal="true" aria-label="Light your star">
        <div className="checkout-card">
          <button className="share-close co-close" id="checkoutClose" type="button" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>
          <p className="co-eye">Almost there</p>
          <h3 className="co-title" id="coTitle">Name your Guiding Star</h3>
          <div className="co-reserve"><span className="dot" aria-hidden="true"></span><p id="coReserveTxt"></p></div>
          <div className="co-summary" id="coSummary"></div>
          <p className="co-impact" id="coImpact"></p>
          <ol className="co-steps">
            <li><i>1</i><p>Tap the button below to open our GoFundMe page in a new tab.</p></li>
            <li><i>2</i><p>Donate <b id="coAmtStep">&euro;15</b>, or whatever you can. GoFundMe will ask you for the amount.</p></li>
            <li><i>3</i><p>Come back here. Your star will be glowing in the sky.</p></li>
          </ol>
          <a className="btn btn-primary btn-lg co-pay-btn" id="coPay" href="https://gofund.me/17342a2f7" target="_blank" rel="noopener"><span>Donate <span id="coAmt">&euro;15</span> on GoFundMe</span><span className="arr">→</span></a>
          <p className="co-secure"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg>Payment is handled securely by GoFundMe</p>
        </div>
      </div>
    </>
  );
}
