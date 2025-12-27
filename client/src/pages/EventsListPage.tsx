import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Search,
  Calendar,
  MapPin,
  Users,
  Clock,
  Globe,
  CheckCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Event {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  location?: string;
  is_online: boolean;
  start_time: string;
  end_time?: string;
  capacity?: number;
  rsvp_enabled: boolean;
  rsvpCount?: number;
  spotsLeft?: number | null;
  isFull?: boolean;
}

export default function EventsListPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showUpcoming, setShowUpcoming] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isRsvpDialogOpen, setIsRsvpDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [rsvpEmail, setRsvpEmail] = useState("");

  useEffect(() => {
    fetchEvents();
  }, [currentPage, searchTerm, showUpcoming]);

  const fetchEvents = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        pageSize: "9",
      });
      
      if (searchTerm) params.append("search", searchTerm);
      if (showUpcoming) params.append("upcoming", "true");
      else params.append("past", "true");

      const response = await fetch(`/api/events?${params}`);
      if (!response.ok) throw new Error("Failed to fetch events");

      const data = await response.json();
      setEvents(data.items || []);
      setTotalPages(data.pagination?.totalPages || 1);
    } catch (error) {
      console.error("Failed to load events:", error);
      setEvents([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRsvp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    try {
      const token = localStorage.getItem("token");
      const payload = token ? {} : { external_email: rsvpEmail };

      const response = await fetch(`/api/events/${selectedEvent._id}/rsvp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to RSVP");
      }

      toast({
        title: "Success!",
        description: "You've successfully registered for this event",
      });

      setIsRsvpDialogOpen(false);
      setRsvpEmail("");
      fetchEvents();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const openRsvpDialog = (event: Event) => {
    setSelectedEvent(event);
    setIsRsvpDialogOpen(true);
  };

  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Navigation />

      <main className="flex-1 container mx-auto px-4 py-8 mt-20">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Campus Events
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover and register for upcoming events at Excellence University
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>
          </div>

          <div className="flex justify-center gap-2">
            <Button
              variant={showUpcoming ? "default" : "outline"}
              onClick={() => {
                setShowUpcoming(true);
                setCurrentPage(1);
              }}
            >
              Upcoming Events
            </Button>
            <Button
              variant={!showUpcoming ? "default" : "outline"}
              onClick={() => {
                setShowUpcoming(false);
                setCurrentPage(1);
              }}
            >
              Past Events
            </Button>
          </div>
        </div>

        {/* Events Grid */}
        {isLoading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-slate-600">Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="h-16 w-16 text-slate-400 mx-auto mb-4" />
            <p className="text-xl text-slate-600">
              {showUpcoming ? "No upcoming events" : "No past events"}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {events.map((event) => (
                <Card
                  key={event._id}
                  className="overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                    <div className="flex items-center gap-2 text-sm mb-2">
                      <Calendar className="h-4 w-4" />
                      {new Date(event.start_time).toLocaleDateString("en-US", {
                        weekday: "short",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    <h3 className="text-xl font-bold">{event.title}</h3>
                  </CardHeader>
                  <CardContent className="p-6">
                    {event.description && (
                      <p className="text-slate-600 mb-4 line-clamp-3">
                        {event.description}
                      </p>
                    )}

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Clock className="h-4 w-4" />
                        {new Date(event.start_time).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                        {event.end_time &&
                          ` - ${new Date(event.end_time).toLocaleTimeString("en-US", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}`}
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        {event.is_online ? (
                          <>
                            <Globe className="h-4 w-4" />
                            Online Event
                          </>
                        ) : (
                          <>
                            <MapPin className="h-4 w-4" />
                            {event.location || "TBA"}
                          </>
                        )}
                      </div>

                      {event.capacity && (
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Users className="h-4 w-4" />
                          {event.rsvpCount || 0} / {event.capacity} registered
                        </div>
                      )}
                    </div>

                    {event.rsvp_enabled && showUpcoming && (
                      <>
                        {event.isFull ? (
                          <Badge variant="destructive" className="w-full justify-center py-2">
                            Event Full
                          </Badge>
                        ) : (
                          <Button
                            className="w-full"
                            onClick={() => openRsvpDialog(event)}
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Register Now
                          </Button>
                        )}
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4">
                <Button
                  variant="outline"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  Previous
                </Button>
                <span className="text-slate-600">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </main>

      {/* RSVP Dialog */}
      <Dialog open={isRsvpDialogOpen} onOpenChange={setIsRsvpDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Register for Event</DialogTitle>
            <DialogDescription>
              {selectedEvent?.title}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleRsvp}>
            {!isLoggedIn && (
              <div className="space-y-2 mb-4">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={rsvpEmail}
                  onChange={(e) => setRsvpEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  required
                />
                <p className="text-sm text-slate-500">
                  We'll send confirmation to this email
                </p>
              </div>
            )}
            {isLoggedIn && (
              <p className="text-sm text-slate-600 mb-4">
                You'll be registered with your account email
              </p>
            )}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsRsvpDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Confirm Registration</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
