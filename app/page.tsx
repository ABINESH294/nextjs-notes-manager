import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-[calc(100vh-48px)] pt-20 justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="space-y-4">
        <div className="font-bold text-2xl">
          Welcome
        </div>
        <div>
          This is a minimal Notes CRUD app built with Nextjs App Router (server + client components)
        </div>
        <Link href='/notes' className="ml-5 hover:font-medium">Go to Notes {"->"}</Link>
      </div>
      
    </div>
  );
}
