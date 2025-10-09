"use client";
import { useCart } from "./utils/useCart";
import { useDatabaseUser } from "./utils/useDatabaseUser";
import Check from "../../../public/assets/check.png";

export default function TopServices() {
  const { addCartItem } = useCart();
  const { databaseUser, isLoading, error } = useDatabaseUser();

  const topProducts = [
    {
      id: 28,
      name: "Smart Hub or Speaker Setup",
      non_member_price: 119.99,
      member_price: 79.99,
      description: [
        "Includes the Setup of Smart HUB or Smart Speaker",
        "Includes Updating Smart HUB or Speaker to Current Software Update",
        "Includes Teachout on How to use the Device and App",
      ],
      duration: 1.5,
    },
    {
      id: 22,
      name: "Virus Removal",
      non_member_price: 79.99,
      member_price: 39.99,
      description: ["Includes the Removal of All Viruses on Clients PC"],
      duration: 1,
    },
    {
      id: 26,
      name: "Smart Thermostat Installation",
      non_member_price: 99.99,
      member_price: 49.99,
      description: [
        "Includes the Installation of Smart Thermostat",
        "Includes updating Thermostat to Current Sofware Update",
        "Includes Teachout on How to use the Device and App",
      ],
      duration: 2,
    },
  ];

  const handleAddToCart = (product: any) => {
    // Verificar se o usuário está logado
    if (!databaseUser) {
      // Redirecionar para a página de login se não estiver logado
      window.location.href = '/login';
      return;
    }

    addCartItem({
      id: product.id,
      duration: product.duration,
      name: product.name,
      price: databaseUser?.member
        ? product.member_price
        : product.non_member_price,
    });
  };

  return (
    <section className=" pb-12 bg-homePageGray-100 flex flex-col items-center justify-center">
      <h1 className="text-center text-5xl pb-16 font-extralight bg-newBlue-200 w-11/12 pt-8 rounded-t-lg">
        Top Services
      </h1>
      <div className="flex lg:justify-around items-center flex-col lg:flex-row bg-newBlue-200 w-11/12 rounded-b-lg">
        {topProducts.map((product) => (
          <div
            key={product.id}
            className="card lg:w-3/12 w-4/5 h-96 mb-16 bg-homePageGray-100 shadow-lg"
          >
            <div className="lg:h-64 h-80 lg:rounded-t-lg rounded-lg text-white flex flex-col items-center font-extralight">
              <h2 className="text-center pt-3 text-2xl lg:text-2xl mb-6">
                {product.name}
              </h2>
              <ul className="pl-8  pr-2">
                {product.description.map((desc, index) => (
                  <li key={index} className="lg:mt-2 mt-1 text-base">
                    <img
                      src={Check.src}
                      alt="Check"
                      className="inline-block w-4 h-4 mr-2"
                    />
                    {desc}
                  </li>
                ))}
              </ul>
              <div
                role="button"
                className="btn btn-success mt-8 rounded-full text-white"
                onClick={() => handleAddToCart(product)}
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
        ))}
      </div>
    </section>
  );
}
