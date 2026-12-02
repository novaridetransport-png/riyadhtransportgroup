import { PageLink } from "@/components/ui/page-link";
import { getPage, publishedRoutes, type PagePath } from "@/config/urls";
import { vehicles } from "@/config/vehicles";
import { fares, sar } from "@/content/prices";
import { quickFacts } from "@/content/quick-facts";

/** Fares and drive times for every published Saudi route, from the same data as the route pages. */
export function RouteFareTable() {
  const rows = publishedRoutes("/saudi-arabia/", "outbound").concat(publishedRoutes("/saudi-arabia/", "between")) as PagePath[];
  const airport: PagePath = "/services/airport-transfers/riyadh-airport/";
  const lines = [...rows, airport].map((path) => {
    const page = getPage(path);
    const prices = fares[path];
    const drive = page.route ? quickFacts(page.route).find(([k]) => k === "Distance and time")?.[1] : path === airport ? "About 35 km to central Riyadh" : undefined;
    return { path, label: path === airport ? "Riyadh airport (RUH) to the city" : page.label, from: prices ? Math.min(...prices.map((p) => p.from)) : null, drive };
  });
  // Routes with confirmed fares first, in their original order.
  lines.sort((a, b) => Number(b.from !== null) - Number(a.from !== null));
  const seats = vehicles.filter((v) => v.passengers);

  return (
    <section aria-labelledby="table-h" className="border-b border-line py-12 lg:py-16">
      <div className="shell">
        <h2 id="table-h" className="text-2xl">Routes and fares</h2>
        <p className="mt-2 max-w-3xl">Starting one-way fares for a sedan, for the whole vehicle. Fuel, road tolls and the driver are included. Other vehicles and routes are quoted on request.</p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[34rem] text-left text-[.95rem]">
            <thead className="bg-navy text-white">
              <tr><th scope="col" className="px-4 py-3 font-semibold">Route</th><th scope="col" className="px-4 py-3 font-semibold">Distance and time</th><th scope="col" className="px-4 py-3 text-right font-semibold">Sedan from</th></tr>
            </thead>
            <tbody>
              {lines.map((l) => (
                <tr key={l.path} className="border-t border-line odd:bg-white even:bg-mist">
                  <th scope="row" className="px-4 py-3 font-semibold"><PageLink href={l.path} className="text-royal underline-offset-4 hover:underline">{l.label}</PageLink></th>
                  <td className="px-4 py-3">{l.drive ?? "Ask us"}</td>
                  <td className="px-4 py-3 text-right font-bold text-navy">{l.from ? sar(l.from) : "Ask for a fare"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {seats.length > 0 && (
          <>
            <h3 className="mt-10 text-xl">How many people fit</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {seats.map((v) => (
                <li key={v.path} className="rounded-xl border border-line bg-white p-4"><p className="font-bold text-navy">{v.name}</p><p className="mt-1">{v.passengers}</p></li>
              ))}
            </ul>
            <p className="mt-3 text-sm">Tell us your luggage too, so the vehicle has room for it.</p>
          </>
        )}
      </div>
    </section>
  );
}
