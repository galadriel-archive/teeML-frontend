import React from 'react';
import Link from 'next/link';
import {FONT} from "@/fonts/fonts";

export const Navbar = () => {
  return (
    <nav className={"mt-3 text-xl w-full " + FONT.className}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-end gap-4">
          <Link href="https://galadriel.com" target='_blank' className="px-3 py-2 rounded-md font-medium hover:underline">home</Link>
          <Link href="https://docs.galadriel.com" target='_blank' className="px-3 py-2 rounded-md font-medium hover:underline">docs</Link>
          <Link href="https://discord.gg/4UuffUbkjb" target="_blank" className="px-3 py-2 rounded-md font-medium hover:underline">faucet</Link>
          <Link href="https://twitter.com/Galadriel_AI" target='_blank' className="px-3 py-2 rounded-md font-medium hover:underline">X.com</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;