import Navbar from "@/components/navbar";
import {Hero} from "@/components/Hero";
import {Footer} from "@/components/Footer";
import {Verify} from "@/components/Verify";
import {Demo} from "@/components/Demo/Demo";


export function Landing() {
  return (
    <>
      <main className="flex w-full min-h-screen flex-col items-center gap-32 py-2 px-10 lg:px-24 z-2 relative">
        <Navbar/>
        <Hero/>
        <Demo/>
        <Verify/>
      </main>
      <Footer/>
    </>
  )
}
