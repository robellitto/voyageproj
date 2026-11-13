
import ExperienceListing from "@/components/Experiences/ExperienceListing";
import ExperienceTopSection from "@/components/Experiences/ExperienceTopSection";


export default function Experiences(){
    return (
        <main className="relative flex flex-col gap-5 px-5 pt-5 sm:px-7 sm:pt-7">
            <ExperienceTopSection />
            <ExperienceListing />
        </main>
    )
}