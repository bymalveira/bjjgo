import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import UpcomingEvents from '@/components/sections/UpcomingEvents';


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <UpcomingEvents />
    </main>
  );
}
