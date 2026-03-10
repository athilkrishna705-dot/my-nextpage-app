export default function HeroSection2() {
  return (
    <section className="bg-blue-100 py-12" id="Latest">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* Left Featured */}
        <div className="relative rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
            className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
            alt=""
          />

          <div className="absolute bottom-6 left-6 right-6 bg-white p-5 rounded-xl">
            <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded">
              fashion
            </span>

            <p className="text-xs text-gray-500 mt-2">08.22.2020</p>

            <h3 className="font-semibold mt-2 text-black">
              A Comparison of the Sony FE 85mm f/1.4 GM and Sigma
            </h3>
          </div>
        </div>

        {/* Middle News */}
        <div className="col-span-2 grid grid-cols-2 gap-6">

          <div>
            <img
              src="src\Shooting\10.png"
              className="rounded-xl h-40 w-full object-cover hover:scale-105 transition-transform duration-300"
              alt=""
            />
            <p className="mt-3 font-semibold text-black">
              Rocket Lab will resume launches no sooner than
            </p>
          </div>

          <div>
            <img
              src="src\Shooting\12.png"
              className="rounded-xl h-40 w-full object-cover hover:scale-105 transition-transform duration-300"
              alt=""
            />
            <p className="mt-3 font-semibold text-black">
              Bitmex Restricts Ontario Residents as Mandated by
            </p>
          </div>

          <div>
            <img
              src="src\Shooting\11.png"
              className="rounded-xl h-40 w-full object-cover hover:scale-105 transition-transform duration-300"
              alt=""
            />
            <p className="mt-3 font-semibold text-black">
              P2P Exchanges in Africa Pivot: Nigeria and Kenya
            </p>
          </div>

          <div>
            <img
              src="src\Shooting\13.png"
              className="rounded-xl h-40 w-full object-cover hover:scale-105 transition-transform duration-300"
              alt=""
            />
            <p className="mt-3 font-semibold text-black">
              The Bitcoin Network Now 7 Plants Worth of Power
            </p>
          </div>

        </div>

        {/* Right Trending */}
        <div className="bg-white rounded-xl p-6">

          <h2 className="font-semibold text-lg mb-6 text-black">
            Trending News
          </h2>

          <div className="space-y-4">

            <div className="flex gap-3">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                className="w-14 h-14 rounded object-cover hover:scale-105 transition-transform duration-300"
                alt=""
              />
              <p className="text-sm font-medium text-black">
                Important to rate more liquidity
              </p>
            </div>

            <div className="flex gap-3">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
                className="w-14 h-14 rounded object-cover hover:scale-105 transition-transform duration-300"
                alt=""
              />
              <p className="text-sm font-medium text-black">
                Sounds like John got the Josh
              </p>
            </div>

            <div className="flex gap-3">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475"
                className="w-14 h-14 rounded object-cover hover:scale-105 transition-transform duration-300"
                alt=""
              />
              <p className="text-sm font-medium text-black">
                Grayscale's and Bitcoin Trusts
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}