import { KusamaSpotlight } from "@/components/KusamaSpotlight";
import { SiteShell } from "@/components/SiteShell";

export default function Home() {
  return <SiteShell mainClassName="landing-main" showNav={false}><KusamaSpotlight /></SiteShell>;
}
