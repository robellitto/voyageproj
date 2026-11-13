'use client';

import { Card,CardContent } from "@/components/ui/card";
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ChevronLeft, ChevronRight, LucidePanelsTopLeft } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";


export default function ImageCarousel({
  urls,
  className,
  alt,
}: {
  urls: string[];
  className?: string;
  alt?: string;
}) {

  const [api, setApi] = useState<CarouselApi>();
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        if (!api) return;

        const updateActiveIndex = () => {
            setActiveIndex(api.selectedScrollSnap());
        };

        updateActiveIndex();

        api.on("select", updateActiveIndex);

        return () => {
            api.off("select", updateActiveIndex);
        };
    }, [api]);


  return (
    <Carousel className={`w-full h-full  [&>div]:h-full ${className ?? ""}`} setApi={setApi}>
        <CarouselContent className="h-full">
          {urls.map((url, index) => (
              <CarouselItem key={index} className="relative h-full">
                  <div className="h-full relative">
                    <Image
                      fill
                      alt={alt as string}
                      src={url}
                      className="object-cover z-0"
                    />

                  </div>
              </CarouselItem>
              ))}
          </CarouselContent>

          <CarouselPrevious className="bg-transparent hover:bg-transparent" 
                            render={
                                <button className="left-0 h-full rounded-none px-10 border-none">
                                    <ChevronLeft className="size-18 text-white z-2"
                                                  strokeWidth={1}/>
                                    <div className="button-shadow-left-hover absolute inset-0 z-0"/>
                                </button>}
                            
            />
              
          
          <CarouselNext className="bg-transparent hover:bg-transparent" 
                        render={
                                <button className="right-0 h-full rounded-none px-10 border-none ">
                                    <ChevronRight className="size-18 z-2 "
                                                  color="white"
                                                  strokeWidth={1}/>
                                    <div className="button-shadow-right-hover absolute inset-0 z-0"/>
                                </button>}
            />
              
                 
        
        </Carousel>
        );
        }
 