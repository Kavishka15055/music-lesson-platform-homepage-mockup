import Header from '../components/Header';
import Footer from '../components/Footer';
import Events from '../components/Events';

export default function EventsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Events showAll={true} />
      </main>
      <Footer />
    </div>
  );
}
