import { CheckCircle, Circle, Clock, ArrowRight } from 'lucide-react';

const phases = [
  {
    number: 'PHASE 1',
    title: 'Content Foundation',
    description: 'Static site, CMS, and responsive user registration.',
    status: 'current',
    weeks: 'Weeks 1-5',
    features: ['Public Website', 'User Registration', 'Admin Panel', 'CMS'],
  },
  {
    number: 'PHASE 2',
    title: 'Operations Hub',
    description: 'Manual payment tracking and smart class scheduling.',
    status: 'upcoming',
    weeks: 'Weeks 6-9',
    features: ['Payment Recording', 'Class Scheduling', 'Calendar', 'Notifications'],
  },
  {
    number: 'PHASE 3',
    title: 'Live Capability',
    description: 'Two-way audiovisual and in-lesson interactive chat.',
    status: 'upcoming',
    weeks: 'Weeks 10-15',
    features: ['Video Lessons', 'Screen Sharing', 'Recording', 'Chat'],
  },
  {
    number: 'PHASE 4',
    title: 'Global Scale',
    description: 'Full Stripe integration for automated Australian payments.',
    status: 'upcoming',
    weeks: 'Weeks 16-18',
    features: ['Stripe Integration', 'Online Payments', 'Receipts', 'Compliance'],
  },
];

export default function Roadmap() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Roadmap to Success
          </h2>
          <p className="text-lg text-gray-600">
            We've planned a 20-week development journey to build the ultimate learning environment.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 right-0 top-8 h-0.5 bg-gray-200 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {phases.map((phase, index) => (
              <div
                key={index}
                className={`relative ${
                  phase.status === 'current'
                    ? 'transform md:scale-105'
                    : 'opacity-90 hover:opacity-100'
                } transition-all`}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 -translate-x-1/2 top-8 w-4 h-4 rounded-full bg-white border-4 border-indigo-600 z-10 hidden md:block" />

                <div className={`rounded-2xl border p-6 bg-white shadow-lg ${
                  phase.status === 'current'
                    ? 'border-indigo-300 shadow-indigo-100'
                    : 'border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      phase.status === 'current'
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {phase.number}
                    </div>
                    {phase.status === 'current' ? (
                      <Clock className="h-5 w-5 text-indigo-600" />
                    ) : (
                      <Circle className="h-5 w-5 text-gray-400" />
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {phase.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {phase.description}
                  </p>

                  <div className="text-sm text-gray-500 mb-4 flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    {phase.weeks}
                  </div>

                  <div className="space-y-2">
                    {phase.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className="mt-6 w-full py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center rounded-full bg-indigo-50 px-6 py-3">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                <span className="text-sm text-gray-700">Completed</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-indigo-500 mr-2"></div>
                <span className="text-sm text-gray-700">Current</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-gray-400 mr-2"></div>
                <span className="text-sm text-gray-700">Upcoming</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}