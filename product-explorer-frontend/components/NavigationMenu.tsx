interface NavigationMenuProps {
  navigations: { _id: string; title: string; slug: string }[];
}

export default function NavigationMenu({ navigations }: NavigationMenuProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {navigations.map((nav) => (
        <div
          key={nav._id}
          className="p-4 transition border rounded shadow hover:shadow-lg"
        >
          <a href={`/categories/${nav.slug}`} className="text-lg font-semibold">
            {nav.title}
          </a>
        </div>
      ))}
    </div>
  );
}
