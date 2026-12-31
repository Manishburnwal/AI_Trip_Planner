import PageLayout from "@/components/PageLayout"
import type { RootState } from "@/redux/store"
import { useSelector } from "react-redux"

function Home() {
  const {user} = useSelector((state:RootState)=>state.auth)
  return (
    <PageLayout>
      <section>
        
      </section>
    </PageLayout>
  )
}

export default Home
