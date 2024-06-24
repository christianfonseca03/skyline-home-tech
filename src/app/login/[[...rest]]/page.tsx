import { SignIn } from "@clerk/nextjs";

export default function loginPage() {
  return (
    <main className="bg-bgBlue-300 h-screen w-screen flex justify-center items-center">
      <SignIn
        fallbackRedirectUrl={"/"}
        appearance={{
          elements: {
            footer: "hidden",
          },
        }}
      />
    </main>
  );
}
