import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     <Link href='/game' className="border border-1 border-10">
      Click here to go to the game page.
     </Link>
    </div>
  );
}
