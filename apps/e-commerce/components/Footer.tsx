import Image from "next/image";
import Link from "next/link";

function Footer() {
  return (
    <div className="mt-16 flex flex-col gap-8 md:gap-0 md:flex-row items-center md:justify-between  md:items-start bg-gray-800 p-8 rounded-lg">
      <div className="flex  gap-4 items-center md:items-start">
        <Link href={"/"} className="flex flex-col gap-2">
          \
          <div className="flex flex-row gap-2">
            <Image
              src="/da073fea-b97f-48bb-9ef6-9410322fc784-removebg-preview.png"
              alt="E-commerce"
              width={36}
              height={36}
              className="w-6 h-6 md:w-9 md:h-9"
            />
            <p className="hidden md:block text-md font-medium tracking-wider text-white">
              E-Commerce
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-sm text-gray-400">2025 Amr Samy</p>
            <p className="text-sm text-gray-400">All rights resesved</p>
          </div>
        </Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Links</p>
        <Link href="">Homepage</Link>
        <Link href="">contact</Link>
        <Link href="">Terms of service</Link>
        <Link href="">Privacy Policy</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Links</p>
        <Link href="">All Product</Link>
        <Link href="">New Arrivals</Link>
        <Link href="">Best Sellers</Link>
        <Link href="">Sale</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Links</p>
        <Link href="">About</Link>
        <Link href="">Contact</Link>
        <Link href="">Blog</Link>
        <Link href="">Affiliate program</Link>
      </div>
    </div>
  );
}

export default Footer;
