import Link from "next/link";

export default function CutTheCord() {
  const message = 'Schedule a Free "Cutting The Cord" Consultation Today!';
  return (
    <section className="flex flex-col justify-center items-center mt-32 px-4 py-8 drop-shadow-xl md:px-0 bg-bgBlue-200">
      <span className="md:text-3xl text-2xl text-center pb-2">
        Wanting to get away from Cable? We can Help!{" "}
      </span>
      <span className="text-center md:text-lg">{message}</span>
      <div
        role="button"
        className="btn btn-accent btn-outline mt-8 rounded-full flex md:w-1/4 w-2/4"
      >
        <Link
          href={"https://forms.gle/UMdJH9qnnAPMEp6B6"}
          target="_blank"
          className="w-full"
        >
          Consultation
        </Link>
      </div>
    </section>
  );
}
