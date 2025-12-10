import ProductList from "@/components/ProductList";
import HeroSlider from "@/components/Slider";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) {
  const category = (await searchParams).category;
  return (
    <>
      <div className="">
        <div className="">
          <HeroSlider />
        </div>
        <ProductList category={category} params="homepage" />
      </div>
    </>
  );
}
