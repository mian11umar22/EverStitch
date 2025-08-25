import BestSeller from "./BestSeller";
import LatestCollections from "./LatestCollections";
import NewsLetter from "../NewsLetter/NewsLetter";
import HeroSection from "./HeroSection";

export default function Home(){
    return <div>
        <HeroSection/>
        <LatestCollections/>
        <BestSeller/>
        <NewsLetter/>
    </div>
}