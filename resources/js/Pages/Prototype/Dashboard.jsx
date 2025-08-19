// import authenticated
import Authenticated from "@/Layouts/Authenticated/Index";

// import flickity
import Flickity from "react-flickity-component";

// import Head
import { Head } from "@inertiajs/react";

// import Componetn FeaturedMovie
import FeaturedMovie from "@/Components/FeaturedMovie";
import MovieCard from "@/Components/MovieCard";

export default function Dashboard() {

    const flickityOptions = {
                "cellAlign": "left",
                "contain": true,
                "groupCells": 1,
                "wrapAround": false,
                "pageDots": false,
                "prevNextButtons": false,
                "draggable": ">1"
    }

    return (
            <Authenticated>

                <Head>
                    <link rel="stylesheet" href="https://unpkg.com/flickity@2/dist/flickity.min.css" />
                    <title>Dashboard</title>
                </Head>

                {/* Start Featured */}
                <div>
                    <div className="font-semibold text-[22px] text-black mb-4">Featured Movies</div>
                    
                    <Flickity className="gap-[30px]" options={flickityOptions}>
                        {[1, 2, 3, 4].map((i) => (
                            <FeaturedMovie
                                key={i}
                                slug="alchemy-of-souls"
                                name={`Alchemy Of Souls ${i}`}
                                category="Fantasi"
                                thumbnail="https://picsum.photos/id/1/300/300"
                                rating={i + 1}
                            />
                        ))}
                    </Flickity>
                </div>
                {/* End Featured */}

                {/* Start Browse */}
                <div className="mt-[50px]">
                    <div className="font-semibold text-[22px] text-black mb-4">Browse</div>

                    <Flickity className="gap-[30px]" options={flickityOptions}>
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <MovieCard 
                                key={i}
                                slug="alchemy-of-souls"
                                name={`Alchemy Of Souls ${i}`}
                                category="Fantasi"
                                thumbnail="https://picsum.photos/id/1/300/300"
                            />
                        ))}
                    </Flickity>

                </div>
                {/* End Browse */}

            </Authenticated>
    );
}