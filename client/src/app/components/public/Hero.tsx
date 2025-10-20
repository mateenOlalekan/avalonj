import HeroSlider from "./Hero/heroSide";
import Heromain from "./Hero/heroMain"

export default function Hero(){
    return(
        <div className="flex-1 h-full">
            <HeroSlider/>
            <Heromain/>
        </div>
    )
}