export const Footer = () => {
  return (
    <div className="flex flex-col md:flex-row gap-10 p-12 justify-between items-center w-full bg-[#2B2B2B] text-white">
      <div className="hidden md:block">
        © Galadriel 2024
      </div>
      <div className="flex flex-row gap-8">
        <a
          href="https://twitter.com/Galadriel_AI"
          target="_blank"
          className="hover:underline"
        >
          Twitter
        </a>
        <a
          href="https://discord.gg/4UuffUbkjb"
          target="_blank"
          className="hover:underline"
        >
          Discord
        </a>
        <a
          href="https://docs.galadriel.com"
          target="_blank"
          className="hover:underline"
        >
          Docs
        </a>
      </div>
      <div className="block md:hidden">
        © Galadriel 2024
      </div>
    </div>
  )
}