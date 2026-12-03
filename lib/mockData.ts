export interface MockTestimonial {
  id: string;
  name: string;
  initials: string;
  program: string;
  quote: string;
}

export interface MockEvent {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string | null;
  eventDate: string;
}

export interface MockNewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: 'ANNOUNCEMENT' | 'EVENT';
  coverImage: string | null;
  eventDate: string | null;
  createdAt: string;
}

export interface MockProgram {
  id: string;
  code: string;
  name: string;
  fullName: string;
  duration: string;
  description: string;
  highlights: string[];
  affiliatedWith: string;
  slug: string;
}

export interface MockGalleryPhoto {
  id: string;
  imageUrl: string;
  caption: string | null;
  order: number;
}

export interface MockGalleryAlbum {
  id: string;
  title: string;
  description: string | null;
  coverImage: string;
  createdAt: string;
  photos: MockGalleryPhoto[];
  _count: {
    photos: number;
  };
}

export const MOCK_TESTIMONIALS: MockTestimonial[] = [
  {
    id: 'mock-test-1',
    name: 'Ushna Khadka',
    initials: 'UK',
    program: 'BHM (Hospitality)',
    quote:
      'The hands-on practice in high-end culinary labs allowed me to confidently secure a direct international internship at a luxury hotel in Dubai.',
  },
  {
    id: 'mock-test-2',
    name: 'Srijan Thapa',
    initials: 'ST',
    program: 'BBA (Management)',
    quote:
      'Times School offers brilliant mentors who push boundaries. The environment is extremely collaborative, matching real-world corporate scenarios.',
  },
  {
    id: 'mock-test-3',
    name: 'Binita Subedi',
    initials: 'BS',
    program: 'B.Tech Food',
    quote:
      'The food technology labs are outstanding. Under the guidance of research mentors, I transitioned directly into a national quality research post.',
  },
  {
    id: 'mock-test-4',
    name: 'Bishrut Rajbhandari',
    initials: 'BR',
    program: 'BIT (Information Tech)',
    quote:
      'Studying IT at Times School helped me gain practical experience early. Direct project-based learning helped me focus on real software engineering skills.',
  },
  {
    id: 'mock-test-5',
    name: 'Aayusha Maharjan',
    initials: 'AM',
    program: 'BCA (Computer App)',
    quote:
      'From hackathons to industry guest lectures, Times School gave me the confidence and portfolio to land a full-stack developer role before graduation.',
  },
  {
    id: 'mock-test-6',
    name: 'Rohan Gurung',
    initials: 'RG',
    program: 'BIT (Information Tech)',
    quote:
      'The faculty support and international pathway options at Times School made my transition into global tech teams seamless and rewarding.',
  },
];

export const MOCK_EVENTS: MockEvent[] = [
  {
    id: 'mock-event-1',
    title: 'Annual Tech Innovation & Food Exhibition',
    description:
      'BIT, BCA, and B.Tech Food students showcase live software prototypes, IoT hardware, and food science research models.',
    category: 'Academic',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800',
    eventDate: '2026-12-18T10:00:00Z',
  },
  {
    id: 'mock-event-2',
    title: 'Intra-School Futsal Championship',
    description:
      'Annual inter-semester futsal tournament bringing together student teams for a week of spirited competition and sportsmanship.',
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800',
    eventDate: '2026-12-22T09:00:00Z',
  },
  {
    id: 'mock-event-3',
    title: 'Bagmati Riverbank Clean-Up Drive',
    description:
      'A community outreach initiative led by the Times School Student Council to promote environmental stewardship in Kathmandu.',
    category: 'Community',
    imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=800',
    eventDate: '2027-01-08T08:00:00Z',
  },
  {
    id: 'mock-event-4',
    title: 'Hospitality & Culinary Arts Gala',
    description:
      'BHM students host a themed multi-course dining experience demonstrating fine-dining service and international culinary craft.',
    category: 'Cultural',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800',
    eventDate: '2027-01-19T16:00:00Z',
  },
  {
    id: 'mock-event-5',
    title: '48-Hour Campus Hackathon',
    description:
      'Cross-disciplinary coding sprint where student teams build practical civic and enterprise applications with alumni mentors.',
    category: 'Academic',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800',
    eventDate: '2027-02-05T09:00:00Z',
  },
  {
    id: 'mock-event-6',
    title: 'Spring Cultural & Music Fest',
    description:
      'An evening of live student bands, traditional performances, and creative showcases celebrating campus diversity.',
    category: 'Cultural',
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800',
    eventDate: '2027-02-14T15:00:00Z',
  },
];

