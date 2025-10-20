import Heroside from "../components/public/Hero/heroSide";
import Heromain from "../components/public/Hero/heroMain"
export default function Homepage(){
    return(
        <>
      <div className="flex w-screen-2xl mx-auto gap-3 mt-2 h-[500px] px-4 md:px-12">
        <Heroside/>
        <Heromain/>
      </div>
        </>
    )
}