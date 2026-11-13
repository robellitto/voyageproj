import FeaturesAutoSlider from "@/components/Experiences/Destinations/FeaturesAutoSlider";
import ImageCarousel from "@/components/Experiences/Destinations/ImageCarousel";
import { Destination } from "@/components/Experiences/SearchContext";
import NumberOfGuestAndRoomPicker from "@/components/GuestAndRoom";
import { DateRangeDrawer } from "@/components/MobileDatePicker";
import { MoveRight, ShieldCheck, Star } from "lucide-react";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";

type DestinationPageProps= {
    params: Promise<{destination: string}>
}

export default async function DestinationPage({params}: DestinationPageProps){
    const {destination} = await params;
    const destinationName = destination ?  decodeURIComponent(destination) : "";

    const response = await fetch("http://localhost:3000/api/destinations");
    const data = await response.json() as Destination[]

    const destinationObj = data.find((item)=>item.name == destinationName);
    

    
    return (
        <main>
            {/** image gallery slider for the destination which lists its images */}
            <div className="w-full h-75 min-[800px]:h-100 flex justify-center">
                <ImageCarousel urls={destinationObj?.gallery as string[]} alt={`${destinationName} slider image`}/>
            </div>
            
            {/** features auto slider */}
            <FeaturesAutoSlider  />

            {/**  Overview of the place and booking section  */}
            <div className="px-5 min-[800px]:px-15 flex gap-15 items-start 
                            max-[1300px]:flex-col-reverse "
            >
                <div className="flex flex-1 gap-6 justify-between  items-start lg:flex-2">
                    <div className="flex flex-col gap-2 flex-12">
                        <p className="text-text-header font-semibold">overview</p>
                        <p className="text-text-main text-4xl font-extrabold tracking-wide">About The Experience</p>
                        <p className="opacity-85 tracking-wide text-clip">{destinationObj?.description}</p>
                    </div>

                    <div className="relative p-2 max-[1000px]:hidden flex-1 aspect-4/3 max-[1300px]:min-w-100 min-w-90 ">
                        <Image 
                            fill
                            src="/axum.jpg"
                            alt="overview Image"
                            className="block object-cover rounded-3xl"
                        />
                    </div>
                </div>
                
                <div className="p-6 flex  gap-6 rounded-lg w-full shadow-outline min-[1300px]:shadow-outline-lg
                                min-[1300px]:flex-col lg:flex-1 max-[1300px]:justify-between">

                    <div className="flex flex-col gap-1">
                        <div>
                            <p className="text-sm">From</p>
                            <p className="flex gap-2 items-baseline">
                                <span className="text-3xl font-extrabold">ETB {destinationObj?.price.toLocaleString()}</span>
                                <span>{"/per person"}</span>
                            </p>
                        </div>
                        <p className="flex gap-2 items-center max-[1300px]:hidden">
                            <Star fill="yellow" color="none"/>
                            <span>{destinationObj?.rating}</span>
                            <span className="opacity-90 text-[15px]">({(destinationObj?.reviewCount as number / 1000).toFixed(1)}k review)</span>
                        </p>
                    </div>

                    <div className="flex flex-col max-[1300px]:hidden gap-2">
                        <div className="gap-2 flex-col flex">
                            <label className="text-lg font-semibold">Select Date</label>
                            <DateRangeDrawer className={` flex-1 rounded-xl text-text-main max-[960px]:py-3 shadow-outline p-3 `}/>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                            <label className="text-lg font-semibold">Participants</label>
                            <NumberOfGuestAndRoomPicker className=" flex-1 shadow-outline rounded-xl p-3" onlyInclude="guest" />
                        </div>
                    </div>
                    <div className="flex flex-col min-[1300px]:w-full  gap-3">
                        <button className="bg-text-header p-3 text-white rounded-lg flex gap-2 justify-center items-center 
                                            max-[1300px]:h-full max-[1300px]:px-20">
                            Book Now <MoveRight className="max-[1300px]:hidden" />
                        </button>
                        <span className="flex gap-3 self-center opacity-70 text-sm items-center max-[1300px]:hidden">
                            <ShieldCheck /> Secured booking & payment
                        </span>
                    </div>
                </div>
                
            </div>
                
            


        </main>
    
    )
}

