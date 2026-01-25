'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Music, Users, Award, Video } from 'lucide-react';

const galleryCategories = [
  { id: 'all', label: 'All Photos' },
  { id: 'performances', label: 'Student Performances' },
  { id: 'instruments', label: 'Instruments' },
  { id: 'teachers', label: 'Our Teachers' },
  { id: 'events', label: 'Music Events' },
  { id: 'studios', label: 'Teaching Studios' },
];

const galleryImages = [
  {
    id: 1,
    src: '/images/gallery/piano-lesson.jpg',
    alt: 'Piano lesson with teacher',
    category: 'performances',
    title: 'Advanced Piano Masterclass',
    description: 'Student performing at annual recital',
    tags: ['piano', 'recital', 'masterclass'],
    featured: true,
  },
  {
    id: 2,
    src: '/images/gallery/guitar-workshop.jpg',
    alt: 'Guitar workshop session',
    category: 'events',
    title: 'Guitar Techniques Workshop',
    description: 'Group workshop on fingerstyle techniques',
    tags: ['guitar', 'workshop', 'group'],
    featured: true,
  },
  {
    id: 3,
    src: '/images/gallery/violin-studio.jpg',
    alt: 'Violin practice studio',
    category: 'studios',
    title: 'Soundproof Violin Studio',
    description: 'Professional recording and practice space',
    tags: ['violin', 'studio', 'acoustic'],
  },
  {
    id: 4,
    src: '/images/gallery/drum-set.jpg',
    alt: 'Professional drum set',
    category: 'instruments',
    title: 'Pearl Drum Kit',
    description: 'Professional drum kit used in lessons',
    tags: ['drums', 'percussion', 'equipment'],
  },
  {
    id: 5,
    src: '/images/gallery/vocal-coach.jpg',
    alt: 'Vocal coaching session',
    category: 'teachers',
    title: 'Vocal Technique Session',
    description: 'One-on-one vocal coaching',
    tags: ['voice', 'coaching', 'technique'],
  },
  {
    id: 6,
    src: '/images/gallery/student-recital.jpg',
    alt: 'Student recital performance',
    category: 'performances',
    title: 'Annual Student Recital',
    description: 'Students showcasing their progress',
    tags: ['performance', 'recital', 'students'],
  },
  {
    id: 7,
    src: '/images/gallery/saxophone.jpg',
    alt: 'Saxophone lessons',
    category: 'instruments',
    title: 'Saxophone Breathing Techniques',
    description: 'Focusing on breath control and tone',
    tags: ['saxophone', 'breathing', 'technique'],
  },
  {
    id: 8,
    src: '/images/gallery/music-theory.jpg',
    alt: 'Music theory class',
    category: 'events',
    title: 'Music Theory Workshop',
    description: 'Interactive theory session',
    tags: ['theory', 'workshop', 'education'],
  },
  {
    id: 9,
    src: '/images/gallery/cello.jpg',
    alt: 'Cello performance',
    category: 'performances',
    title: 'Cello Solo Performance',
    description: 'Advanced student performance',
    tags: ['cello', 'solo', 'performance'],
  },
  {
    id: 10,
    src: '/images/gallery/teacher-profile.jpg',
    alt: 'Music teacher profile',
    category: 'teachers',
    title: 'Certified Piano Instructor',
    description: 'AMEB certified teacher with 15+ years experience',
    tags: ['teacher', 'piano', 'certified'],
  },
  {
    id: 11,
    src: '/images/gallery/recording-studio.jpg',
    alt: 'Music recording studio',
    category: 'studios',
    title: 'Professional Recording Studio',
    description: 'High-quality audio recording facilities',
    tags: ['studio', 'recording', 'audio'],
  },
  {
    id: 12,
    src: '/images/gallery/flute.jpg',
    alt: 'Flute lessons',
    category: 'instruments',
    title: 'Flute Embouchure Training',
    description: 'Mastering flute mouth positioning',
    tags: ['flute', 'technique', 'woodwind'],
  },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const featuredImages = galleryImages.filter(img => img.featured);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    let newIndex;
    if (direction === 'prev') {
      newIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    } else {
      newIndex = (currentIndex + 1) % galleryImages.length;
    }
    setCurrentIndex(newIndex);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-2 mb-6">
            <Music className="h-5 w-5 text-indigo-600 mr-2" />
            <span className="text-sm font-medium text-indigo-700">Visual Journey</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Music Gallery
          </h1>
          <p className="text-lg text-gray-600">
            Explore moments from our lessons, performances, studios, and music community.
            See the passion and dedication that makes our platform special.
          </p>
        </div>

        {/* Featured Gallery */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Award className="h-6 w-6 text-amber-500 mr-2" />
            Featured Moments
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 cursor-pointer transform transition-all hover:scale-[1.02]"
                onClick={() => openLightbox(image.id - 1)}
              >
                {/* Placeholder image with gradient */}
                <div className="aspect-[4/3] relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Music className="h-16 w-16 text-white opacity-20" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                        {image.category}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-1">{image.title}</h3>
                    <p className="text-white/80">{image.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {galleryCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all hover:border-indigo-300 cursor-pointer"
                onClick={() => openLightbox(image.id - 1)}
              >
                {/* Image Container */}
                <div className="aspect-square relative bg-gradient-to-br from-gray-100 to-gray-200">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Music className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                      <div className="text-gray-400 text-sm">{image.title}</div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-4 right-4">
                    <div className="px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-white text-xs">
                      {image.category}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
                    {image.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {image.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {image.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-white text-center p-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-3">
                      <Video className="h-6 w-6" />
                    </div>
                    <div className="font-medium">Click to view</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery Stats */}
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-8 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">{galleryImages.length}</div>
              <div className="text-gray-600">Music Moments</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">{featuredImages.length}</div>
              <div className="text-gray-600">Featured Photos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">6</div>
              <div className="text-gray-600">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">24+</div>
              <div className="text-gray-600">Instruments Featured</div>
            </div>
          </div>
        </div>

        
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-gray-300 z-10"
          >
            <X className="h-8 w-8" />
          </button>

          <button
            onClick={() => navigateImage('prev')}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>

          <button
            onClick={() => navigateImage('next')}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronRight className="h-8 w-8" />
          </button>

          <div className="max-w-4xl w-full">
            {/* Current Image Display */}
            <div className="relative aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4">
              <div className="absolute inset-0 flex items-center justify-center">
                <Music className="h-32 w-32 text-white opacity-20" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {galleryImages[currentIndex].title}
                </h3>
                <p className="text-white/80 mb-3">
                  {galleryImages[currentIndex].description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {galleryImages[currentIndex].tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Image Info */}
            <div className="bg-white rounded-lg p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-sm text-gray-500">Category</div>
                  <div className="font-medium text-gray-900">{galleryImages[currentIndex].category}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Upload Date</div>
                  <div className="font-medium text-gray-900">Dec 15, 2024</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Location</div>
                  <div className="font-medium text-gray-900">Sydney Studio</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Instrument</div>
                  <div className="font-medium text-gray-900">
                    {galleryImages[currentIndex].tags.find(t => 
                      ['piano', 'guitar', 'violin', 'drums', 'voice', 'saxophone', 'flute', 'cello'].includes(t)
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="absolute bottom-6 left-0 right-0 px-6">
            <div className="flex space-x-3 overflow-x-auto pb-2">
              {galleryImages.map((img, index) => (
                <button
                  key={img.id}
                  onClick={() => setCurrentIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden ${
                    currentIndex === index ? 'ring-2 ring-white ring-offset-2 ring-offset-black' : ''
                  }`}
                >
                  <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                    <Music className="h-6 w-6 text-white opacity-50" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}