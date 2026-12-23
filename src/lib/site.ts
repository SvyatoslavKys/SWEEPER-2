export const siteConfig = {
  name: "SWEEPER Detail clean",
  shortName: "SWEEPER",
  logo: "/brand/logo%20(1).svg",
  description:
    "Професійний клінінг у Києві та Київській області: генеральне, базове та післяремонтне прибирання, хімчистка меблів.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sweeperclean.com.ua",
  email: "sweeperclean1@gmail.com",
  phones: [
    { display: "+38 077 188 88 11", href: "tel:+380771888811" },
    { display: "+38 075 188 88 11", href: "tel:+380751888811" },
  ],
  telegram: "https://t.me/Sweeperclean1",
  socials: {
    instagram: "https://www.instagram.com/sweeperclean?igsh=MTZpOWNpa2lsNmNveQ==",
    facebook: "https://www.facebook.com/share/1592beGZme/",
    youtube: "https://www.youtube.com/@sweeperclean-d6n5g",
    tiktok: "https://www.tiktok.com/@sweeper.clean?_t=ZM-8uRADp3uU10&_r=1",
  },
  video: "https://www.youtube.com/embed/MYrlWs5SAGQ?mute=1&loop=1&controls=1&rel=0&modestbranding=1&playsinline=1",
} as const;
