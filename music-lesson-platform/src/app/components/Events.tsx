'use client';

import { Calendar, MapPin, Users, ArrowRight, Music, Mic, Headphones, Guitar,  Drum } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const allEvents = [
  {
    id: 1,
    date: 'SEP 25',
    title: 'Piano Masterclass with Maestro',
    description: 'Advanced piano techniques with award-winning concert pianist, Dr. Elena Rodriguez.',
    location: 'Sydney Conservatorium • Hall A',
    attendees: '35 registered',
    color: 'bg-blue-100 text-blue-700',
    icon: Music,
    instrument: 'Piano',
    level: 'Intermediate to Advanced',
    price: '$65',
    status: 'past',
    image: '/images/events/piano-workshop.jpg',
    category: 'Masterclass',
  },
  {
    id: 2,
    date: 'OCT 08',
    title: 'Jazz Improvisation Workshop',
    description: 'Learn jazz improvisation techniques for guitar, saxophone, and piano players.',
    location: 'Melbourne Jazz Centre',
    attendees: '68 registered',
    color: 'bg-green-100 text-green-700',
    icon: Guitar,
    instrument: 'Guitar/Sax/Piano',
    level: 'All Levels',
    price: '$49',
    status: 'past',
    image: '/images/events/jazz-workshop.jpg',
    category: 'Workshop',
  },
  {
    id: 3,
    date: 'OCT 15',
    title: 'Future of Music Education Forum',
    description: 'Discussion on digital transformation in music education and teaching methodologies.',
    location: 'Online • Live Stream',
    attendees: '120 registered',
    color: 'bg-purple-100 text-purple-700',
    icon: Headphones,
    instrument: 'All Instruments',
    level: 'Teachers',
    price: 'Free',
    status: 'past',
    image: '/images/events/music-forum.jpg',
    category: 'Forum',
  },
  {
    id: 4,
    date: 'NOV 02',
    title: 'Vocal Technique Intensive',
    description: 'Weekend intensive focusing on breathing, range extension, and performance skills.',
    location: 'Sydney Opera House Rehearsal Room',
    attendees: '45 registered',
    color: 'bg-pink-100 text-pink-700',
    icon: Mic,
    instrument: 'Voice',
    level: 'Beginner to Intermediate',
    price: '$85',
    status: 'upcoming',
    image: '/images/events/vocal-intensive.jpg',
    category: 'Intensive',
  },
  {
    id: 5,
    date: 'NOV 15',
    title: 'Digital Music Production Seminar',
    description: 'Introduction to modern music production using Ableton Live and Logic Pro.',
    location: 'Online • Interactive Session',
    attendees: '89 registered',
    color: 'bg-indigo-100 text-indigo-700',
    icon: Headphones,
    instrument: 'Production',
    level: 'Beginner',
    price: '$55',
    status: 'upcoming',
    image: '/images/events/music-production.jpg',
    category: 'Seminar',
  },
  
  {
    id: 7,
    date: 'JAN 15',
    title: 'Drum Set Fundamentals',
    description: 'Learn essential drumming techniques, rudiments, and rhythm patterns.',
    location: 'Brisbane Music Academy',
    attendees: '32 registered',
    color: 'bg-red-100 text-red-700',
    icon: Drum,
    instrument: 'Drums',
    level: 'Beginner',
    price: '$60',
    status: 'upcoming',
    image: '/images/events/drum-workshop.jpg',
    category: 'Workshop',
  },
  {
    id: 8,
    date: 'FEB 22',
    title: 'Music Theory Bootcamp',
    description: 'Comprehensive music theory course for all instruments and skill levels.',
    location: 'Online • Live Interactive',
    attendees: '156 registered',
    color: 'bg-teal-100 text-teal-700',
    icon: Music,
    instrument: 'All Instruments',
    level: 'All Levels',
    price: '$45',
    status: 'upcoming',
    image: '/images/events/theory-bootcamp.jpg',
    category: 'Bootcamp',
  },
];

const categoryFilters = ['All', 'Workshop', 'Masterclass', 'Seminar', 'Intensive', 'Bootcamp', 'Forum'];
const statusFilters = ['All', 'Upcoming', 'Past'];

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredEvents = allEvents.filter(event => {
    const categoryMatch = selectedCategory === 'All' || event.category === selectedCategory;
    const statusMatch = selectedStatus === 'All' || 
                       (selectedStatus === 'Upcoming' && event.status === 'upcoming') ||
                       (selectedStatus === 'Past' && event.status === 'past');
    return categoryMatch && statusMatch;
  });

  const upcomingEvents = allEvents.filter(event => event.status === 'upcoming');
  const pastEvents = allEvents.filter(event => event.status === 'past');

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Music Events & Workshops
          </h2>
          <p className="text-lg text-gray-600">
            Join masterclasses, workshops, and seminars led by professional musicians and educators from around Australia.
          </p>
        </div>

        {/* Filter Section */}
        <div className="mb-12 bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Filter Events</h3>
              <div className="flex flex-wrap gap-3">
                {categoryFilters.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="flex flex-wrap gap-3">
                {statusFilters.map((status) => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedStatus === status
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredEvents.map((event) => {
            const EventIcon = event.icon;
            return (
              <div
                key={event.id}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-indigo-300"
              >
                {/* Event Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
                    <EventIcon className="h-16 w-16 text-white opacity-20" />
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className={`px-3 py-1 rounded-full ${event.color} font-bold text-sm backdrop-blur-sm`}>
                      {event.date}
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700">
                      {event.category}
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="px-3 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-white text-sm font-medium">
                      {event.instrument}
                    </div>
                  </div>
                </div>

                {/* Event Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className={`p-2 rounded-lg ${event.color}`}>
                        <EventIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-gray-500">{event.category}</div>
                        <div className="text-sm font-medium text-gray-700">{event.level}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">{event.price}</div>
                      {event.price !== 'Free' && (
                        <div className="text-xs text-gray-500">per person</div>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {event.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-gray-700">
                      <MapPin className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Users className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
                      <span className="text-sm">{event.attendees}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                      event.status === 'upcoming' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {event.status === 'upcoming' ? 'Upcoming' : 'Past Event'}
                    </span>
                    <button className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors flex items-center justify-center group/btn">
                      {event.status === 'upcoming' ? 'Register Now' : 'View Recording'}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Event Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-gray-900">{upcomingEvents.length}</div>
                <div className="text-gray-600">Upcoming Events</div>
              </div>
              <Calendar className="h-12 w-12 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-gray-900">{pastEvents.length}</div>
                <div className="text-gray-600">Past Events</div>
              </div>
              <Music className="h-12 w-12 text-green-400" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-gray-900">8+</div>
                <div className="text-gray-600">Music Categories</div>
              </div>
              <Users className="h-12 w-12 text-purple-400" />
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        {/* <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Never Miss a Music Event</h3>
          <p className="text-indigo-100 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter and get notified about new workshops, masterclasses, and special events.
          </p>
          <form className="max-w-md mx-auto">
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-indigo-200 focus:outline-none focus:border-white"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </button>
            </div>
          </form>
        </div> */}
      </div>
    </section>
  );
}