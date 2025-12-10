import ProductList from "@/components/ProductList";

async function page({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) {
  const category = (await searchParams).category;
  return (
    <div>
      <ProductList category={category} params="productpage" />
    </div>
  );
}

export default page;
