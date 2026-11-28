import type { Metadata } from "next";
import SectionTitle from "@/components/ui/SectionTitle";

const clientCenterUrl =
  "https://customerservice.agentinsure.com/EzlynxCustomerService/web/cherriesinsuran/account/login";

export const metadata: Metadata = {
  title: "Client Portal | Cherries Insurance",
  description: "Access your Cherries Insurance client portal to manage your insurance account.",
  alternates: { canonical: "https://www.cherriesinsurance.com/client-center" },
};

export default function ClientCenterPage() {
  return (
    <section className="w-full min-w-0 py-8 md:py-12">
      <div className="container-custom w-full min-w-0">
        <SectionTitle as="h1" title="Client Portal" subtitle="Manage your insurance account anytime, anywhere." centered className="!mb-6" />
        <p className="text-center text-neutral-600 mb-6">
          For Google sign-in, or if the portal does not load,{" "}
          <a href={clientCenterUrl} target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">open Client Portal in a new tab</a>.
        </p>
        <iframe
          title="Cherries Insurance Client Portal"
          src={clientCenterUrl}
          width="100%"
          height="1600"
          className="block w-full min-w-0 max-w-full border-0 rounded-lg bg-white"
          style={{ width: "100%", minWidth: 0, maxWidth: "100%" }}
        />
      </div>
    </section>
  );
}
