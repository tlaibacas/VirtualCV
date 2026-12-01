import Load from "@/components/Loading/Load";
import type { PageProps } from "./types";
import Footer from "@/components/Footer/Footer";

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  return (
    <>
      <Load lang={lang} />
      <Footer langProp={lang} />
    </>
  );
}
