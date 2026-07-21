import Hero from "@/app/components/Hero";
import Testnomial from"@/app/components/Testnomial";
import Service from "@/app/components/Service"
import Missions from "@/app/components/Missions";
export default function Page() {
  return (
    <div className="w-full">
      <Hero />
      <Testnomial />
      <Service />
<Missions />
    </div>
  );
}