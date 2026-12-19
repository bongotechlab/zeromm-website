import { ButtonLink } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Dimension } from "@/components/ui/Dimension";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pt-(--header-h)">
      <Dimension value="404" label="Distance to this page" className="max-w-md" />
      <h1 className="display-xl mt-10 max-w-[14ch]">This room is not on the plan.</h1>
      <p className="lede mt-8 max-w-md">The page you are looking for has moved or never existed.</p>
      <div className="mt-10 flex flex-wrap items-center gap-8">
        <ButtonLink href="/">Back to the homepage</ButtonLink>
        <ArrowLink href="/projects">See projects</ArrowLink>
      </div>
    </section>
  );
}
