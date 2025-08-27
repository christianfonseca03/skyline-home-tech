import Link from "next/link";
import Header from "./components/Header";
import TopServices from "./components/TopServices";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import PayLater from "./components/PayLater";
import GoogleReviews from "./components/GoogleReviews";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-20 bg-newBlue-100 text-white">
        <section className="lg:h-[calc(100vh-5rem)] flex lg:flex-row flex-col lg:justify-around lg:items-center items-center mb-12">
          <div className="flex flex-col items-start justify-start">
            <h1 className="lg:text-7xl text-5xl leading-snug lg:text-start text-center font-extralight mb-4">
              Unlimited <br /> In-Home <br />
              Tech Services
            </h1>
            <h2 className="text-xl mb-12 lg:mb-0 text-center lg:text-start font-extralight">
              <span className="text-success">Quality</span>,{" "}
              <span className="text-success">speed</span> and{" "}
              <span className="text-success">efficiency</span> in each <br />{" "}
              service.
            </h2>
            <SearchBar />
          </div>
          <div className="flex flex-col justify-center items-center border-4 rounded-3xl border-success shadow-2xl shadow-gray-500 px-6 py-24 ">
            <h2 className="text-3xl font-semibold mb-8 text-center">
              Membership
            </h2>
            <p className="text-xl mb-8 text-center">
              Save up to 60% on your next <br /> service and get unlimited
              support!
            </p>
            <h3 className="text-3xl">
              Only $199.<span className="text-sm">99</span> per year!
            </h3>
            <button
              role="button"
              className="btn btn-accent text-white w-2/4 mt-8 rounded-full lg:text-lg text-base"
            >
              <Link href={"/membership"}>More info here</Link>
            </button>
          </div>
        </section>
        <PayLater />
        <TopServices />
        <GoogleReviews />
        <div className="bg-homePageGray-100 flex flex-col justify-center items-center pt-2 pb-12">
          <h2 className="text-3xl font-extralight text-success text-center">
            Ready to manage your services?
          </h2>
          <button
            role="button"
            className="btn btn-outline rounded-full text-lg my-4 lg:w-2/12 w-5/12 text-white hover:bg-newBlue-200 hover:text-white"
          >
            <Link href={"/login"}>Login</Link>
          </button>
        </div>
      </main>
      <Footer />
    </>
  );
}
