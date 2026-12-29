import { Button } from "@/components/ui";

export const metadata = { title: "Page not found | TechNova Consulting Services" };

export default function NotFound() {
  return (
    <section className="wrap band">
      <h1 className="text-hero text-navy">This page does not exist.</h1>
      <p className="mt-6 max-w-lg text-lead text-soft">The address may have changed. These two pages cover most of what people look for.</p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button href="/services">See our services</Button><Button href="/careers" look="outline">See careers</Button></div>
    </section>
  );
}