export const MOCK_NEWS: MockNewsItem[] = [
  {
    id: 'mock-news-1',
    title: 'Admissions Open for 2027 Intake — No Entrance Exam for BIT',
    slug: 'admissions-open-2027-intake',
    excerpt:
      'Times School announces admissions open for the 2027 academic year across BIT, BCA, BBA, BHM, and B.Tech Food programs.',
    content:
      '<p>Times School is pleased to announce that applications are now open for the 2027 academic intake across all undergraduate programs: BIT, BCA, BBA, BHM, and B.Tech Food.</p><p>Eligible applicants for the Bachelor of Information Technology (BIT) program can enroll directly without an entrance examination. Merit-based scholarships are available for early applicants.</p>',
    category: 'ANNOUNCEMENT',
    coverImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800',
    eventDate: null,
    createdAt: '2026-11-28T09:00:00Z',
  },
  {
    id: 'mock-news-2',
    title: 'Final Examination Timetable Published for Fall Semester',
    slug: 'final-exam-timetable-fall-semester',
    excerpt:
      'The Office of Examinations has released the complete schedule for upcoming semester-end theory and practical assessments.',
    content:
      '<p>Students of BIT, BCA, BBA, BHM, and B.Tech Food are informed that the Fall Semester examination timetable has been finalized.</p><p>Please collect your admit cards from the academic administration desk at least three days prior to your first examination date.</p>',
    category: 'ANNOUNCEMENT',
    coverImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800',
    eventDate: null,
    createdAt: '2026-11-22T10:30:00Z',
  },
  {
    id: 'mock-news-3',
    title: 'Annual Tech Innovation & Food Exhibition 2026',
    slug: 'annual-tech-innovation-food-exhibition-2026',
    excerpt:
      'Experience cutting-edge IT solutions, robotics demos, and food technology innovations developed by Times School students.',
    content:
      '<p>Join us on campus for the Annual Tech Innovation & Food Exhibition where our students present capstone projects, software systems, and food quality research.</p><p>Industry partners, parents, and prospective students are warmly invited to attend.</p>',
    category: 'EVENT',
    coverImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800',
    eventDate: '2026-12-18T10:00:00Z',
    createdAt: '2026-11-18T08:00:00Z',
  },
  {
    id: 'mock-news-4',
    title: 'Nilai University Pathway & MOU Renewal Ceremony',
    slug: 'nilai-university-mou-renewal-ceremony',
    excerpt:
      'Times School strengthens global academic pathways by renewing its credit-transfer and internship agreement with Nilai University.',
    content:
      '<p>Times School has renewed its international academic partnership with Nilai University, Malaysia, ensuring continued credit-transfer opportunities and global internships for BIT, BBA, and BHM students.</p>',
    category: 'ANNOUNCEMENT',
    coverImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800',
    eventDate: null,
    createdAt: '2026-11-10T11:00:00Z',
  },
  {
    id: 'mock-news-5',
    title: 'Merit Scholarship Applications Open for New Enrollees',
    slug: 'merit-scholarship-applications-open',
    excerpt:
      'High-achieving +2 graduates can apply for up to 50% tuition scholarships across all undergraduate streams.',
    content:
      '<p>Times School is committed to rewarding academic excellence. Students with strong +2 results or demonstrated leadership in technology, hospitality, and community service are encouraged to apply for merit scholarships during admission.</p>',
    category: 'ANNOUNCEMENT',
    coverImage: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=800',
    eventDate: null,
    createdAt: '2026-11-04T09:15:00Z',
  },
  {
    id: 'mock-news-6',
    title: 'Career Readiness & Industry Placement Workshop',
    slug: 'career-readiness-industry-placement-workshop',
    excerpt:
      'Final-year students participate in mock interviews, portfolio reviews, and networking sessions with partner employers.',
    content:
      '<p>Our Career Placement Cell is hosting a full-day readiness workshop featuring HR leads and senior engineers from leading Nepali and international companies.</p>',
    category: 'EVENT',
    coverImage: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800',
    eventDate: '2027-01-12T10:00:00Z',
    createdAt: '2026-10-29T14:00:00Z',
  },
];

