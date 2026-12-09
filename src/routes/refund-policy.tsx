import { createFileRoute, Link } from "@tanstack/react-router";
import { RicePolicy } from "../components/rice-policy";

const title = "Returns & Refunds";
const summary = "How to get help if a TG.CO Finest Rice order arrives damaged, incomplete, or different from what you ordered.";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    meta: [
      { title: `TG.CO Finest Rice | ${title}` },
      { name: "description", content: summary },
      { property: "og:title", content: `TG.CO Finest Rice | ${title}` },
      { property: "og:description", content: summary },
    ],
  }),
  component: RefundPolicy,
});

function RefundPolicy() {
  return (
    <RicePolicy title={title} summary={summary}>
      <section>
        <h2>Damaged, incorrect, or missing rice</h2>
        <p>If a rice bag is torn, wet, unsealed, or shows signs of contamination, set it aside and contact us before using it. Please also contact us if you receive the wrong variety or weight, or if part of your order is missing.</p>
      </section>
      <section>
        <h2>How to report an issue</h2>
        <p>Email <a href="mailto:hello@tgcofinest.com">hello@tgcofinest.com</a> with your order ID, the rice variety affected, and a short description. Photos of the bag, its label or batch number, and the outer packaging are helpful if available.</p>
        <p>Keep the packaging and wait for return instructions before sending anything back. We can review the issue and explain the available next steps, including a replacement or refund where applicable.</p>
      </section>
      <section>
        <h2>Late deliveries and test orders</h2>
        <p>Check your order status on the <Link to="/track-order">Track Order</Link> page. If a real order misses its stated delivery schedule, contact us with the order ID for help.</p>
        <p>The website checkout currently creates test orders and takes no payment. Test orders have no charge to refund.</p>
      </section>
      <section>
        <h2>Consumer rights</h2>
        <p>Your rights and remedies under applicable consumer protection law still apply.</p>
      </section>
    </RicePolicy>
  );
}
