import { createFileRoute, Link } from "@tanstack/react-router";
import { RicePolicy } from "../components/rice-policy";

const title = "Terms & Conditions";
const summary = "What to know when browsing rice varieties, adding a bag, or placing a test order with TG.CO Finest Rice.";

export const Route = createFileRoute("/terms-conditions")({
  head: () => ({
    meta: [
      { title: `TG.CO Finest Rice | ${title}` },
      { name: "description", content: summary },
      { property: "og:title", content: `TG.CO Finest Rice | ${title}` },
      { property: "og:description", content: summary },
    ],
  }),
  component: TermsConditions,
});

function TermsConditions() {
  return (
    <RicePolicy title={title} summary={summary}>
      <section>
        <h2>Rice varieties and product details</h2>
        <p>Product pages show the rice variety, bag weight, price, and available purchase options. Check the selected variety and quantity before placing an order. Follow the instructions on the bag for storage, cooking, and best-before information.</p>
      </section>
      <section>
        <h2>Prices and purchase options</h2>
        <p>Prices are displayed in Indian rupees. Checkout shows the total for the selected rice, quantities, purchase options, and applicable discounts. The site lets you select a one-time purchase or a subscription option where shown.</p>
        <p>Checkout is currently a demo. It creates a test order with no real payment or recurring charge. Use test payment details only.</p>
      </section>
      <section id="shipping-and-delivery">
        <h2>Shipping &amp; Delivery</h2>
        <p>Test orders let you try checkout and order tracking. A test order is not a confirmation that rice will be shipped. For delivery availability or timing for a real purchase, email <a href="mailto:hello@tgcofinest.com">hello@tgcofinest.com</a>.</p>
        <p>Use <Link to="/track-order">Track Order</Link> with the order ID and phone number used at checkout to see the status recorded in the store.</p>
      </section>
      <section>
        <h2>Order problems and privacy</h2>
        <p>See <Link to="/refund-policy">Returns &amp; Refunds</Link> for help with damaged, incorrect, missing, or late orders. Our <Link to="/privacy-policy">Privacy Policy</Link> explains how the store handles order information.</p>
        <p>Your rights under applicable consumer protection law still apply.</p>
      </section>
    </RicePolicy>
  );
}
