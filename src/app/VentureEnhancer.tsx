import Image from "next/image";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function VentureEnhancer() {
  return (
    <>
      <a className="venture-logo-card" href="https://www.srisuprajainfracon.com" target="_blank" rel="noreferrer">
        <span>Professional assignment · Real estate</span>
        <div className="venture-logo-box">
          <Image src="/images/sri-supraja-infracon-logo.svg" alt="Sri Supraja Infracon logo" fill sizes="(max-width: 760px) 80vw, 28vw" />
        </div>
        <strong>Sri Supraja Infracon</strong>
        <p>Project marketing · Lead generation · CRM</p>
        <Arrow />
      </a>
      <a className="venture-logo-card" href="https://suprajahotels.com" target="_blank" rel="noreferrer">
        <span>Business support · Hospitality</span>
        <div className="venture-logo-box">
          <Image src="/images/supraja-hotels-logo.svg" alt="Supraja Hotels logo" fill sizes="(max-width: 760px) 80vw, 28vw" />
        </div>
        <strong>Supraja Hotels</strong>
        <p>Digital marketing · Booking systems · Reporting</p>
        <Arrow />
      </a>
      <a className="venture-logo-card" href="https://uniqueads.jaivibe.com/" target="_blank" rel="noreferrer">
        <span>Client project · Outdoor advertising</span>
        <div className="venture-logo-box">
          <Image src="/images/unique-ads-logo.png" alt="" fill sizes="112px" />
        </div>
        <strong>Unique Ads</strong>
        <p>Website · Operations ERP · Work-order management · Field operations</p>
        <Arrow />
      </a>
      <a className="venture-logo-card" href="https://pstraders.jaivibe.com/" target="_blank" rel="noreferrer">
        <span>Client project · Retail commerce</span>
        <div className="venture-logo-box">
          <Image src="/images/ps-traders-logo.webp" alt="" fill sizes="112px" />
        </div>
        <strong>PS Traders</strong>
        <p>Website · Retail ERP · Inventory · Billing · Collections</p>
        <Arrow />
      </a>
    </>
  );
}
