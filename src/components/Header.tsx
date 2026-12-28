import { statusLine } from "@/lib/versions";
import { HeaderBar } from "./HeaderBar";

/** The site header. Its status line carries a version read from npm, so it is resolved here, on the server. */
export async function Header() {
  return <HeaderBar status={await statusLine()} />;
}
