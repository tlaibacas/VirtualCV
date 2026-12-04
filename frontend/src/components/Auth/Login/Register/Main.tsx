import Header from "@/components/Header/Header";
import { MainProps } from "./types";

export default function Main({ theme, lang }: MainProps) {
  return (
    <>
      <Header initialTheme={theme} langProp={lang} hide={false} />
    </>
  );
}
