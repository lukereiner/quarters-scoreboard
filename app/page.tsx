import Link from "next/link";

export default async function Home() {
  let data = [];

  try {
    const response = await fetch(process.env.DB_URL!);
    data = await response.json();
  } catch (error) {
    console.error("Error fetching data:", error);
  }

  return (
    <>
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <Link href="/game" className="border border-1 border-10">
          Click here to go to the game page.
        </Link>
        <div>{JSON.stringify(data)}</div>
      </div>
    </>
  );
}
