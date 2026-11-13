import { Calendar, Clock1, Clock4, UserRoundGroup } from "lucide-react"
import { Feature } from "../SearchContext"

export const featuresList:Feature[] = [
    {
        feature: "freeCancellation",
        ICON: Calendar,
        title: "Free Cancellation",
        description: "Up to 24 hours"
    },
    {
        feature: "fullDayTour",
        ICON: Clock1,
        title: "Full Day Tour",
        description: "Up to 24 hours"
    },
    
    {
        feature: "smallGroup",
        ICON: UserRoundGroup,
        title: "Small Group",
        description: "Max of 12 people"
    },
    {
        feature: "halfDayTour",
        ICON: Clock4,
        title: "Half Day Tour",
        description: "Up to 24 hours"
    },
    {
        feature: "english",
        ICON: UserRoundGroup,
        title: "English",
        description: "Guide language"
    },

]




export default function({features}: {features?:string[]|null}){
    const filteredFeatures = !features ? featuresList : featuresList.filter((feature)=>features.includes(feature.feature))
    return(
        <div className="flex flex-wrap gap-3 p-3 justify-start">
            {
                filteredFeatures.map((feature,index)=>{
                        const ICON = feature.ICON
                        return (<div className="flex gap-5 items-center p-3 flex-wrap mr-auto" key={index}>
                            <ICON className="p-2 rounded-full bg-gray-100 w-10 h-auto" />
                            <div className="flex flex-col gap-1">
                                <p className="text-sm font-semibold">{feature.title}</p>
                                <p className="text-xs font-extralight text-gray-500 tracking-wider">{feature.description}</p>
                            </div>
                        </div>)
                        }
                )
                
            }
            
        </div>
    )
}