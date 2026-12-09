import { createFileRoute } from "@tanstack/react-router";
import { RicePolicy } from "../components/rice-policy";

const title = "Privacy Policy";
const summary = "How TG.CO Finest Rice uses information when you browse, place a test order, or check its status.";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: `TG.CO Finest Rice | ${title}` },
      { name: "description", content: summary },
      { property: "og:title", content: `TG.CO Finest Rice | ${title}` },
      { property: "og:description", content: summary },
    ],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <RicePolicy title={title} summary={summary}>
      <section>
        <h2>Information you provide</h2>
        <p>When you place a test order, the store receives your name, email address, phone number, delivery address, and the rice varieties, quantities, and purchase options you select. The order record also includes your order total, any applied promo code, and the selected test payment method.</p>
      </section>
      <section>
        <h2>Test payments and order tracking</h2>
        <p>Checkout runs in test mode. Use test card details only. The order record stores the last four digits of the test card number. The full number, expiry date, and security code are excluded from the order submission.</p>
        <p>When you track an order, we use the order ID and phone number to match it to the right record and verify your access. The store keeps order and verification records with its database provider to support this process.</p>
      </section>
      <section id="site-storage">
        <h2>Browser storage</h2>
        <p>The store uses local storage to remember what is in your bag and session storage to show your most recent test order confirmation. You can clear these entries through your browser settings.</p>
      </section>
      <section>
        <h2>Questions about your information</h2>
        <p>For privacy questions or to request access, correction, or deletion where applicable, email <a href="mailto:hello@tgcofinest.com">hello@tgcofinest.com</a>.</p>
      </section>
    </RicePolicy>
  );
}
