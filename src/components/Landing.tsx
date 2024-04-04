import Navbar from "@/components/navbar";
import {Hero} from "@/components/Hero";
import {Footer} from "@/components/Footer";
import {Explanation} from "@/components/Explanation";
import {Demo} from "@/components/Demo/Demo";
import {Verification} from "@/components/Verification";


export function Landing() {
  return (
    <>
      <main className="flex w-full min-h-screen max-w-[1200px] mx-auto flex-col items-center gap-20 py-2 px-5 lg:px-24 z-2 relative">
        <Navbar/>
        <Hero/>
        <Demo/>
        <Explanation/>
        <Verification/>
      </main>
      <Footer/>
    </>
  )
}
