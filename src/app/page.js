import CategoryGrid from "@/components/CategoryCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="py-12">
        <CategoryGrid />
      </div>
    </div>
  );
}