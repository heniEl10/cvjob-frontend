import Marquee from "react-fast-marquee";
import Image from "next/image";

const clients = [
  { name: "michoc", logo: "/brands/michoc.png", width: 100, height: 100 },
  { name: "htbs", logo: "/brands/h2s.png", width: 100, height: 100 },
  { name: "creatikon", logo: "/brands/creatikon.png", width: 100, height: 100 },
  { name: "evernex", logo: "/brands/evernex.png", width: 100, height: 100 },
  { name: "Aims", logo: "/brands/aims.png", width: 100, height: 100 },
  { name: "omniyat", logo: "/brands/omnyat.png", width: 100, height: 100 },
  { name: "digifirm", logo: "/brands/digifirm.png", width: 100, height: 100 },
  { name: "dyechem", logo: "/brands/dyechem.png", width: 100, height: 100 },
  { name: "It-Facto", logo: "/brands/It-Facto.png", width: 100, height: 100 },
  {
    name: "technopark",
    logo: "/brands/technopark.png",
    width: 100,
    height: 100,
  },
  { name: "Giz", logo: "/brands/giz.png", width: 100, height: 100 },
  {
    name: "Zaim Digial",
    logo: "/brands/zaimdigital.png",
    width: 100,
    height: 100,
  },
  { name: "techso", logo: "/brands/logo-Techso.png", width: 100, height: 100 },
  {
    name: "m-Automotiv",
    logo: "/brands/M-AUTOMOTIV.png",
    width: 80,
    height: 80,
  },
  { name: "ofppt", logo: "/brands/ofppt.png", width: 100, height: 100 },
];

export default function Brands() {
  return (
    <section className="bg-background-400 py-10">
      <div className="container mx-auto max-w-screen-2xl px-6 flex flex-col">
        <h1 className="text-3xl font-bold text-center mb-8">
          Partenaires Services
        </h1>
        <div className="w-full overflow-hidden mb-4">
          <Marquee
            gradient
            gradientColor="#FEF8F2"
            gradientWidth={50}
            speed={60}
          >
            {clients.map((brand) => (
              <div key={brand.name} className="mx-8">
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  width={brand.width}
                  height={brand.height}
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
