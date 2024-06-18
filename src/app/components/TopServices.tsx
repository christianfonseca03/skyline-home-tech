export default function TopServices() {
  return (
    <section className="pt-16">
      <h1 className="text-center text-5xl pb-16 font-semibold">Top Services</h1>
      <div className="flex lg:justify-around items-center flex-col lg:flex-row">
        <div className="card lg:w-3/12 w-4/5 h-96 mb-16 bg-gradient-to-b from-cardBlue-100 to-bgBlue-300 shadow-lg">
          <div className="lg:h-64 h-80 lg:rounded-t-lg rounded-lg text-white flex flex-col items-center">
            <h2 className="text-center pt-3 text-2xl lg:text-3xl mb-6">
              TV Mount 61+
            </h2>
            <ul className="pl-8 list-disc pr-2">
              <li className="lg:mt-2 mt-1 text-base ">
                Includes Basic Set-up and Updates
              </li>
              <li className="lg:mt-2 mt-1 text-base ">
                Includes up to 4 Devices to be Connected to TV
              </li>
              <li className="lg:mt-2 mt-1 text-base ">
                Includes Mounting the TV in the Client-Specified Location
              </li>
            </ul>
            <div
              role="button"
              className="btn btn-accent btn-outline mt-8 rounded-full"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              Add to Cart
            </div>
          </div>
        </div>
        <div className="card lg:w-3/12 w-4/5 h-96 mb-16 bg-gradient-to-b from-cardBlue-100 to-bgBlue-300 shadow-lg">
          <div className="lg:h-64 h-80 lg:rounded-t-lg rounded-lg text-white flex flex-col items-center">
            <h2 className="text-center pt-3 text-2xl lg:text-3xl mb-6">
              Virus Removal
            </h2>
            <ul className="pl-8 list-disc pr-2">
              <li className="lg:mt-2 mt-1 text-base">
                Includes the Removal of All Viruses on Clients PC
              </li>
            </ul>
            <div
              role="button"
              className="btn btn-accent btn-outline mt-8 rounded-full"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              Add to Cart
            </div>
          </div>
        </div>
        <div className="card lg:w-3/12 w-4/5 h-96 mb-16 bg-gradient-to-b from-cardBlue-100 to-bgBlue-300 shadow-lg">
          <div className="lg:h-64 h-80 lg:rounded-t-lg rounded-lg text-white flex flex-col items-center">
            <h2 className="text-center pt-3 text-2xl lg:text-3xl mb-6">
              Smart Thermostat Install
            </h2>
            <ul className="pl-8 list-disc pr-2">
              <li className="lg:mt-2 mt-1 text-base ">
                Includes the Installation of Smart Thermostat
              </li>
              <li className="lg:mt-2 mt-1 text-base ">
                Includes updating Thermostat to Current Sofware Update
              </li>
              <li className="lg:mt-2 mt-1 text-base ">
                Includes Teachout on How to use the Device and App
              </li>
            </ul>
            <div
              role="button"
              className="btn btn-accent btn-outline mt-8 rounded-full"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              Add to Cart
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
