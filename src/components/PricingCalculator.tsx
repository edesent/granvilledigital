"use client";

import Link from "next/link";
import { useState } from "react";
import { ADVERTISE_FORM_URL, advertisingPricing } from "@/lib/granville-data";
import styles from "./pricing-calculator.module.css";

const Arrow = () => <span aria-hidden="true">↗</span>;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function PricingCalculator() {
  const [additionalLocations, setAdditionalLocations] = useState(0);
  const [websiteServices, setWebsiteServices] = useState(false);
  const locationsTotal = additionalLocations * advertisingPricing.additionalLocation.price;
  const websiteTotal = websiteServices ? advertisingPricing.websiteServices.price : 0;
  const total = advertisingPricing.baseCampaign.price + locationsTotal + websiteTotal;

  const changeLocations = (amount: number) => {
    setAdditionalLocations((current) => Math.min(99, Math.max(0, current + amount)));
  };

  return (
    <section className={`section ${styles.section}`} id="packages" aria-labelledby="pricing-title">
      <div className="shell narrow centered">
        <p className="eyebrow"><span /> Simple, flexible campaign pricing</p>
        <h2 id="pricing-title">Start with one location.<br /><em>Build the reach you need.</em></h2>
        <p className="section-lede">Every campaign begins with one primary location. Add more local exposure or a professionally managed website when it supports your goals.</p>
      </div>

      <div className={`shell ${styles.pricingLayout}`}>
        <div className={styles.offerColumn}>
          <article className={styles.baseCard}>
            <div className={styles.cardTopline}>
              <p>{advertisingPricing.baseCampaign.name}</p>
              <span>Core campaign</span>
            </div>
            <div className={styles.priceLine}>
              <strong>{money.format(advertisingPricing.baseCampaign.price)}</strong>
              <span>/ month</span>
            </div>
            <p className={styles.description}>{advertisingPricing.baseCampaign.description}</p>
            <ul>
              {advertisingPricing.baseCampaign.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}
            </ul>
          </article>

          <div className={styles.addonGrid}>
            <article className={styles.addonCard}>
              <p className={styles.addonLabel}>Optional add-on</p>
              <h3>{advertisingPricing.additionalLocation.name}</h3>
              <p className={styles.addonPrice}>{money.format(advertisingPricing.additionalLocation.price)} <span>/ location</span></p>
              <p>{advertisingPricing.additionalLocation.description}</p>
              <ul>{advertisingPricing.additionalLocation.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
            </article>
            <article className={styles.addonCard}>
              <p className={styles.addonLabel}>Optional add-on</p>
              <h3>{advertisingPricing.websiteServices.name}</h3>
              <p className={styles.addonPrice}>{money.format(advertisingPricing.websiteServices.price)} <span>/ month</span></p>
              <p>{advertisingPricing.websiteServices.description}</p>
              <ul>{advertisingPricing.websiteServices.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
              <Link href="/website-design" className={styles.detailLink}>See website add-on details <Arrow /></Link>
            </article>
          </div>
        </div>

        <aside className={styles.calculator} aria-label="Campaign pricing calculator">
          <div className={styles.calculatorHeading}>
            <p className="eyebrow eyebrow-light"><span /> Build your campaign</p>
            <h3>See your monthly total.</h3>
          </div>
          <div className={styles.lineItem}>
            <div><strong>Standard campaign</strong><span>One primary location included</span></div>
            <b>{money.format(advertisingPricing.baseCampaign.price)}</b>
          </div>
          <div className={styles.controlBlock}>
            <label htmlFor="additional-locations">Additional locations</label>
            <p>{money.format(advertisingPricing.additionalLocation.price)} each · 5–10 scheduled days</p>
            <div className={styles.stepper}>
              <button type="button" onClick={() => changeLocations(-1)} disabled={additionalLocations === 0} aria-label="Remove one additional location">−</button>
              <input id="additional-locations" type="number" min="0" max="99" value={additionalLocations} onChange={(event) => setAdditionalLocations(Math.min(99, Math.max(0, Number(event.target.value) || 0)))} />
              <button type="button" onClick={() => changeLocations(1)} aria-label="Add one additional location">+</button>
            </div>
          </div>
          <label className={styles.websiteToggle}>
            <input type="checkbox" checked={websiteServices} onChange={(event) => setWebsiteServices(event.target.checked)} />
            <span className={styles.checkbox} aria-hidden="true">✓</span>
            <span><strong>Add professional website services</strong><small>{money.format(advertisingPricing.websiteServices.price)} / month</small></span>
          </label>
          <div className={styles.summary} aria-live="polite">
            <div><span>Standard campaign</span><b>{money.format(advertisingPricing.baseCampaign.price)}</b></div>
            {additionalLocations > 0 && <div><span>{additionalLocations} additional {additionalLocations === 1 ? "location" : "locations"}</span><b>{money.format(locationsTotal)}</b></div>}
            {websiteServices && <div><span>Website services</span><b>{money.format(websiteTotal)}</b></div>}
          </div>
          <div className={styles.total}>
            <span>Estimated monthly total</span>
            <strong>{money.format(total)}<small>/mo</small></strong>
          </div>
          <a href={ADVERTISE_FORM_URL} className="button button-bright">Advertise With Us <Arrow /></a>
          <p className={styles.availability}>Additional placements are subject to location availability. No long-term advertising commitment.</p>
        </aside>
      </div>
    </section>
  );
}
