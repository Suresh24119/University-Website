import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Library,
  BookOpen,
  Users,
  ArrowLeftRight,
  Database,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Settings,
  BarChart3,
  Edit,
  Trash2,
  FileText,
  Image,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import FileUploader from "@/components/FileUploader";

export default function LibraryAdminPage() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState("dashboard");
  const [isLoading, setIsLoading] = useState(false);
  const [isBookDialogOpen, setIsBookDialogOpen] = useState(false);
  const [isTransactionDialogOpen, setIsTransactionDialogOpen] = useState(false);
  const [isDigitalResourceDialogOpen, setIsDigitalResourceDialogOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<any>(null);
  const [editingDigitalResource, setEditingDigitalResource] = useState<any>(null);
  
  // Data states
  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    borrowedBooks: 0,
    totalUsers: 0,
    activeLoans: 0,
    overdueLoans: 0,
    digitalResources: 0,
  });
  const [books, setBooks] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [digitalResources, setDigitalResources] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [resourceTypes, setResourceTypes] = useState<any[]>([]);

  // Form states
  const [bookFormData, setBookFormData] = useState({
    isbn: "",
    title: "",
    author: "",
    publisher: "",
    publishedYear: new Date().getFullYear(),
    category: "",
    subcategory: "",
    language: "English",
    pages: 1,
    edition: "",
    description: "",
    location: {
      section: "",
      shelf: "",
      position: ""
    },
    condition: "good",
    price: "",
    copies: {
      total: 1,
      available: 1
    },
    tags: "",
    attachments: {
      coverImage: "",
      pdf: "",
      additionalImages: [] as string[]
    }
  });

  const [transactionFormData, setTransactionFormData] = useState({
    bookId: "",
    userId: "",
    dueDate: ""
  });

  const [digitalResourceFormData, setDigitalResourceFormData] = useState({
    title: "",
    type: "ebook",
    category: "",
    description: "",
    url: "",
    accessType: "free",
    licenseInfo: {
      provider: "",
      expiryDate: "",
      maxUsers: "",
      currentUsers: 0
    },
    accessPermissions: ["student", "faculty", "staff"],
    featured: false,
    tags: "",
    attachments: {
      thumbnail: "",
      preview: "",
      documents: [] as string[],
      // Video-specific attachments
      videoFiles: [] as Array<{
        quality: string;
        url: string;
        fileSize: number;
        format: string;
      }>,
      subtitles: [] as Array<{
        language: string;
        url: string;
        label: string;
      }>,
      transcript: "",
      slides: ""
    },
    metadata: {
      author: "",
      publisher: "",
      publishedDate: "",
      isbn: "",
      doi: "",
      duration: "",
      fileSize: "",
      language: "English",
      // Video-specific metadata
      videoMetadata: {
        resolution: "",
        format: "",
        codec: "",
        bitrate: "",
        fps: "",
        hasSubtitles: false,
        hasTranscript: false,
        chapters: [] as Array<{
          title: string;
          startTime: number;
          endTime: number;
          description: string;
        }>
      }
    }
  });

  useEffect(() => {
    if (selectedTab === "dashboard") {
      fetchStats();
    } else if (selectedTab === "books") {
      fetchBooks();
      fetchCategories();
    } else if (selectedTab === "transactions") {
      fetchTransactions();
    } else if (selectedTab === "users") {
      fetchUsers();
    } else if (selectedTab === "digital") {
      fetchDigitalResources();
      fetchResourceTypes();
    }
  }, [selectedTab]);

  const fetchStats = async () => {
    try {
      const token = secureStorage.getToken();
      const response = await fetch("/api/admin/library/stats", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const fetchBooks = async () => {
    setIsLoading(true);
    try {
      const token = secureStorage.getToken();
      const params = new URLSearchParams({ pageSize: "50" });
      if (searchQuery) params.append("search", searchQuery);
      
      const response = await fetch(`/api/admin/library/books?${params}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setBooks(data.books || []);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load books",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTransactions = async () => {
    setIsLoading(true);
    try {
      const token = secureStorage.getToken();
      const response = await fetch("/api/admin/library/transactions?pageSize=50", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setTransactions(data.transactions || []);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load transactions",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const token = secureStorage.getToken();
      const response = await fetch("/api/admin/library/users?pageSize=50", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || []);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load users",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const token = secureStorage.getToken();
      const response = await fetch("/api/admin/library/categories", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  const fetchDigitalResources = async () => {
    setIsLoading(true);
    try {
      const token = secureStorage.getToken();
      const params = new URLSearchParams({ pageSize: "50" });
      if (searchQuery) params.append("search", searchQuery);
      
      const response = await fetch(`/api/admin/library/digital-resources?${params}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setDigitalResources(data.resources || []);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load digital resources",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchResourceTypes = async () => {
    try {
      const token = secureStorage.getToken();
      const response = await fetch("/api/admin/library/digital-resources-types", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setResourceTypes(data);
      }
    } catch (error) {
      console.error("Failed to fetch resource types:", error);
    }
  };

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = secureStorage.getToken();
      const payload = {
        ...bookFormData,
        publishedYear: parseInt(bookFormData.publishedYear.toString()),
        pages: parseInt(bookFormData.pages.toString()),
        price: bookFormData.price ? parseFloat(bookFormData.price) : undefined,
        copies: {
          total: parseInt(bookFormData.copies.total.toString()),
          available: parseInt(bookFormData.copies.available.toString())
        },
        tags: bookFormData.tags.split(",").map(t => t.trim()).filter(Boolean),
        attachments: {
          coverImage: bookFormData.attachments.coverImage || undefined,
          pdf: bookFormData.attachments.pdf || undefined,
          additionalImages: bookFormData.attachments.additionalImages.length > 0 
            ? bookFormData.attachments.additionalImages 
            : undefined
        }
      };

      const url = editingBook 
        ? `/api/admin/library/books/${editingBook._id}`
        : "/api/admin/library/books";
      const method = editingBook ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to save book");
      }

      toast({
        title: "Success",
        description: `Book ${editingBook ? "updated" : "created"} successfully`,
      });

      setIsBookDialogOpen(false);
      resetBookForm();
      fetchBooks();
      if (selectedTab === "dashboard") fetchStats();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleTransactionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = secureStorage.getToken();
      const response = await fetch("/api/admin/library/transactions/borrow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(transactionFormData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to issue book");
      }

      toast({
        title: "Success",
        description: "Book issued successfully",
      });

      setIsTransactionDialogOpen(false);
      resetTransactionForm();
      fetchTransactions();
      if (selectedTab === "dashboard") fetchStats();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleDigitalResourceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = secureStorage.getToken();
      const payload = {
        ...digitalResourceFormData,
        licenseInfo: digitalResourceFormData.accessType !== 'free' ? {
          provider: digitalResourceFormData.licenseInfo.provider,
          expiryDate: digitalResourceFormData.licenseInfo.expiryDate || undefined,
          maxUsers: digitalResourceFormData.licenseInfo.maxUsers ? parseInt(digitalResourceFormData.licenseInfo.maxUsers) : undefined,
          currentUsers: digitalResourceFormData.licenseInfo.currentUsers
        } : undefined,
        tags: digitalResourceFormData.tags.split(",").map(t => t.trim()).filter(Boolean),
        attachments: {
          thumbnail: digitalResourceFormData.attachments.thumbnail || undefined,
          preview: digitalResourceFormData.attachments.preview || undefined,
          documents: digitalResourceFormData.attachments.documents.length > 0 
            ? digitalResourceFormData.attachments.documents 
            : undefined,
          videoFiles: digitalResourceFormData.attachments.videoFiles.length > 0
            ? digitalResourceFormData.attachments.videoFiles
            : undefined,
          subtitles: digitalResourceFormData.attachments.subtitles.length > 0
            ? digitalResourceFormData.attachments.subtitles
            : undefined,
          transcript: digitalResourceFormData.attachments.transcript || undefined,
          slides: digitalResourceFormData.attachments.slides || undefined
        },
        metadata: {
          author: digitalResourceFormData.metadata.author || undefined,
          publisher: digitalResourceFormData.metadata.publisher || undefined,
          publishedDate: digitalResourceFormData.metadata.publishedDate || undefined,
          isbn: digitalResourceFormData.metadata.isbn || undefined,
          doi: digitalResourceFormData.metadata.doi || undefined,
          duration: digitalResourceFormData.metadata.duration ? parseInt(digitalResourceFormData.metadata.duration) : undefined,
          fileSize: digitalResourceFormData.metadata.fileSize ? parseInt(digitalResourceFormData.metadata.fileSize) : undefined,
          language: digitalResourceFormData.metadata.language,
          videoMetadata: digitalResourceFormData.type === 'video' ? {
            resolution: digitalResourceFormData.metadata.videoMetadata.resolution || undefined,
            format: digitalResourceFormData.metadata.videoMetadata.format || undefined,
            codec: digitalResourceFormData.metadata.videoMetadata.codec || undefined,
            bitrate: digitalResourceFormData.metadata.videoMetadata.bitrate ? parseInt(digitalResourceFormData.metadata.videoMetadata.bitrate) : undefined,
            fps: digitalResourceFormData.metadata.videoMetadata.fps ? parseInt(digitalResourceFormData.metadata.videoMetadata.fps) : undefined,
            hasSubtitles: digitalResourceFormData.metadata.videoMetadata.hasSubtitles,
            hasTranscript: digitalResourceFormData.metadata.videoMetadata.hasTranscript,
            chapters: digitalResourceFormData.metadata.videoMetadata.chapters.length > 0
              ? digitalResourceFormData.metadata.videoMetadata.chapters
              : undefined
          } : undefined
        }
      };

      const url = editingDigitalResource 
        ? `/api/admin/library/digital-resources/${editingDigitalResource._id}`
        : "/api/admin/library/digital-resources";
      const method = editingDigitalResource ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to save digital resource");
      }

      toast({
        title: "Success",
        description: `Digital resource ${editingDigitalResource ? "updated" : "created"} successfully`,
      });

      setIsDigitalResourceDialogOpen(false);
      resetDigitalResourceForm();
      fetchDigitalResources();
      if (selectedTab === "dashboard") fetchStats();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleDeleteBook = async (bookId: string) => {
    if (!confirm("Are you sure you want to delete this book?")) return;

    try {
      const token = secureStorage.getToken();
      const response = await fetch(`/api/admin/library/books/${bookId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to delete book");
      }

      toast({
        title: "Success",
        description: "Book deleted successfully",
      });

      fetchBooks();
      if (selectedTab === "dashboard") fetchStats();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const openEditBookDialog = (book: any) => {
    setEditingBook(book);
    setBookFormData({
      isbn: book.isbn,
      title: book.title,
      author: book.author,
      publisher: book.publisher,
      publishedYear: book.publishedYear,
      category: book.category,
      subcategory: book.subcategory || "",
      language: book.language,
      pages: book.pages,
      edition: book.edition || "",
      description: book.description || "",
      location: book.location,
      condition: book.condition,
      price: book.price?.toString() || "",
      copies: book.copies,
      tags: book.tags.join(", "),
      attachments: {
        coverImage: book.attachments?.coverImage || "",
        pdf: book.attachments?.pdf || "",
        additionalImages: book.attachments?.additionalImages || []
      }
    });
    setIsBookDialogOpen(true);
  };

  const resetBookForm = () => {
    setEditingBook(null);
    setBookFormData({
      isbn: "",
      title: "",
      author: "",
      publisher: "",
      publishedYear: new Date().getFullYear(),
      category: "",
      subcategory: "",
      language: "English",
      pages: 1,
      edition: "",
      description: "",
      location: {
        section: "",
        shelf: "",
        position: ""
      },
      condition: "good",
      price: "",
      copies: {
        total: 1,
        available: 1
      },
      tags: "",
      attachments: {
        coverImage: "",
        pdf: "",
        additionalImages: []
      }
    });
  };

  const resetTransactionForm = () => {
    setTransactionFormData({
      bookId: "",
      userId: "",
      dueDate: ""
    });
  };

  const handleDeleteDigitalResource = async (resourceId: string) => {
    if (!confirm("Are you sure you want to delete this digital resource?")) return;

    try {
      const token = secureStorage.getToken();
      const response = await fetch(`/api/admin/library/digital-resources/${resourceId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to delete digital resource");
      }

      toast({
        title: "Success",
        description: "Digital resource deleted successfully",
      });

      fetchDigitalResources();
      if (selectedTab === "dashboard") fetchStats();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const openEditDigitalResourceDialog = (resource: any) => {
    setEditingDigitalResource(resource);
    setDigitalResourceFormData({
      title: resource.title,
      type: resource.type,
      category: resource.category,
      description: resource.description,
      url: resource.url,
      accessType: resource.accessType,
      licenseInfo: {
        provider: resource.licenseInfo?.provider || "",
        expiryDate: resource.licenseInfo?.expiryDate ? new Date(resource.licenseInfo.expiryDate).toISOString().slice(0, 16) : "",
        maxUsers: resource.licenseInfo?.maxUsers?.toString() || "",
        currentUsers: resource.licenseInfo?.currentUsers || 0
      },
      accessPermissions: resource.accessPermissions || ["student", "faculty", "staff"],
      featured: resource.featured || false,
      tags: resource.tags?.join(", ") || "",
      attachments: {
        thumbnail: resource.attachments?.thumbnail || "",
        preview: resource.attachments?.preview || "",
        documents: resource.attachments?.documents || [],
        videoFiles: resource.attachments?.videoFiles || [],
        subtitles: resource.attachments?.subtitles || [],
        transcript: resource.attachments?.transcript || "",
        slides: resource.attachments?.slides || ""
      },
      metadata: {
        author: resource.metadata?.author || "",
        publisher: resource.metadata?.publisher || "",
        publishedDate: resource.metadata?.publishedDate ? new Date(resource.metadata.publishedDate).toISOString().slice(0, 16) : "",
        isbn: resource.metadata?.isbn || "",
        doi: resource.metadata?.doi || "",
        duration: resource.metadata?.duration?.toString() || "",
        fileSize: resource.metadata?.fileSize?.toString() || "",
        language: resource.metadata?.language || "English",
        videoMetadata: {
          resolution: resource.metadata?.videoMetadata?.resolution || "",
          format: resource.metadata?.videoMetadata?.format || "",
          codec: resource.metadata?.videoMetadata?.codec || "",
          bitrate: resource.metadata?.videoMetadata?.bitrate?.toString() || "",
          fps: resource.metadata?.videoMetadata?.fps?.toString() || "",
          hasSubtitles: resource.metadata?.videoMetadata?.hasSubtitles || false,
          hasTranscript: resource.metadata?.videoMetadata?.hasTranscript || false,
          chapters: resource.metadata?.videoMetadata?.chapters || []
        }
      }
    });
    setIsDigitalResourceDialogOpen(true);
  };

  const resetDigitalResourceForm = () => {
    setEditingDigitalResource(null);
    setDigitalResourceFormData({
      title: "",
      type: "ebook",
      category: "",
      description: "",
      url: "",
      accessType: "free",
      licenseInfo: {
        provider: "",
        expiryDate: "",
        maxUsers: "",
        currentUsers: 0
      },
      accessPermissions: ["student", "faculty", "staff"],
      featured: false,
      tags: "",
      attachments: {
        thumbnail: "",
        preview: "",
        documents: [],
        videoFiles: [],
        subtitles: [],
        transcript: "",
        slides: ""
      },
      metadata: {
        author: "",
        publisher: "",
        publishedDate: "",
        isbn: "",
        doi: "",
        duration: "",
        fileSize: "",
        language: "English",
        videoMetadata: {
          resolution: "",
          format: "",
          codec: "",
          bitrate: "",
          fps: "",
          hasSubtitles: false,
          hasTranscript: false,
          chapters: []
        }
      }
    });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Header */}
        <section className="border-b bg-gradient-to-r from-primary/10 via-primary/5 to-background py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Library className="h-10 w-10 text-primary" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold">Library Management</h1>
                  <p className="text-muted-foreground mt-1">
                    Comprehensive library administration system
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline">
                  <Upload className="h-4 w-4 mr-2" />
                  Import
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Tabs value={selectedTab} onValueChange={setSelectedTab}>
              <TabsList className="grid w-full grid-cols-6 mb-8">
                <TabsTrigger value="dashboard">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Dashboard
                </TabsTrigger>
                <TabsTrigger value="books">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Books
                </TabsTrigger>
                <TabsTrigger value="transactions">
                  <ArrowLeftRight className="h-4 w-4 mr-2" />
                  Transactions
                </TabsTrigger>
                <TabsTrigger value="users">
                  <Users className="h-4 w-4 mr-2" />
                  Users
                </TabsTrigger>
                <TabsTrigger value="digital">
                  <Database className="h-4 w-4 mr-2" />
                  Digital
                </TabsTrigger>
                <TabsTrigger value="settings">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </TabsTrigger>
              </TabsList>

              {/* Dashboard Tab */}
              <TabsContent value="dashboard" className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Books</CardTitle>
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.totalBooks}</div>
                      <p className="text-xs text-muted-foreground">
                        {stats.availableBooks} available
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Active Loans</CardTitle>
                      <ArrowLeftRight className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.activeLoans}</div>
                      <p className="text-xs text-muted-foreground">
                        {stats.overdueLoans} overdue
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Library Users</CardTitle>
                      <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.totalUsers}</div>
                      <p className="text-xs text-muted-foreground">Registered members</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Digital Resources</CardTitle>
                      <Database className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.digitalResources}</div>
                      <p className="text-xs text-muted-foreground">E-books & journals</p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Recent transactions and activities will appear here
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Books Tab */}
              <TabsContent value="books" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Book Catalog</CardTitle>
                      <Button onClick={() => {
                        resetBookForm();
                        setIsBookDialogOpen(true);
                      }}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Book
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-4 mb-4">
                      <div className="flex-1">
                        <div className="relative">
                          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Search books by title, author, ISBN..."
                            className="pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && fetchBooks()}
                          />
                        </div>
                      </div>
                      <Button variant="outline" onClick={fetchBooks}>
                        <Filter className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                    </div>

                    {isLoading ? (
                      <div className="text-center py-8">Loading books...</div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>ISBN</TableHead>
                            <TableHead>Title</TableHead>
                            <TableHead>Author</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Copies</TableHead>
                            <TableHead>Attachments</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {books.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={8} className="text-center text-muted-foreground">
                                No books found. Add your first book to get started.
                              </TableCell>
                            </TableRow>
                          ) : (
                            books.map((book) => (
                              <TableRow key={book._id}>
                                <TableCell className="font-mono text-sm">{book.isbn}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    {book.attachments?.coverImage && (
                                      <img 
                                        src={book.attachments.coverImage} 
                                        alt="Cover" 
                                        className="w-8 h-10 object-cover rounded"
                                      />
                                    )}
                                    <span className="font-medium">{book.title}</span>
                                  </div>
                                </TableCell>
                                <TableCell>{book.author}</TableCell>
                                <TableCell>
                                  <Badge variant="outline">{book.category}</Badge>
                                </TableCell>
                                <TableCell>
                                  {book.copies.available}/{book.copies.total}
                                </TableCell>
                                <TableCell>
                                  <div className="flex gap-1">
                                    {book.attachments?.coverImage && (
                                      <Badge variant="secondary" className="text-xs">
                                        <Image className="h-3 w-3 mr-1" />
                                        Cover
                                      </Badge>
                                    )}
                                    {book.attachments?.pdf && (
                                      <Badge variant="secondary" className="text-xs">
                                        <FileText className="h-3 w-3 mr-1" />
                                        PDF
                                      </Badge>
                                    )}
                                    {book.attachments?.additionalImages?.length > 0 && (
                                      <Badge variant="secondary" className="text-xs">
                                        <Image className="h-3 w-3 mr-1" />
                                        +{book.attachments.additionalImages.length}
                                      </Badge>
                                    )}
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <Badge variant={book.status === 'available' ? 'default' : 'secondary'}>
                                    {book.status}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => openEditBookDialog(book)}
                                    >
                                      <Edit className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => handleDeleteBook(book._id)}
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Transactions Tab */}
              <TabsContent value="transactions" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Borrowing Transactions</CardTitle>
                      <Button onClick={() => setIsTransactionDialogOpen(true)}>
                        <Plus className="h-4 w-4 mr-2" />
                        Issue Book
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {isLoading ? (
                      <div className="text-center py-8">Loading transactions...</div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Book</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Issued Date</TableHead>
                            <TableHead>Due Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {transactions.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={6} className="text-center text-muted-foreground">
                                No active transactions
                              </TableCell>
                            </TableRow>
                          ) : (
                            transactions.map((transaction) => (
                              <TableRow key={transaction._id}>
                                <TableCell>
                                  <div>
                                    <div className="font-medium">{transaction.bookId?.title}</div>
                                    <div className="text-sm text-muted-foreground">{transaction.bookId?.author}</div>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div>
                                    <div className="font-medium">
                                      {transaction.userId?.firstName} {transaction.userId?.lastName}
                                    </div>
                                    <div className="text-sm text-muted-foreground">{transaction.userId?.email}</div>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  {new Date(transaction.borrowDate).toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                  <div className={new Date(transaction.dueDate) < new Date() ? "text-red-600" : ""}>
                                    {new Date(transaction.dueDate).toLocaleDateString()}
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <Badge variant={
                                    transaction.status === 'active' ? 'default' :
                                    transaction.status === 'overdue' ? 'destructive' :
                                    transaction.status === 'returned' ? 'secondary' : 'outline'
                                  }>
                                    {transaction.status}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  {transaction.status === 'active' && (
                                    <Button size="sm" variant="outline">
                                      Return
                                    </Button>
                                  )}
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Users Tab */}
              <TabsContent value="users" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Library Users</CardTitle>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add User
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Membership Type</TableHead>
                          <TableHead>Current Loans</TableHead>
                          <TableHead>Fines</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell colSpan={7} className="text-center text-muted-foreground">
                            No users found
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Digital Resources Tab */}
              <TabsContent value="digital" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Digital Resources</CardTitle>
                      <Button onClick={() => {
                        resetDigitalResourceForm();
                        setIsDigitalResourceDialogOpen(true);
                      }}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Resource
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-4 mb-4">
                      <div className="flex-1">
                        <div className="relative">
                          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Search digital resources..."
                            className="pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && fetchDigitalResources()}
                          />
                        </div>
                      </div>
                      <Button variant="outline" onClick={fetchDigitalResources}>
                        <Filter className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                    </div>

                    {/* Resource Type Summary */}
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2 mb-6">
                      {[
                        { type: 'ebook', label: 'E-Books', icon: '📚' },
                        { type: 'journal', label: 'E-Journals', icon: '📰' },
                        { type: 'database', label: 'Databases', icon: '🗄️' },
                        { type: 'research-database', label: 'Research DBs', icon: '🔬' },
                        { type: 'video', label: 'Video Lectures', icon: '🎥' },
                        { type: 'course', label: 'Online Courses', icon: '🎓' },
                        { type: 'archive', label: 'Digital Archives', icon: '📜' },
                        { type: 'audio', label: 'Audio', icon: '🎵' }
                      ].map(({ type, label, icon }) => {
                        const count = resourceTypes.find(rt => rt._id === type)?.count || 0;
                        return (
                          <div key={type} className="text-center p-2 border rounded-lg">
                            <div className="text-2xl mb-1">{icon}</div>
                            <div className="text-sm font-medium">{count}</div>
                            <div className="text-xs text-muted-foreground">{label}</div>
                          </div>
                        );
                      })}
                    </div>

                    {isLoading ? (
                      <div className="text-center py-8">Loading digital resources...</div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Access</TableHead>
                            <TableHead>Usage</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {digitalResources.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={7} className="text-center text-muted-foreground">
                                No digital resources found. Add your first resource to get started.
                              </TableCell>
                            </TableRow>
                          ) : (
                            digitalResources.map((resource) => (
                              <TableRow key={resource._id}>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    {resource.attachments?.thumbnail && (
                                      <img 
                                        src={resource.attachments.thumbnail} 
                                        alt="Thumbnail" 
                                        className="w-8 h-8 object-cover rounded"
                                      />
                                    )}
                                    <div>
                                      <div className="font-medium">{resource.title}</div>
                                      {resource.metadata?.author && (
                                        <div className="text-sm text-muted-foreground">by {resource.metadata.author}</div>
                                      )}
                                      {resource.type === 'video' && resource.metadata?.duration && (
                                        <div className="text-xs text-blue-600">
                                          ⏱️ {Math.floor(resource.metadata.duration / 60)}h {resource.metadata.duration % 60}m
                                        </div>
                                      )}
                                      {resource.type === 'video' && resource.metadata?.videoMetadata?.resolution && (
                                        <div className="text-xs text-green-600">
                                          📺 {resource.metadata.videoMetadata.resolution}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <Badge variant="outline">
                                    {resource.type === 'ebook' ? 'E-Book' :
                                     resource.type === 'journal' ? 'E-Journal' :
                                     resource.type === 'database' ? 'Database' :
                                     resource.type === 'research-database' ? 'Research DB' :
                                     resource.type === 'video' ? 'Video Lecture' :
                                     resource.type === 'course' ? 'Online Course' :
                                     resource.type === 'archive' ? 'Digital Archive' :
                                     resource.type === 'audio' ? 'Audio' : resource.type}
                                  </Badge>
                                </TableCell>
                                <TableCell>{resource.category}</TableCell>
                                <TableCell>
                                  <Badge variant={
                                    resource.accessType === 'free' ? 'default' :
                                    resource.accessType === 'licensed' ? 'secondary' : 'destructive'
                                  }>
                                    {resource.accessType}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <div className="text-sm">
                                    <div>👁️ {resource.viewCount || 0}</div>
                                    <div>⬇️ {resource.downloadCount || 0}</div>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="flex gap-1">
                                    {resource.featured && (
                                      <Badge variant="default" className="text-xs">Featured</Badge>
                                    )}
                                    {resource.licenseInfo?.expiryDate && new Date(resource.licenseInfo.expiryDate) < new Date() && (
                                      <Badge variant="destructive" className="text-xs">Expired</Badge>
                                    )}
                                    {resource.type === 'video' && resource.metadata?.videoMetadata?.hasSubtitles && (
                                      <Badge variant="secondary" className="text-xs">CC</Badge>
                                    )}
                                    {resource.type === 'video' && resource.metadata?.videoMetadata?.hasTranscript && (
                                      <Badge variant="secondary" className="text-xs">📄</Badge>
                                    )}
                                    {resource.type === 'video' && resource.attachments?.videoFiles?.length > 1 && (
                                      <Badge variant="outline" className="text-xs">Multi-Quality</Badge>
                                    )}
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => openEditDigitalResourceDialog(resource)}
                                    >
                                      <Edit className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => handleDeleteDigitalResource(resource._id)}
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Library Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Borrowing Policies</h3>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="loanPeriod">Default Loan Period (days)</Label>
                            <Input id="loanPeriod" type="number" defaultValue="14" />
                          </div>
                          <div>
                            <Label htmlFor="maxRenewals">Maximum Renewals</Label>
                            <Input id="maxRenewals" type="number" defaultValue="2" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="fineRate">Fine Rate (per day)</Label>
                            <Input id="fineRate" type="number" step="0.01" defaultValue="0.50" />
                          </div>
                          <div>
                            <Label htmlFor="gracePeriod">Grace Period (days)</Label>
                            <Input id="gracePeriod" type="number" defaultValue="3" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-4">User Categories</h3>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Student</p>
                            <p className="text-sm text-muted-foreground">Max 5 books, 14 days</p>
                          </div>
                          <Button variant="outline" size="sm">Edit</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Faculty</p>
                            <p className="text-sm text-muted-foreground">Max 10 books, 30 days</p>
                          </div>
                          <Button variant="outline" size="sm">Edit</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Staff</p>
                            <p className="text-sm text-muted-foreground">Max 7 books, 21 days</p>
                          </div>
                          <Button variant="outline" size="sm">Edit</Button>
                        </div>
                      </div>
                    </div>

                    <Button>Save Settings</Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      {/* Book Create/Edit Dialog */}
      <Dialog open={isBookDialogOpen} onOpenChange={setIsBookDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingBook ? "Edit Book" : "Add New Book"}</DialogTitle>
            <DialogDescription>
              {editingBook ? "Update book details" : "Enter book details to add to the catalog"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleBookSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="isbn">ISBN *</Label>
                <Input
                  id="isbn"
                  value={bookFormData.isbn}
                  onChange={(e) => setBookFormData({...bookFormData, isbn: e.target.value})}
                  placeholder="978-0-123456-78-9"
                  required
                />
              </div>
              <div>
                <Label htmlFor="language">Language</Label>
                <Input
                  id="language"
                  value={bookFormData.language}
                  onChange={(e) => setBookFormData({...bookFormData, language: e.target.value})}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={bookFormData.title}
                onChange={(e) => setBookFormData({...bookFormData, title: e.target.value})}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="author">Author *</Label>
                <Input
                  id="author"
                  value={bookFormData.author}
                  onChange={(e) => setBookFormData({...bookFormData, author: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="publisher">Publisher *</Label>
                <Input
                  id="publisher"
                  value={bookFormData.publisher}
                  onChange={(e) => setBookFormData({...bookFormData, publisher: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="publishedYear">Published Year *</Label>
                <Input
                  id="publishedYear"
                  type="number"
                  value={bookFormData.publishedYear}
                  onChange={(e) => setBookFormData({...bookFormData, publishedYear: parseInt(e.target.value)})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="pages">Pages *</Label>
                <Input
                  id="pages"
                  type="number"
                  value={bookFormData.pages}
                  onChange={(e) => setBookFormData({...bookFormData, pages: parseInt(e.target.value)})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="price">Price</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={bookFormData.price}
                  onChange={(e) => setBookFormData({...bookFormData, price: e.target.value})}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={bookFormData.category}
                  onValueChange={(value) => setBookFormData({...bookFormData, category: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                    <SelectItem value="Fiction">Fiction</SelectItem>
                    <SelectItem value="Non-Fiction">Non-Fiction</SelectItem>
                    <SelectItem value="Science">Science</SelectItem>
                    <SelectItem value="Technology">Technology</SelectItem>
                    <SelectItem value="History">History</SelectItem>
                    <SelectItem value="Biography">Biography</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="condition">Condition</Label>
                <Select
                  value={bookFormData.condition}
                  onValueChange={(value) => setBookFormData({...bookFormData, condition: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excellent">Excellent</SelectItem>
                    <SelectItem value="good">Good</SelectItem>
                    <SelectItem value="fair">Fair</SelectItem>
                    <SelectItem value="poor">Poor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={bookFormData.description}
                onChange={(e) => setBookFormData({...bookFormData, description: e.target.value})}
                rows={3}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="section">Section *</Label>
                <Input
                  id="section"
                  value={bookFormData.location.section}
                  onChange={(e) => setBookFormData({
                    ...bookFormData, 
                    location: {...bookFormData.location, section: e.target.value}
                  })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="shelf">Shelf *</Label>
                <Input
                  id="shelf"
                  value={bookFormData.location.shelf}
                  onChange={(e) => setBookFormData({
                    ...bookFormData, 
                    location: {...bookFormData.location, shelf: e.target.value}
                  })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="position">Position *</Label>
                <Input
                  id="position"
                  value={bookFormData.location.position}
                  onChange={(e) => setBookFormData({
                    ...bookFormData, 
                    location: {...bookFormData.location, position: e.target.value}
                  })}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="totalCopies">Total Copies *</Label>
                <Input
                  id="totalCopies"
                  type="number"
                  value={bookFormData.copies.total}
                  onChange={(e) => setBookFormData({
                    ...bookFormData, 
                    copies: {...bookFormData.copies, total: parseInt(e.target.value)}
                  })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="availableCopies">Available Copies *</Label>
                <Input
                  id="availableCopies"
                  type="number"
                  value={bookFormData.copies.available}
                  onChange={(e) => setBookFormData({
                    ...bookFormData, 
                    copies: {...bookFormData.copies, available: parseInt(e.target.value)}
                  })}
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="tags">Tags (comma-separated)</Label>
              <Input
                id="tags"
                value={bookFormData.tags}
                onChange={(e) => setBookFormData({...bookFormData, tags: e.target.value})}
                placeholder="fiction, bestseller, award-winning"
              />
            </div>

            {/* File Attachments Section */}
            <div className="space-y-4 border-t pt-4">
              <h3 className="text-lg font-semibold">File Attachments</h3>
              
              {/* Cover Image Upload */}
              <div>
                <FileUploader
                  label="Cover Image"
                  accept="image/*"
                  maxSize={5}
                  folder="library"
                  currentUrl={bookFormData.attachments.coverImage}
                  onUploadComplete={(url) => 
                    setBookFormData({
                      ...bookFormData, 
                      attachments: {...bookFormData.attachments, coverImage: url}
                    })
                  }
                />
              </div>

              {/* PDF Upload */}
              <div>
                <FileUploader
                  label="PDF Document (e-book, preview, etc.)"
                  accept="application/pdf"
                  maxSize={50}
                  folder="library"
                  currentUrl={bookFormData.attachments.pdf}
                  onUploadComplete={(url) => 
                    setBookFormData({
                      ...bookFormData, 
                      attachments: {...bookFormData.attachments, pdf: url}
                    })
                  }
                />
              </div>

              {/* Additional Images */}
              <div>
                <Label>Additional Images</Label>
                <div className="space-y-2 mt-2">
                  {bookFormData.attachments.additionalImages.map((imageUrl, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 border rounded">
                      <img src={imageUrl} alt={`Additional ${index + 1}`} className="w-12 h-12 object-cover rounded" />
                      <span className="flex-1 text-sm truncate">{imageUrl}</span>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          const newImages = bookFormData.attachments.additionalImages.filter((_, i) => i !== index);
                          setBookFormData({
                            ...bookFormData,
                            attachments: {...bookFormData.attachments, additionalImages: newImages}
                          });
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <FileUploader
                    label="Add Additional Image"
                    accept="image/*"
                    maxSize={5}
                    folder="library"
                    onUploadComplete={(url) => {
                      const newImages = [...bookFormData.attachments.additionalImages, url];
                      setBookFormData({
                        ...bookFormData,
                        attachments: {...bookFormData.attachments, additionalImages: newImages}
                      });
                    }}
                  />
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsBookDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingBook ? "Update Book" : "Add Book"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Transaction Dialog */}
      <Dialog open={isTransactionDialogOpen} onOpenChange={setIsTransactionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Issue Book</DialogTitle>
            <DialogDescription>
              Create a new borrowing transaction
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleTransactionSubmit} className="space-y-4">
            <div>
              <Label htmlFor="bookId">Book ID *</Label>
              <Input
                id="bookId"
                value={transactionFormData.bookId}
                onChange={(e) => setTransactionFormData({...transactionFormData, bookId: e.target.value})}
                placeholder="Enter book ID"
                required
              />
            </div>
            <div>
              <Label htmlFor="userId">User ID *</Label>
              <Input
                id="userId"
                value={transactionFormData.userId}
                onChange={(e) => setTransactionFormData({...transactionFormData, userId: e.target.value})}
                placeholder="Enter user ID"
                required
              />
            </div>
            <div>
              <Label htmlFor="dueDate">Due Date (optional)</Label>
              <Input
                id="dueDate"
                type="datetime-local"
                value={transactionFormData.dueDate}
                onChange={(e) => setTransactionFormData({...transactionFormData, dueDate: e.target.value})}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsTransactionDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Issue Book</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Digital Resource Create/Edit Dialog */}
      <Dialog open={isDigitalResourceDialogOpen} onOpenChange={setIsDigitalResourceDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingDigitalResource ? "Edit Digital Resource" : "Add Digital Resource"}</DialogTitle>
            <DialogDescription>
              {editingDigitalResource ? "Update digital resource details" : "Add a new digital resource to the library"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleDigitalResourceSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dr-title">Title *</Label>
                <Input
                  id="dr-title"
                  value={digitalResourceFormData.title}
                  onChange={(e) => setDigitalResourceFormData({...digitalResourceFormData, title: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="dr-type">Type *</Label>
                <Select
                  value={digitalResourceFormData.type}
                  onValueChange={(value) => setDigitalResourceFormData({...digitalResourceFormData, type: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ebook">📚 E-Book</SelectItem>
                    <SelectItem value="journal">📰 E-Journal</SelectItem>
                    <SelectItem value="database">🗄️ Database</SelectItem>
                    <SelectItem value="research-database">🔬 Research Database</SelectItem>
                    <SelectItem value="video">🎥 Video Lecture</SelectItem>
                    <SelectItem value="course">🎓 Online Course</SelectItem>
                    <SelectItem value="archive">📜 Digital Archive</SelectItem>
                    <SelectItem value="audio">🎵 Audio</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dr-category">Category *</Label>
                <Input
                  id="dr-category"
                  value={digitalResourceFormData.category}
                  onChange={(e) => setDigitalResourceFormData({...digitalResourceFormData, category: e.target.value})}
                  placeholder="e.g., Computer Science, Literature"
                  required
                />
              </div>
              <div>
                <Label htmlFor="dr-url">URL *</Label>
                <Input
                  id="dr-url"
                  type="url"
                  value={digitalResourceFormData.url}
                  onChange={(e) => setDigitalResourceFormData({...digitalResourceFormData, url: e.target.value})}
                  placeholder="https://example.com/resource"
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="dr-description">Description *</Label>
              <Textarea
                id="dr-description"
                value={digitalResourceFormData.description}
                onChange={(e) => setDigitalResourceFormData({...digitalResourceFormData, description: e.target.value})}
                rows={3}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dr-access-type">Access Type *</Label>
                <Select
                  value={digitalResourceFormData.accessType}
                  onValueChange={(value) => setDigitalResourceFormData({...digitalResourceFormData, accessType: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="licensed">Licensed</SelectItem>
                    <SelectItem value="subscription">Subscription</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="dr-featured">Featured Resource</Label>
                <div className="flex items-center space-x-2 mt-2">
                  <input
                    type="checkbox"
                    id="dr-featured"
                    checked={digitalResourceFormData.featured}
                    onChange={(e) => setDigitalResourceFormData({...digitalResourceFormData, featured: e.target.checked})}
                  />
                  <Label htmlFor="dr-featured">Mark as featured</Label>
                </div>
              </div>
            </div>

            {/* License Information */}
            {digitalResourceFormData.accessType !== 'free' && (
              <div className="space-y-4 border-t pt-4">
                <h3 className="text-lg font-semibold">License Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dr-provider">Provider</Label>
                    <Input
                      id="dr-provider"
                      value={digitalResourceFormData.licenseInfo.provider}
                      onChange={(e) => setDigitalResourceFormData({
                        ...digitalResourceFormData,
                        licenseInfo: {...digitalResourceFormData.licenseInfo, provider: e.target.value}
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="dr-expiry">Expiry Date</Label>
                    <Input
                      id="dr-expiry"
                      type="datetime-local"
                      value={digitalResourceFormData.licenseInfo.expiryDate}
                      onChange={(e) => setDigitalResourceFormData({
                        ...digitalResourceFormData,
                        licenseInfo: {...digitalResourceFormData.licenseInfo, expiryDate: e.target.value}
                      })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dr-max-users">Max Users</Label>
                    <Input
                      id="dr-max-users"
                      type="number"
                      value={digitalResourceFormData.licenseInfo.maxUsers}
                      onChange={(e) => setDigitalResourceFormData({
                        ...digitalResourceFormData,
                        licenseInfo: {...digitalResourceFormData.licenseInfo, maxUsers: e.target.value}
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="dr-current-users">Current Users</Label>
                    <Input
                      id="dr-current-users"
                      type="number"
                      value={digitalResourceFormData.licenseInfo.currentUsers}
                      onChange={(e) => setDigitalResourceFormData({
                        ...digitalResourceFormData,
                        licenseInfo: {...digitalResourceFormData.licenseInfo, currentUsers: parseInt(e.target.value) || 0}
                      })}
                      readOnly
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Metadata */}
            <div className="space-y-4 border-t pt-4">
              <h3 className="text-lg font-semibold">Metadata</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dr-author">Author</Label>
                  <Input
                    id="dr-author"
                    value={digitalResourceFormData.metadata.author}
                    onChange={(e) => setDigitalResourceFormData({
                      ...digitalResourceFormData,
                      metadata: {...digitalResourceFormData.metadata, author: e.target.value}
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="dr-publisher">Publisher</Label>
                  <Input
                    id="dr-publisher"
                    value={digitalResourceFormData.metadata.publisher}
                    onChange={(e) => setDigitalResourceFormData({
                      ...digitalResourceFormData,
                      metadata: {...digitalResourceFormData.metadata, publisher: e.target.value}
                    })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="dr-published-date">Published Date</Label>
                  <Input
                    id="dr-published-date"
                    type="datetime-local"
                    value={digitalResourceFormData.metadata.publishedDate}
                    onChange={(e) => setDigitalResourceFormData({
                      ...digitalResourceFormData,
                      metadata: {...digitalResourceFormData.metadata, publishedDate: e.target.value}
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="dr-duration">Duration (minutes)</Label>
                  <Input
                    id="dr-duration"
                    type="number"
                    value={digitalResourceFormData.metadata.duration}
                    onChange={(e) => setDigitalResourceFormData({
                      ...digitalResourceFormData,
                      metadata: {...digitalResourceFormData.metadata, duration: e.target.value}
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="dr-language">Language</Label>
                  <Input
                    id="dr-language"
                    value={digitalResourceFormData.metadata.language}
                    onChange={(e) => setDigitalResourceFormData({
                      ...digitalResourceFormData,
                      metadata: {...digitalResourceFormData.metadata, language: e.target.value}
                    })}
                  />
                </div>
              </div>
            </div>

            {/* Video-Specific Fields */}
            {digitalResourceFormData.type === 'video' && (
              <div className="space-y-4 border-t pt-4">
                <h3 className="text-lg font-semibold">🎥 Video Lecture Settings</h3>
                
                {/* Video Technical Details */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="dr-resolution">Resolution</Label>
                    <Select
                      value={digitalResourceFormData.metadata.videoMetadata.resolution}
                      onValueChange={(value) => setDigitalResourceFormData({
                        ...digitalResourceFormData,
                        metadata: {
                          ...digitalResourceFormData.metadata,
                          videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, resolution: value}
                        }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select resolution" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3840x2160">4K (3840x2160)</SelectItem>
                        <SelectItem value="1920x1080">Full HD (1920x1080)</SelectItem>
                        <SelectItem value="1280x720">HD (1280x720)</SelectItem>
                        <SelectItem value="854x480">SD (854x480)</SelectItem>
                        <SelectItem value="640x360">360p (640x360)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dr-format">Video Format</Label>
                    <Select
                      value={digitalResourceFormData.metadata.videoMetadata.format}
                      onValueChange={(value) => setDigitalResourceFormData({
                        ...digitalResourceFormData,
                        metadata: {
                          ...digitalResourceFormData.metadata,
                          videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, format: value}
                        }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mp4">MP4</SelectItem>
                        <SelectItem value="webm">WebM</SelectItem>
                        <SelectItem value="avi">AVI</SelectItem>
                        <SelectItem value="mov">MOV</SelectItem>
                        <SelectItem value="mkv">MKV</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dr-codec">Video Codec</Label>
                    <Select
                      value={digitalResourceFormData.metadata.videoMetadata.codec}
                      onValueChange={(value) => setDigitalResourceFormData({
                        ...digitalResourceFormData,
                        metadata: {
                          ...digitalResourceFormData.metadata,
                          videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, codec: value}
                        }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select codec" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="H.264">H.264</SelectItem>
                        <SelectItem value="H.265">H.265 (HEVC)</SelectItem>
                        <SelectItem value="VP9">VP9</SelectItem>
                        <SelectItem value="AV1">AV1</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dr-bitrate">Bitrate (kbps)</Label>
                    <Input
                      id="dr-bitrate"
                      type="number"
                      value={digitalResourceFormData.metadata.videoMetadata.bitrate}
                      onChange={(e) => setDigitalResourceFormData({
                        ...digitalResourceFormData,
                        metadata: {
                          ...digitalResourceFormData.metadata,
                          videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, bitrate: e.target.value}
                        }
                      })}
                      placeholder="e.g., 2000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="dr-fps">Frame Rate (FPS)</Label>
                    <Select
                      value={digitalResourceFormData.metadata.videoMetadata.fps}
                      onValueChange={(value) => setDigitalResourceFormData({
                        ...digitalResourceFormData,
                        metadata: {
                          ...digitalResourceFormData.metadata,
                          videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, fps: value}
                        }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select FPS" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="24">24 FPS</SelectItem>
                        <SelectItem value="25">25 FPS</SelectItem>
                        <SelectItem value="30">30 FPS</SelectItem>
                        <SelectItem value="60">60 FPS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Video Features */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="dr-has-subtitles"
                      checked={digitalResourceFormData.metadata.videoMetadata.hasSubtitles}
                      onChange={(e) => setDigitalResourceFormData({
                        ...digitalResourceFormData,
                        metadata: {
                          ...digitalResourceFormData.metadata,
                          videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, hasSubtitles: e.target.checked}
                        }
                      })}
                    />
                    <Label htmlFor="dr-has-subtitles">Has Subtitles</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="dr-has-transcript"
                      checked={digitalResourceFormData.metadata.videoMetadata.hasTranscript}
                      onChange={(e) => setDigitalResourceFormData({
                        ...digitalResourceFormData,
                        metadata: {
                          ...digitalResourceFormData.metadata,
                          videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, hasTranscript: e.target.checked}
                        }
                      })}
                    />
                    <Label htmlFor="dr-has-transcript">Has Transcript</Label>
                  </div>
                </div>

                {/* Video Files Upload */}
                <div>
                  <Label>Video Files (Multiple Qualities)</Label>
                  <div className="space-y-2 mt-2">
                    {digitalResourceFormData.attachments.videoFiles.map((videoFile, index) => (
                      <div key={index} className="flex items-center gap-2 p-3 border rounded">
                        <div className="flex-1 grid grid-cols-3 gap-2 text-sm">
                          <span><strong>Quality:</strong> {videoFile.quality}</span>
                          <span><strong>Format:</strong> {videoFile.format}</span>
                          <span><strong>Size:</strong> {(videoFile.fileSize / 1024 / 1024).toFixed(1)} MB</span>
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            const newVideoFiles = digitalResourceFormData.attachments.videoFiles.filter((_, i) => i !== index);
                            setDigitalResourceFormData({
                              ...digitalResourceFormData,
                              attachments: {...digitalResourceFormData.attachments, videoFiles: newVideoFiles}
                            });
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <FileUploader
                      label="Add Video File"
                      accept="video/*"
                      maxSize={500} // 500MB for video files
                      folder="library"
                      onUploadComplete={(url) => {
                        // This would need additional logic to determine quality, format, and file size
                        const newVideoFile = {
                          quality: "1080p", // Default, should be determined from actual file
                          url: url,
                          fileSize: 0, // Should be determined from actual file
                          format: "mp4" // Should be determined from actual file
                        };
                        const newVideoFiles = [...digitalResourceFormData.attachments.videoFiles, newVideoFile];
                        setDigitalResourceFormData({
                          ...digitalResourceFormData,
                          attachments: {...digitalResourceFormData.attachments, videoFiles: newVideoFiles}
                        });
                      }}
                    />
                  </div>
                </div>

                {/* Subtitles Upload */}
                {digitalResourceFormData.metadata.videoMetadata.hasSubtitles && (
                  <div>
                    <Label>Subtitle Files</Label>
                    <div className="space-y-2 mt-2">
                      {digitalResourceFormData.attachments.subtitles.map((subtitle, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 border rounded">
                          <span className="flex-1 text-sm">
                            <strong>{subtitle.label}</strong> ({subtitle.language})
                          </span>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              const newSubtitles = digitalResourceFormData.attachments.subtitles.filter((_, i) => i !== index);
                              setDigitalResourceFormData({
                                ...digitalResourceFormData,
                                attachments: {...digitalResourceFormData.attachments, subtitles: newSubtitles}
                              });
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <div className="grid grid-cols-3 gap-2">
                        <Input placeholder="Language code (e.g., en)" id="subtitle-lang" />
                        <Input placeholder="Label (e.g., English)" id="subtitle-label" />
                        <FileUploader
                          label="Add Subtitle"
                          accept=".srt,.vtt,.ass"
                          maxSize={1}
                          folder="library"
                          onUploadComplete={(url) => {
                            const langInput = document.getElementById('subtitle-lang') as HTMLInputElement;
                            const labelInput = document.getElementById('subtitle-label') as HTMLInputElement;
                            if (langInput.value && labelInput.value) {
                              const newSubtitle = {
                                language: langInput.value,
                                url: url,
                                label: labelInput.value
                              };
                              const newSubtitles = [...digitalResourceFormData.attachments.subtitles, newSubtitle];
                              setDigitalResourceFormData({
                                ...digitalResourceFormData,
                                attachments: {...digitalResourceFormData.attachments, subtitles: newSubtitles}
                              });
                              langInput.value = '';
                              labelInput.value = '';
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Transcript Upload */}
                {digitalResourceFormData.metadata.videoMetadata.hasTranscript && (
                  <div>
                    <FileUploader
                      label="Transcript File"
                      accept=".txt,.pdf,.docx"
                      maxSize={10}
                      folder="library"
                      currentUrl={digitalResourceFormData.attachments.transcript}
                      onUploadComplete={(url) => 
                        setDigitalResourceFormData({
                          ...digitalResourceFormData, 
                          attachments: {...digitalResourceFormData.attachments, transcript: url}
                        })
                      }
                    />
                  </div>
                )}

                {/* Slides Upload */}
                <div>
                  <FileUploader
                    label="Presentation Slides (Optional)"
                    accept=".pdf,.pptx,.ppt"
                    maxSize={50}
                    folder="library"
                    currentUrl={digitalResourceFormData.attachments.slides}
                    onUploadComplete={(url) => 
                      setDigitalResourceFormData({
                        ...digitalResourceFormData, 
                        attachments: {...digitalResourceFormData.attachments, slides: url}
                      })
                    }
                  />
                </div>

                {/* Video Chapters */}
                <div>
                  <Label>Video Chapters</Label>
                  <div className="space-y-2 mt-2">
                    {digitalResourceFormData.metadata.videoMetadata.chapters.map((chapter, index) => (
                      <div key={index} className="p-3 border rounded space-y-2">
                        <div className="flex items-center gap-2">
                          <Input
                            placeholder="Chapter title"
                            value={chapter.title}
                            onChange={(e) => {
                              const newChapters = [...digitalResourceFormData.metadata.videoMetadata.chapters];
                              newChapters[index].title = e.target.value;
                              setDigitalResourceFormData({
                                ...digitalResourceFormData,
                                metadata: {
                                  ...digitalResourceFormData.metadata,
                                  videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, chapters: newChapters}
                                }
                              });
                            }}
                          />
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              const newChapters = digitalResourceFormData.metadata.videoMetadata.chapters.filter((_, i) => i !== index);
                              setDigitalResourceFormData({
                                ...digitalResourceFormData,
                                metadata: {
                                  ...digitalResourceFormData.metadata,
                                  videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, chapters: newChapters}
                                }
                              });
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <Input
                            type="number"
                            placeholder="Start time (seconds)"
                            value={chapter.startTime}
                            onChange={(e) => {
                              const newChapters = [...digitalResourceFormData.metadata.videoMetadata.chapters];
                              newChapters[index].startTime = parseInt(e.target.value) || 0;
                              setDigitalResourceFormData({
                                ...digitalResourceFormData,
                                metadata: {
                                  ...digitalResourceFormData.metadata,
                                  videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, chapters: newChapters}
                                }
                              });
                            }}
                          />
                          <Input
                            type="number"
                            placeholder="End time (seconds)"
                            value={chapter.endTime}
                            onChange={(e) => {
                              const newChapters = [...digitalResourceFormData.metadata.videoMetadata.chapters];
                              newChapters[index].endTime = parseInt(e.target.value) || 0;
                              setDigitalResourceFormData({
                                ...digitalResourceFormData,
                                metadata: {
                                  ...digitalResourceFormData.metadata,
                                  videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, chapters: newChapters}
                                }
                              });
                            }}
                          />
                        </div>
                        <Textarea
                          placeholder="Chapter description (optional)"
                          value={chapter.description}
                          onChange={(e) => {
                            const newChapters = [...digitalResourceFormData.metadata.videoMetadata.chapters];
                            newChapters[index].description = e.target.value;
                            setDigitalResourceFormData({
                              ...digitalResourceFormData,
                              metadata: {
                                ...digitalResourceFormData.metadata,
                                videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, chapters: newChapters}
                              }
                            });
                          }}
                          rows={2}
                        />
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        const newChapter = {
                          title: "",
                          startTime: 0,
                          endTime: 0,
                          description: ""
                        };
                        const newChapters = [...digitalResourceFormData.metadata.videoMetadata.chapters, newChapter];
                        setDigitalResourceFormData({
                          ...digitalResourceFormData,
                          metadata: {
                            ...digitalResourceFormData.metadata,
                            videoMetadata: {...digitalResourceFormData.metadata.videoMetadata, chapters: newChapters}
                          }
                        });
                      }}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Chapter
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* File Attachments Section */}
            <div className="space-y-4 border-t pt-4">
              <h3 className="text-lg font-semibold">Attachments</h3>
              
              <div>
                <FileUploader
                  label="Thumbnail Image"
                  accept="image/*"
                  maxSize={5}
                  folder="library"
                  currentUrl={digitalResourceFormData.attachments.thumbnail}
                  onUploadComplete={(url) => 
                    setDigitalResourceFormData({
                      ...digitalResourceFormData, 
                      attachments: {...digitalResourceFormData.attachments, thumbnail: url}
                    })
                  }
                />
              </div>

              <div>
                <FileUploader
                  label="Preview File"
                  accept="*/*"
                  maxSize={100}
                  folder="library"
                  currentUrl={digitalResourceFormData.attachments.preview}
                  onUploadComplete={(url) => 
                    setDigitalResourceFormData({
                      ...digitalResourceFormData, 
                      attachments: {...digitalResourceFormData.attachments, preview: url}
                    })
                  }
                />
              </div>
            </div>

            <div>
              <Label htmlFor="dr-tags">Tags (comma-separated)</Label>
              <Input
                id="dr-tags"
                value={digitalResourceFormData.tags}
                onChange={(e) => setDigitalResourceFormData({...digitalResourceFormData, tags: e.target.value})}
                placeholder="research, academic, science"
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDigitalResourceDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingDigitalResource ? "Update Resource" : "Add Resource"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}

