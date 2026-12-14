export default function ProjectCover({ artwork }) {
    const capas = {
        store: "/capas/compra-inteligente.png",
        taskflow: "/capas/techx-life.png",
        explorer: "/capas/explorer.svg"
    };

    return (
        <div className="overflow-hidden">
            <img
                src={capas[artwork]}
                loading="lazy"
                decoding="async"
                alt=""
                className="w-full aspect-[360/170] object-cover transition-transform duration-500 group-hover:scale-105"
            />
        </div>
    );
}