import Header from "../components/Header";

export default function sucessPage() {
  return (
    <>
      <Header />
      <main className="bg-bgBlue-200 text-white flex flex-col items-center pt-16 h-screen">
        <h1 className="text-4xl pb-2 font-bold">Congratulations!</h1>
        <h2 className="text-xl font-medium">You have sucessfully made your order!</h2>
      </main>
    </>
  );
}