export const MOCK_PROGRAMS: MockProgram[] = [
  {
    id: 'mock-prog-bit',
    code: 'BIT',
    name: 'BIT',
    fullName: 'Bachelor of Information Technology',
    duration: '4 Years',
    description:
      'Times School offers a world-class Bachelor of Information Technology (BIT) program designed to deliver a comprehensive foundation in modern software development, data administration, cloud computing, and networking interfaces.',
    highlights: ['No entrance exam', 'Industry-ready curriculum', 'Software & networking focus'],
    affiliatedWith: 'Nilai University, Malaysia',
    slug: 'bit-bachelor-of-information-technology',
  },
  {
    id: 'mock-prog-bhm',
    code: 'BHM',
    name: 'BHM',
    fullName: 'Bachelor of Hotel Management',
    duration: '4 Years',
    description:
      'Our Bachelor of Hotel Management (BHM) prepares students for rapid placement in the global hospitality sector. The course combines practical culinary and operations management with international service standards.',
    highlights: ['International internships', 'Nilai University affiliated', 'Global placement support'],
    affiliatedWith: 'Nilai University, Malaysia',
    slug: 'bhm-bachelor-of-hotel-management',
  },
  {
    id: 'mock-prog-bba',
    code: 'BBA',
    name: 'BBA',
    fullName: 'Bachelor of Business Administration',
    duration: '4 Years',
    description:
      'The Bachelor of Business Administration (BBA) at Times School equips future corporate leaders with core competencies in digital marketing, financial management, entrepreneurship, and strategy.',
    highlights: ['Entrepreneurship focus', 'Live business projects', 'Industry mentorship'],
    affiliatedWith: 'Nilai University, Malaysia',
    slug: 'bba-bachelor-of-business-administration',
  },
  {
    id: 'mock-prog-bca',
    code: 'BCA',
    name: 'BCA',
    fullName: 'Bachelor of Computer Applications',
    duration: '4 Years',
    description:
      'The Bachelor of Computer Applications (BCA) focuses on programming principles, web applications, and database administration with structured local relevance and project-centered learning cycles.',
    highlights: ['TU affiliated', 'Programming & databases', 'Project-based learning models'],
    affiliatedWith: 'Tribhuvan University',
    slug: 'bca-bachelor-of-computer-applications',
  },
  {
    id: 'mock-prog-btech',
    code: 'BTECH',
    name: 'B.Tech Food',
    fullName: 'Bachelor of Food Technology',
    duration: '4 Years',
    description:
      'The Bachelor of Food Technology (B.Tech Food) program offers deep academic research alongside experimental laboratory training in food processing, nutrition chemistry, and industrial quality control.',
    highlights: ['Advanced science labs', 'Industry partnerships', 'Research opportunities'],
    affiliatedWith: 'Tribhuvan University',
    slug: 'btech-food-technology',
  },
];

export const MOCK_GALLERY_ALBUMS: MockGalleryAlbum[] = [
  {
    id: 'mock-album-campus',
    title: 'Campus Infrastructure',
    description: 'Explore the classrooms, lecture halls, library, and student common spaces at Times School.',
    coverImage: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800',
    createdAt: '2026-10-15T10:00:00Z',
    _count: { photos: 2 },
    photos: [
      {
        id: 'mock-photo-1',
        imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800',
        caption: 'Library and Quiet Reading Room',
        order: 0,
      },
      {
        id: 'mock-photo-2',
        imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800',
        caption: 'Main Academic Building',
        order: 1,
      },
    ],
  },
  {
    id: 'mock-album-labs',
    title: 'Advanced Laboratories',
    description: 'Step inside our modern computer networking suites, food science labs, and hospitality kitchens.',
    coverImage: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800',
    createdAt: '2026-10-20T10:00:00Z',
    _count: { photos: 2 },
    photos: [
      {
        id: 'mock-photo-3',
        imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800',
        caption: 'Software & Networking Lab',
        order: 0,
      },
      {
        id: 'mock-photo-4',
        imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800',
        caption: 'BHM Culinary Training Kitchen',
        order: 1,
      },
    ],
  },
];

export const MOCK_RECENT_PHOTOS = MOCK_GALLERY_ALBUMS.flatMap((album) =>
  album.photos.map((photo) => ({
    id: photo.id,
    imageUrl: photo.imageUrl,
    caption: photo.caption,
    album: {
      id: album.id,
      title: album.title,
    },
  }))
).slice(0, 4);
