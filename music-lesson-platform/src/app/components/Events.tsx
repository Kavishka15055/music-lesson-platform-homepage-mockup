import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

const events = [
  {
    date: 'OCT 15',
    title: 'Future of EdTech Workshop',
    description: 'A deep dive into AI and live collaboration for classrooms.',
    location: 'Online • Live Stream',
    attendees: '45 registered',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    date: 'NOV 02',
    title: 'Digital Payments Seminar',
    description: 'Understanding Stripe integration and Australian compliance.',
    location: 'Sydney Tech Hub',
    attendees: '120 registered',
    color: 'bg-green-100 text-green-700',
  },
  {
    date: 'DEC 10',
    title: 'Teacher Networking Night',
    description: 'Meet other educators using the EduStream platform.',
    location: 'Melbourne • Virtual',
    attendees: '85 registered',
    color: 'bg-purple-100 text-purple-700',
  },
];

export default function Events() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Upcoming Events
            </h2>
            <p className="text-lg text-gray-600">
              Join our upcoming workshops and live seminars to enhance your teaching and learning experience.
            </p>
          </div>
          <a
            href="/events"
            className="mt-6 lg:mt-0 inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-500"
          >
            View All Events
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-indigo-300"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`px-4 py-2 rounded-lg ${event.color} font-bold`}>
                    {event.date}
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-gray-100 rounded-lg">
                    <Calendar className="h-5 w-5 text-gray-500" />
                  </button>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {event.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {event.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center text-gray-700">
                    <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                    {event.location}
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Users className="h-5 w-5 text-gray-400 mr-3" />
                    {event.attendees}
                  </div>
                </div>

                <button className="mt-8 w-full py-3 rounded-lg bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center group/btn">
                  Register Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}