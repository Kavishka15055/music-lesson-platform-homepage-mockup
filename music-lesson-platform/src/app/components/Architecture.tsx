import { Cpu, Database, Video, Cloud, Smartphone } from 'lucide-react';

const techStack = [
  {
    category: 'Frontend',
    icon: Smartphone,
    technologies: ['React.js / Next.js', 'TypeScript', 'Tailwind CSS'],
    color: 'bg-blue-100 text-blue-600',
  },
  {
    category: 'Backend',
    icon: Cpu,
    technologies: ['Node.js / NestJS', 'RESTful APIs', 'JWT Auth'],
    color: 'bg-green-100 text-green-600',
  },
  {
    category: 'Database',
    icon: Database,
    technologies: ['PostgreSQL', 'TypeORM', 'Redis Cache'],
    color: 'bg-purple-100 text-purple-600',
  },
  {
    category: 'Video Tech',
    icon: Video,
    technologies: ['Agora SDK', 'Twilio', 'Cloud Recording'],
    color: 'bg-amber-100 text-amber-600',
  },
  {
    category: 'Hosting',
    icon: Cloud,
    technologies: ['AWS Sydney', 'Vercel', 'Cloudflare'],
    color: 'bg-indigo-100 text-indigo-600',
  },
];

export default function Architecture() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            System Architecture
          </h2>
          <p className="text-lg text-gray-600">
            Built with modern, scalable technologies for optimal performance and reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {techStack.map((tech, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-b from-white to-gray-50 rounded-xl border border-gray-200 p-6 hover:border-indigo-300 transition-all hover:shadow-lg"
            >
              <div className="flex flex-col items-center text-center">
                <div className={`p-4 rounded-full ${tech.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <tech.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {tech.category}
                </h3>
                <div className="space-y-2">
                  {tech.technologies.map((item, idx) => (
                    <div
                      key={idx}
                      className="text-sm text-gray-600 px-3 py-1 bg-gray-100 rounded-lg"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-100">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600">99.9%</div>
              <div className="text-gray-700 mt-2">Uptime SLA</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600">&lt;100ms</div>
              <div className="text-gray-700 mt-2">API Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600">AES-256</div>
              <div className="text-gray-700 mt-2">Data Encryption</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}