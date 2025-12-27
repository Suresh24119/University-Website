import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, Twitter, Facebook, Globe } from "lucide-react";

interface ManagementProfile {
  _id: string;
  full_name: string;
  title?: string;
  department?: string;
  bio?: string;
  email?: string;
  phone?: string;
  profile_image_url?: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    website?: string;
  };
}

export default function LeadershipPage() {
  const [profiles, setProfiles] = useState<ManagementProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);
  const [departments, setDepartments] = useState<string[]>([]);

  useEffect(() => {
    fetchProfiles();
    fetchDepartments();
  }, [selectedDepartment]);

  const fetchProfiles = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedDepartment) params.append("department", selectedDepartment);

      const response = await fetch(`/api/management?${params}`);
      if (!response.ok) throw new Error("Failed to fetch profiles");

      const data = await response.json();
      setProfiles(data);
    } catch (error) {
      console.error("Failed to load profiles:", error);
      setProfiles([]);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await fetch("/api/management/meta/departments");
      if (!response.ok) return;

      const data = await response.json();
      setDepartments(data);
    } catch (error) {
      console.error("Failed to load departments:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Navigation />

      <main className="flex-1 container mx-auto px-4 py-8 mt-20">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Leadership Team
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Meet the dedicated leaders driving excellence at our university
          </p>
        </div>

        {/* Department Filter */}
        {departments.length > 0 && (
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            <Button
              variant={selectedDepartment === null ? "default" : "outline"}
              onClick={() => setSelectedDepartment(null)}
            >
              All Departments
            </Button>
            {departments.map((dept) => (
              <Button
                key={dept}
                variant={selectedDepartment === dept ? "default" : "outline"}
                onClick={() => setSelectedDepartment(dept)}
              >
                {dept}
              </Button>
            ))}
          </div>
        )}

        {/* Profiles Grid */}
        {isLoading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-slate-600">Loading profiles...</p>
          </div>
        ) : profiles.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-slate-600">No profiles found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {profiles.map((profile) => (
              <Card
                key={profile._id}
                className="overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-32"></div>
                <CardContent className="p-6 -mt-16">
                  {/* Profile Image */}
                  <div className="mb-4">
                    {profile.profile_image_url ? (
                      <img
                        src={profile.profile_image_url}
                        alt={profile.full_name}
                        className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg mx-auto"
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full bg-slate-200 border-4 border-white shadow-lg mx-auto flex items-center justify-center">
                        <span className="text-4xl font-bold text-slate-600">
                          {profile.full_name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Name & Title */}
                  <div className="text-center mb-4">
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">
                      {profile.full_name}
                    </h3>
                    {profile.title && (
                      <p className="text-blue-600 font-semibold mb-1">
                        {profile.title}
                      </p>
                    )}
                    {profile.department && (
                      <p className="text-slate-600 text-sm">
                        {profile.department}
                      </p>
                    )}
                  </div>

                  {/* Bio */}
                  {profile.bio && (
                    <p className="text-slate-600 text-sm mb-4 line-clamp-4">
                      {profile.bio}
                    </p>
                  )}

                  {/* Contact Info */}
                  <div className="space-y-2 mb-4">
                    {profile.email && (
                      <a
                        href={`mailto:${profile.email}`}
                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                        {profile.email}
                      </a>
                    )}
                    {profile.phone && (
                      <a
                        href={`tel:${profile.phone}`}
                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors"
                      >
                        <Phone className="h-4 w-4" />
                        {profile.phone}
                      </a>
                    )}
                  </div>

                  {/* Social Links */}
                  {profile.social && (
                    <div className="flex justify-center gap-3 pt-4 border-t">
                      {profile.social.linkedin && (
                        <a
                          href={profile.social.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-600 hover:text-blue-600 transition-colors"
                        >
                          <Linkedin className="h-5 w-5" />
                        </a>
                      )}
                      {profile.social.twitter && (
                        <a
                          href={profile.social.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-600 hover:text-blue-600 transition-colors"
                        >
                          <Twitter className="h-5 w-5" />
                        </a>
                      )}
                      {profile.social.facebook && (
                        <a
                          href={profile.social.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-600 hover:text-blue-600 transition-colors"
                        >
                          <Facebook className="h-5 w-5" />
                        </a>
                      )}
                      {profile.social.website && (
                        <a
                          href={profile.social.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-600 hover:text-blue-600 transition-colors"
                        >
                          <Globe className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
