// app/page.tsx
import HomePage from "@/components/homePage";
import { ListContainer } from "../components/discoverList";
import TrendingContainer from "../components/trendingList";
import Footer from "../components/footer";
// import LatestComments from "@/components/showComments";
import Recentviewed from "@/components/recentViewed";
import LatelyaddedMovies from "@/components/latelyaddedmovies";
import LatelyaddedSeries from "@/components/latelyaddedseries";

export default async function Home() {
  return (
    <main>
      <HomePage />
      <TrendingContainer />
      <LatelyaddedMovies />
      <LatelyaddedSeries />
      <ListContainer sectionId="discover" />
      <Recentviewed />
      <Footer />
      {/* <div style={{ margin: "20px 0", textAlign: "center" }}>
                <div id="container-797440741ec0bb96aefb06d349245c91" style={{ maxWidth: "1300px", maxHeight: "250px", margin: "0 auto" }}></div>
                <Script
                    id="revenue-ad"
                    async
                    data-cfasync="false"
                    strategy="afterInteractive"
                    src="//pl27769842.revenuecpmgate.com/797440741ec0bb96aefb06d349245c91/invoke.js"
                />
            </div> */}
    </main>
  );
}
