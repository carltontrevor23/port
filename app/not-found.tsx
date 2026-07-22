import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <section className="not-found">
      <span>404</span>
      <h1>That page isn’t here.</h1>
      <p>The link may have changed, or the project may have been removed.</p>
      <Button href="/">Return home</Button>
    </section>
  );
}
