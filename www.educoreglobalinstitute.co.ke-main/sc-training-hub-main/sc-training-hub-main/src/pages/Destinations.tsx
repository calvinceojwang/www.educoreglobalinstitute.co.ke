import { useState, useMemo } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CourseCard } from "@/components/training/CourseCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, Filter, MapPin, ArrowLeft, Globe } from "lucide-react";

// Continent and Country Data
const continentsData = [
  {
    name: "Africa",
    icon: "🌍",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=250&fit=crop",
    countries: [
      { name: "Kenya", code: "kenya", cities: ["Nairobi", "Mombasa", "Naivasha", "Nakuru", "Kisumu"] },
      { name: "South Africa", code: "south-africa", cities: ["Johannesburg", "Cape Town", "Pretoria"] },
      { name: "Tanzania", code: "tanzania", cities: ["Dar es Salaam", "Zanzibar", "Arusha"] },
      { name: "Rwanda", code: "rwanda", cities: ["Kigali"] },
      { name: "Uganda", code: "uganda", cities: ["Kampala"] },
      { name: "Nigeria", code: "nigeria", cities: ["Lagos", "Abuja"] },
      { name: "Ghana", code: "ghana", cities: ["Accra"] },
    ],
  },
  {
    name: "Asia",
    icon: "🌏",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=250&fit=crop",
    countries: [
      { name: "United Arab Emirates", code: "uae", cities: ["Dubai"] },
      { name: "Saudi Arabia", code: "saudi-arabia", cities: ["Riyadh", "Jeddah"] },
      { name: "Malaysia", code: "malaysia", cities: ["Kuala Lumpur"] },
      { name: "Singapore", code: "singapore", cities: ["Singapore"] },
    ],
  },
  {
    name: "Virtual",
    icon: "💻",
    image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=400&h=250&fit=crop",
    countries: [
      { name: "Online Training", code: "virtual", cities: ["Zoom Sessions"] },
    ],
  },
];

// Flatten destinations for lookup
const allDestinations = continentsData.flatMap(continent => 
  continent.countries.flatMap(country => 
    country.cities.map(city => ({
      continent: continent.name,
      country: country.name,
      countryCode: country.code,
      city,
      code: `${city.toLowerCase().replace(/\s+/g, '-')}-${country.code}`,
    }))
  )
);

// Add virtual destination
allDestinations.push({
  continent: "Virtual",
  country: "Online",
  countryCode: "virtual",
  city: "Virtual (Zoom)",
  code: "virtual",
});

