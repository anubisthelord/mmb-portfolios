import { UserRound } from "lucide-react";

export default function ClientQuote() {
  return (
    <section
      aria-label="Client feedback"
      className="relative isolate  my-16  overflow-hidden bg-cover bg-center py-32 rounded-2xl"
      style={{
        backgroundImage:
          "url('/pexels-dada-_design-240566386-12277012.jpg')",
      }}
    >
      {/* Background overlay */}
      {/* <div className="absolute inset-0 -z-10 bg-[#101629]/65" /> */}

      <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-stretch  border-8">
        {/* Quote panel */}
        <div className="col-span-8 flex flex-col justify-between bg-white p-10">
          <div>
            <div className="mb-8 flex items-center gap-4">
              <span className="bg-[#d6f55f] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#101629]">
                Client feedback
              </span>
              <span className="h-px flex-1 bg-[#dce2ed]" />

            </div>

            <span className="  font-serif text-6xl leading-none text-[#3B3FF0]/25">
              “
            </span>

            <blockquote className="max-w-3xl text-[27px] font-medium leading-[1.45] inline tracking-[-0.035em] text-[#101629]">
              MMB helped us reach more potential customers through targeted
              Google Ads campaigns, generating consistent traffic and
              measurable{" "}
              <span className="text-[#3B3FF0]">conversions.</span> Their focus
              on performance made a real difference to our digital presence.
            </blockquote>


          </div>

          <figcaption className="mt-10 flex items-center gap-4 border-t border-[#dce2ed] pt-5">
            <span className="flex h-11 w-11 items-center justify-center bg-[#E9EDFA] text-[#3B3FF0]">
              <UserRound size={21} strokeWidth={1.8} />
            </span>

            <div>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#8791a5]">
                Client
              </p>
              <p className="text-[15px] font-bold text-[#101629]">
                Cellar Maison
              </p>

            </div>
          </figcaption>
        </div>

        {/* Image panel */}
        <div className="relative col-span-4 min-h-[380px] overflow-hidden border-l-[6px] border-[#d6f55f]">
          <img
            src="https://www.cellarmaison.co.nz/wp-content/uploads/2025/11/6749298eecb3275d2be486c3_6749291d115913dcaede6ae7_1K9A5998-1.avif"
            alt="Cellar Maison bespoke wine cellar"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#101629]/70 via-transparent to-transparent" />

          <div className="absolute bottom-7 left-7">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d6f55f]">
              Cellar Maison
            </span>
            <p className="mt-2 max-w-[220px] text-xl font-semibold leading-tight text-white">
              Bespoke wine storage, designed around you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}