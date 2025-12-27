
import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle2, XCircle, Clock, Eye, Database, Users, BookOpen, Newspaper, Calendar, Mail, GraduationCap, Library } from "lucide-react";
import { useLocation } from "wouter";
import type { ApplicationSubmission, ContactSubmission, Department, Faculty, News, Event } from "@shared/schema";

export default function AdminPage() {
  const [, setLocation] = useLocation();
  const [applications, setApplications] = useState<ApplicationSubmission[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedApp, setSelectedApp] = useState<ApplicationSubmission | null>(null);
  const [selectedContact, setSelectedContact] = useState<ContactSubmission | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setIsLoading(true);
    try {
      const [appsRes, contactsRes, deptsRes, facultyRes, newsRes, eventsRes] = await Promise.all([
        fetch('/api/applications'),
        fetch('/api/contact'),
        fetch('/api/departments'),
        fetch('/api/faculty'),
        fetch('/api/news'),
        fetch('/api/events'),
      ]);

      // Check if all responses are ok
      if (!appsRes.ok || !contactsRes.ok || !deptsRes.ok || !facultyRes.ok || !newsRes.ok || !eventsRes.ok) {
        throw new Error('Failed to fetch some data');
      }

      const [appsData, contactsData, deptsData, facultyData, newsData, eventsData] = await Promise.all([
        appsRes.json(),
        contactsRes.json(),
        deptsRes.json(),
        facultyRes.json(),
        newsRes.json(),
        eventsRes.json(),
      ]);

      setApplications(Array.isArray(appsData) ? appsData : []);
      setContacts(Array.isArray(contactsData) ? contactsData : []);
      setDepartments(Array.isArray(deptsData) ? deptsData : []);
      setFaculty(Array.isArray(facultyData) ? facultyData : []);
      setNews(Array.isArray(newsData) ? newsData : []);
      setEvents(Array.isArray(eventsData) ? eventsData : []);
    } catch (error) {
      console.error('Failed to fetch data:', error);
      // Set empty arrays on error to prevent undefined issues
      setApplications([]);
      setContacts([]);
      setDepartments([]);
      setFaculty([]);
      setNews([]);
      setEvents([]);
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const response = await fetch(`/api/applications/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to update status');
      }

      // Refresh data and close modal
      await fetchAllData();
      setSelectedApp(null);
    } catch (error: any) {
      console.error('Failed to update status:', error);
      alert(`Error: ${error.message || 'Failed to update application status'}`);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-500"><CheckCircle2 className="h-3 w-3 mr-1" /> Approved</Badge>;
      case "rejected":
        return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" /> Rejected</Badge>;
      default:
        return <Badge variant="secondary"><Clock className="h-3 w-3 mr-1" /> Pending</Badge>;
    }
  };

  const filterByStatus = (status: string) => {
    return applications.filter(app => app.status === status);
  };

  const ApplicationsTable = ({ apps }: { apps: ApplicationSubmission[] }) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Program</TableHead>
          <TableHead>Applied On</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {apps.length === 0 ? (
          <TableRow>
            <TableCell colSpan={6} className="text-center text-muted-foreground">
              No applications found
            </TableCell>
          </TableRow>
        ) : (
          apps.map((app) => (
            <TableRow key={app.id}>
              <TableCell className="font-medium">
                {app.firstName} {app.lastName}
              </TableCell>
              <TableCell>{app.email}</TableCell>
              <TableCell>
                <div className="text-sm">
                  <div className="font-medium">{app.programName}</div>
                  <div className="text-muted-foreground capitalize">{app.programType}</div>
                </div>
              </TableCell>
              <TableCell>{new Date(app.createdAt).toLocaleDateString()}</TableCell>
              <TableCell>{getStatusBadge(app.status)}</TableCell>
              <TableCell>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setSelectedApp(app)}
                >
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      <main className="flex-1">
        <section className="border-b bg-muted/30 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="mb-4 text-4xl font-bold md:text-5xl">
                Admin Dashboard
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Manage student applications and admissions
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Content Management Systems */}
            <div className="grid gap-6 md:grid-cols-2 mb-8">
              {/* Library Management */}
              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-500 rounded-xl">
                      <Library className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1">Library Management</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Manage books, transactions, users, and digital resources
                      </p>
                      <Button 
                        onClick={() => setLocation('/admin/library')}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        <Library className="h-4 w-4 mr-2" />
                        Open Library Admin
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* News Management */}
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-green-500 rounded-xl">
                      <Newspaper className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1">News Management</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Create, edit, publish, and schedule news articles
                      </p>
                      <Button 
                        onClick={() => setLocation('/admin/news')}
                        className="w-full bg-green-600 hover:bg-green-700"
                      >
                        <Newspaper className="h-4 w-4 mr-2" />
                        Manage News
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Events Management */}
              <Card className="bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-purple-500 rounded-xl">
                      <Calendar className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1">Events Management</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Manage events, RSVPs, and attendee tracking
                      </p>
                      <Button 
                        onClick={() => setLocation('/admin/events')}
                        className="w-full bg-purple-600 hover:bg-purple-700"
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Manage Events
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Management Profiles */}
              <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-orange-500 rounded-xl">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1">Leadership Profiles</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Manage leadership team profiles and display order
                      </p>
                      <Button 
                        onClick={() => setLocation('/admin/management')}
                        className="w-full bg-orange-600 hover:bg-orange-700"
                      >
                        <Users className="h-4 w-4 mr-2" />
                        Manage Profiles
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Applications</CardTitle>
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{applications.length}</div>
                  <p className="text-xs text-muted-foreground">
                    {filterByStatus("pending").length} pending
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Contact Messages</CardTitle>
                  <Mail className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{contacts.length}</div>
                  <p className="text-xs text-muted-foreground">Total inquiries</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Departments</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{departments.length}</div>
                  <p className="text-xs text-muted-foreground">Active departments</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Faculty Members</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{faculty.length}</div>
                  <p className="text-xs text-muted-foreground">Total faculty</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Database Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="applications">
                  <TabsList className="grid w-full grid-cols-6">
                    <TabsTrigger value="applications">Applications</TabsTrigger>
                    <TabsTrigger value="contacts">Contacts</TabsTrigger>
                    <TabsTrigger value="departments">Departments</TabsTrigger>
                    <TabsTrigger value="faculty">Faculty</TabsTrigger>
                    <TabsTrigger value="news">News</TabsTrigger>
                    <TabsTrigger value="events">Events</TabsTrigger>
                  </TabsList>
                  
                  {/* Applications Tab */}
                  <TabsContent value="applications" className="mt-6">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold">Student Applications</h3>
                      <p className="text-sm text-muted-foreground">Manage admission applications</p>
                    </div>
                    <Tabs defaultValue="all">
                      <TabsList>
                        <TabsTrigger value="all">All ({applications.length})</TabsTrigger>
                        <TabsTrigger value="pending">Pending ({filterByStatus("pending").length})</TabsTrigger>
                        <TabsTrigger value="approved">Approved ({filterByStatus("approved").length})</TabsTrigger>
                        <TabsTrigger value="rejected">Rejected ({filterByStatus("rejected").length})</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="all" className="mt-6">
                        <ApplicationsTable apps={applications} />
                      </TabsContent>
                      
                      <TabsContent value="pending" className="mt-6">
                        <ApplicationsTable apps={filterByStatus("pending")} />
                      </TabsContent>
                      
                      <TabsContent value="approved" className="mt-6">
                        <ApplicationsTable apps={filterByStatus("approved")} />
                      </TabsContent>
                      
                      <TabsContent value="rejected" className="mt-6">
                        <ApplicationsTable apps={filterByStatus("rejected")} />
                      </TabsContent>
                    </Tabs>
                  </TabsContent>

                  {/* Contacts Tab */}
                  <TabsContent value="contacts" className="mt-6">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold">Contact Submissions</h3>
                      <p className="text-sm text-muted-foreground">View all contact form submissions</p>
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Subject</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {contacts.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={6} className="text-center text-muted-foreground">
                              No contact submissions found
                            </TableCell>
                          </TableRow>
                        ) : (
                          contacts.map((contact) => (
                            <TableRow key={contact.id}>
                              <TableCell className="font-medium">{contact.name}</TableCell>
                              <TableCell>{contact.email}</TableCell>
                              <TableCell>{contact.phone}</TableCell>
                              <TableCell>{contact.subject}</TableCell>
                              <TableCell>{new Date(contact.createdAt).toLocaleDateString()}</TableCell>
                              <TableCell>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setSelectedContact(contact)}
                                >
                                  <Eye className="h-4 w-4 mr-1" />
                                  View
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TabsContent>

                  {/* Departments Tab */}
                  <TabsContent value="departments" className="mt-6">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold">Departments</h3>
                      <p className="text-sm text-muted-foreground">All university departments</p>
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Courses</TableHead>
                          <TableHead>Icon</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {departments.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center text-muted-foreground">
                              No departments found
                            </TableCell>
                          </TableRow>
                        ) : (
                          departments.map((dept) => (
                            <TableRow key={dept.id}>
                              <TableCell className="font-medium">{dept.name}</TableCell>
                              <TableCell className="max-w-md truncate">{dept.description}</TableCell>
                              <TableCell>{dept.coursesCount}</TableCell>
                              <TableCell>{dept.icon}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TabsContent>

                  {/* Faculty Tab */}
                  <TabsContent value="faculty" className="mt-6">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold">Faculty Members</h3>
                      <p className="text-sm text-muted-foreground">All teaching staff</p>
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Designation</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Qualification</TableHead>
                          <TableHead>Email</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {faculty.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground">
                              No faculty members found
                            </TableCell>
                          </TableRow>
                        ) : (
                          faculty.map((member) => (
                            <TableRow key={member.id}>
                              <TableCell className="font-medium">{member.name}</TableCell>
                              <TableCell>{member.designation}</TableCell>
                              <TableCell>{member.department}</TableCell>
                              <TableCell>{member.qualification}</TableCell>
                              <TableCell>{member.email}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TabsContent>

                  {/* News Tab */}
                  <TabsContent value="news" className="mt-6">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold">News Articles</h3>
                      <p className="text-sm text-muted-foreground">All published news</p>
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Excerpt</TableHead>
                          <TableHead>Published</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {news.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center text-muted-foreground">
                              No news articles found
                            </TableCell>
                          </TableRow>
                        ) : (
                          news.map((item) => (
                            <TableRow key={item.id}>
                              <TableCell className="font-medium">{item.title}</TableCell>
                              <TableCell>
                                <Badge variant="secondary">{item.category}</Badge>
                              </TableCell>
                              <TableCell className="max-w-md truncate">{item.excerpt}</TableCell>
                              <TableCell>{new Date(item.publishedAt).toLocaleDateString()}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TabsContent>

                  {/* Events Tab */}
                  <TabsContent value="events" className="mt-6">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold">Events</h3>
                      <p className="text-sm text-muted-foreground">All university events</p>
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Time</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Category</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {events.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground">
                              No events found
                            </TableCell>
                          </TableRow>
                        ) : (
                          events.map((event) => (
                            <TableRow key={event.id}>
                              <TableCell className="font-medium">{event.title}</TableCell>
                              <TableCell>{event.date}</TableCell>
                              <TableCell>{event.time}</TableCell>
                              <TableCell>{event.location}</TableCell>
                              <TableCell>
                                <Badge variant="secondary">{event.category}</Badge>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Application Details Dialog */}
      <Dialog open={!!selectedApp} onOpenChange={() => setSelectedApp(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Application Details</DialogTitle>
            <DialogDescription>
              Review and manage this application
            </DialogDescription>
          </DialogHeader>
          
          {selectedApp && (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Personal Information</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="text-muted-foreground">Name:</div>
                  <div>{selectedApp.firstName} {selectedApp.lastName}</div>
                  <div className="text-muted-foreground">Email:</div>
                  <div>{selectedApp.email}</div>
                  <div className="text-muted-foreground">Phone:</div>
                  <div>{selectedApp.phone}</div>
                  <div className="text-muted-foreground">Date of Birth:</div>
                  <div>{selectedApp.dateOfBirth}</div>
                  <div className="text-muted-foreground">Gender:</div>
                  <div className="capitalize">{selectedApp.gender}</div>
                  <div className="text-muted-foreground">Nationality:</div>
                  <div>{selectedApp.nationality}</div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Program Selection</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="text-muted-foreground">Program Type:</div>
                  <div className="capitalize">{selectedApp.programType}</div>
                  <div className="text-muted-foreground">Program:</div>
                  <div>{selectedApp.programName}</div>
                  <div className="text-muted-foreground">Start Term:</div>
                  <div>{selectedApp.startTerm}</div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Educational Background</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="text-muted-foreground">High School:</div>
                  <div>{selectedApp.highSchool}</div>
                  <div className="text-muted-foreground">Graduation Year:</div>
                  <div>{selectedApp.graduationYear}</div>
                  <div className="text-muted-foreground">GPA:</div>
                  <div>{selectedApp.gpa}</div>
                </div>
                {selectedApp.hasUndergrad === "yes" && (
                  <div className="mt-2 grid grid-cols-2 gap-2 text-sm border-l-2 pl-4">
                    <div className="text-muted-foreground">Institution:</div>
                    <div>{selectedApp.undergradInstitution}</div>
                    <div className="text-muted-foreground">Degree:</div>
                    <div>{selectedApp.undergradDegree}</div>
                    <div className="text-muted-foreground">GPA:</div>
                    <div>{selectedApp.undergradGPA}</div>
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-semibold mb-2">Statement of Purpose</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {selectedApp.statementOfPurpose}
                </p>
              </div>

              {selectedApp.achievements && (
                <div>
                  <h3 className="font-semibold mb-2">Achievements</h3>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {selectedApp.achievements}
                  </p>
                </div>
              )}

              <div className="flex gap-4 pt-4 border-t">
                <Button
                  onClick={() => updateStatus(selectedApp.id, "approved")}
                  className="bg-green-600 hover:bg-green-700"
                  disabled={selectedApp.status === "approved"}
                >
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Approve
                </Button>
                <Button
                  onClick={() => updateStatus(selectedApp.id, "rejected")}
                  variant="destructive"
                  disabled={selectedApp.status === "rejected"}
                >
                  <XCircle className="mr-2 h-4 w-4" />
                  Reject
                </Button>
                <Button
                  onClick={() => updateStatus(selectedApp.id, "pending")}
                  variant="outline"
                  disabled={selectedApp.status === "pending"}
                >
                  <Clock className="mr-2 h-4 w-4" />
                  Mark as Pending
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Contact Details Dialog */}
      <Dialog open={!!selectedContact} onOpenChange={() => setSelectedContact(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Contact Submission Details</DialogTitle>
            <DialogDescription>
              View contact form submission
            </DialogDescription>
          </DialogHeader>
          
          {selectedContact && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground">Name</h3>
                  <p className="text-sm">{selectedContact.name}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground">Email</h3>
                  <p className="text-sm">{selectedContact.email}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground">Phone</h3>
                  <p className="text-sm">{selectedContact.phone}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground">Date</h3>
                  <p className="text-sm">{new Date(selectedContact.createdAt).toLocaleString()}</p>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-2">Subject</h3>
                <p className="text-sm">{selectedContact.subject}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-2">Message</h3>
                <p className="text-sm whitespace-pre-wrap bg-muted p-4 rounded-md">
                  {selectedContact.message}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