const allCourses = [
  { id: "1", title: "Software Testing Fundamentals", category: "Quality Assurance", duration: "5 Days", price: 42000, image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop", rating: 4.8, students: 1560 },
  { id: "2", title: "Automated Testing with Selenium", category: "Quality Assurance", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop", rating: 4.7, students: 1340 },
  { id: "10", title: "Data Science with Python", category: "Data Science", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", rating: 4.9, students: 2340 },
  { id: "11", title: "Machine Learning Fundamentals", category: "Data Science", duration: "5 Days", price: 62000, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop", rating: 4.8, students: 1980 },
  { id: "18", title: "Project Management Professional (PMP)", category: "Project Management", duration: "5 Days", price: 70000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.9, students: 2890 },
  { id: "19", title: "Agile & Scrum Mastery", category: "Project Management", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&h=400&fit=crop", rating: 4.8, students: 2340 },
  { id: "35", title: "Full Stack Web Development", category: "Information Technology", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop", rating: 4.9, students: 2890 },
  { id: "36", title: "Cloud Computing with AWS", category: "Information Technology", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop", rating: 4.8, students: 2340 },
  { id: "59", title: "Executive Leadership Program", category: "Leadership", duration: "5 Days", price: 75000, image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop", rating: 4.9, students: 1890 },
  { id: "66", title: "Cybersecurity Fundamentals", category: "Cyber Security", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop", rating: 4.9, students: 2120 },
  { id: "74", title: "Digital Marketing Mastery", category: "Marketing", duration: "5 Days", price: 42000, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop", rating: 4.8, students: 2890 },
  { id: "41", title: "Data Analytics with Power BI", category: "Data Analytics", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", rating: 4.8, students: 2670 },
];

const categories = [
  { value: "all", label: "All Categories" },
  { value: "Quality Assurance", label: "Quality Assurance" },
  { value: "Data Science", label: "Data Science" },
  { value: "Project Management", label: "Project Management" },
  { value: "Information Technology", label: "Information Technology" },
  { value: "Leadership", label: "Leadership" },
  { value: "Cyber Security", label: "Cyber Security" },
  { value: "Marketing", label: "Marketing" },
  { value: "Data Analytics", label: "Data Analytics" },
];

const Destinations = () => {
  const { code } = useParams<{ code: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedContinent = searchParams.get("continent");
  const selectedCountry = searchParams.get("country");
  
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  // Find destination info
  const destination = allDestinations.find(d => d.code === code);

  const filteredCourses = useMemo(() => {
    let courses = [...allCourses];
    
    if (search) {
      const searchLower = search.toLowerCase();
      courses = courses.filter(
        (c) =>
          c.title.toLowerCase().includes(searchLower) ||
          c.category.toLowerCase().includes(searchLower)
      );
    }
    
    if (category !== "all") {
      courses = courses.filter((c) => c.category === category);
    }
    
    return courses;
  }, [search, category]);

  // Get countries for selected continent
  const continentCountries = useMemo(() => {
    if (!selectedContinent) return [];
    const continent = continentsData.find(c => c.name === selectedContinent);
    return continent?.countries || [];
  }, [selectedContinent]);

  // If we have a destination code, show courses for that destination
  if (code && destination) {
    const displayName = code === "virtual" 
      ? "Virtual Training Sessions" 
      : `${destination.city}, ${destination.country}`;

    return (
      <Layout>
        {/* Header */}
        <section className="hero-gradient py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <MapPin className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Training Sessions in <span className="text-accent">{displayName}</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto leading-relaxed">
              Welcome to {destination.city} – a hub of learning and innovation! Our training courses are crafted for ambitious professionals who are ready to level up their skills and make a meaningful impact.
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="py-4 sm:py-6 bg-card border-b border-border sticky top-16 lg:top-20 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/destinations">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  All Destinations
                </Button>
              </Link>
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search courses..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="sm:w-56">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Courses Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <p className="text-muted-foreground mb-6">
              Showing {filteredCourses.length} courses available in {displayName}
            </p>
            
            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
                {filteredCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground">No courses found</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Try adjusting your search or filters
                </p>
              </div>
            )}
          </div>
        </section>
      </Layout>
    );
  }

  // If a country is selected, show cities
  if (selectedCountry) {
    const continent = continentsData.find(c => c.name === selectedContinent);
    const country = continent?.countries.find(c => c.code === selectedCountry);
    
    if (country) {
      return (
        <Layout>
          <section className="hero-gradient py-16 lg:py-24">
            <div className="container mx-auto px-4 text-center">
              <Globe className="w-12 h-12 text-primary-foreground mx-auto mb-4" />
              <h1 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-4">
                Training Locations in {country.name}
              </h1>
              <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
                Select a city to explore available training programs
              </p>
            </div>
          </section>

          <section className="py-12">
            <div className="container mx-auto px-4">
              <div className="flex items-center gap-3 mb-8">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSearchParams({ continent: selectedContinent! })}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to {selectedContinent}
                </Button>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                {country.cities.map((city) => {
                  const cityCode = `${city.toLowerCase().replace(/\s+/g, '-')}-${country.code}`;
                  return (
                    <Link
                      key={city}
                      to={`/destinations/${cityCode}`}
                      className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 hover:shadow-md transition-all duration-300 p-3 sm:p-4"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <MapPin className="w-4 h-4 text-primary" />
                        <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                          {city}
                        </h3>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        View training programs
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        </Layout>
      );
    }
  }

  // If a continent is selected, show countries
  if (selectedContinent) {
    const continent = continentsData.find(c => c.name === selectedContinent);
    
    return (
      <Layout>
        <section className="hero-gradient py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <span className="text-6xl mb-4 block">{continent?.icon}</span>
            <h1 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Training Destinations in {selectedContinent}
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Select a country to explore training locations
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSearchParams({})}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                All Continents
              </Button>
              <h2 className="text-2xl font-bold">Countries in {selectedContinent}</h2>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {continentCountries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => setSearchParams({ continent: selectedContinent, country: country.code })}
                  className="group text-left bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 hover:shadow-md transition-all duration-300 p-3 sm:p-4"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <MapPin className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                      {country.name}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {country.cities.length} location{country.cities.length !== 1 ? 's' : ''}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {country.cities.slice(0, 3).join(", ")}{country.cities.length > 3 ? "..." : ""}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  // Default: Show continents
  return (
    <Layout>
      <section className="hero-gradient py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <Globe className="w-12 h-12 text-primary-foreground mx-auto mb-4" />
          <h1 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Training Destinations
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Explore our global training locations. Select a continent to begin.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Globe className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Select a Continent</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {continentsData.map((continent) => (
              <button
                key={continent.name}
                onClick={() => setSearchParams({ continent: continent.name })}
                className="group text-left bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-[16/10] relative overflow-hidden">
                  <img
                    src={continent.image}
                    alt={continent.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-4xl">{continent.icon}</div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-xl group-hover:text-primary transition-colors">
                    {continent.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {continent.countries.length} countr{continent.countries.length !== 1 ? 'ies' : 'y'} • {continent.countries.reduce((acc, c) => acc + c.cities.length, 0)} locations
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Destinations;
