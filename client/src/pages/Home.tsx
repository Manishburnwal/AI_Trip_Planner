import PageLayout from "@/components/PageLayout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { APP_NAME, glass } from "@/lib/helpers"
import type { RootState } from "@/redux/store"
import { ArrowRight, Sparkles } from "lucide-react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import India from "@svg-maps/india"

interface MapState{
  id:string;
  name:string;
  path:string;
}


function Home() {
  const {user} = useSelector((state:RootState)=>state.auth)
  const firstName = user?.name?.split(" ")[0]
  const tripCoins = user?.tripCoins
  const navigate = useNavigate()
  return (
    <PageLayout>
      <section className="pb-12 sm:pb-16 lg:pt-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* text */}
          <div className="text-center lg:text-left">
            <Badge className="gap-1 border-blue-200 bg-white/70 text-blue-700 px-3 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5"/> Trip planning with AI
            </Badge>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {firstName ? `${firstName}, plan` : "Plan"} your next trip in {" "}
              <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">minutes, not days.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-base text-slate-600 sm:text-lg lg:mx-0">
              Give us your dates, budget and what you enjoy. {APP_NAME} puts together a day-by-day plan that you can change however you like.
            </p>

            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button className="h-12 w-full gap-2 rounded-xl bg-blue-600 px-6 text-base text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700 sm:w-auto" onClick={()=>navigate("/plan-trip")}>Plan a trip <ArrowRight className="h-4 w-4"/></Button>
              <Button variant="outline" className="h-12 w-full rounded-xl border-blue-200 bg-white/60 px-6 text-base text-slate-800 hover:bg-white sm:w-auto" onClick={()=>navigate("/trips")}>See my trips</Button>
            </div>

            <dl className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-4 text-center lg:mx-0 lg:text-left">
              {
                [
                  ["Day-wise","itineraries"],
                  ["Budget","aware"],
                  ["Watch","anything"]
                ].map(([a,b])=>(
                  <div key={a}>
                    <dt className="text-lg font-bold text-slate-900 sm:text-xl">{a}</dt>
                    <dd className="text-xs text-slate-500 sm:text-sm">{b}</dd>
                  </div>
                ))
              }
            </dl>
          </div>
          {/* map */}
          <div className="relative mx-auto w-full max-w-md">
            <div className={`rounded-3xl p-4 sm:p-6 ${glass}`}>
                <svg viewBox={India.viewBox} className="mx-auto w-full max-w-[18rem] sm:max-w-xs">
                  {India.locations.map((state:MapState)=>(
                    <path
                    key={state.id}
                    d={state.path}
                    className="cursor-pointer fill-blue-100 stroke-blue-300 transition-colors hover:fill-blue-300"
                    strokeWidth={1}
                    />
                  ))}
                </svg>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}

export default Home
