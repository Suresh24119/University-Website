import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Users,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Search,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Utility function to get auth token from either storage
const getAuthToken = () => {
  return localStorage.getItem("token") || sessionStorage.getItem("auth_token");
};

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
  sort_order: number;
  visible: boolean;
  createdAt: string;
}

export default function ManagementAdminPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [profiles, setProfiles] = useState<ManagementProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<ManagementProfile | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    full_name: "",
    title: "",
    department: "",
    bio: "",
    email: "",
    phone: "",
    profile_image_url: "",
    linkedin: "",
    twitter: "",
    facebook: "",
    website: "",
    visible: true,
  });

  useEffect(() => {
    fetchProfiles();
  }, [searchTerm]);

  const fetchProfiles = async () => {
    setIsLoading(true);
    try {
      const token = getAuthToken();
      const params = new URLSearchParams({ pageSize: "100" });
      if (searchTerm) params.append("search", searchTerm);

      const response = await fetch(`/api/admin/management?${params}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Failed to fetch profiles");

      const data = await response.json();
      setProfiles(data.items || []);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load profiles",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = getAuthToken();
      const payload = {
        full_name: formData.full_name,
        title: formData.title || undefined,
        department: formData.department || undefined,
        bio: formData.bio || undefined,
        email: formData.email || undefined,
        phone: formData.phone || undefined,
        profile_image_url: formData.profile_image_url || undefined,
        social: {
          linkedin: formData.linkedin || undefined,
          twitter: formData.twitter || undefined,
          facebook: formData.facebook || undefined,
          website: formData.website || undefined,
        },
        visible: formData.visible,
      };

      const url = editingProfile
        ? `/api/admin/management/${editingProfile._id}`
        : "/api/admin/management";
      const method = editingProfile ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to save profile");

      toast({
        title: "Success",
        description: `Profile ${editingProfile ? "updated" : "created"} successfully`,
      });

      setIsDialogOpen(false);
      resetForm();
      fetchProfiles();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save profile",
        variant: "destructive",
      });
    }
  };

  const handleToggleVisibility = async (id: string) => {
    try {
      const token = getAuthToken();
      const response = await fetch(`/api/admin/management/${id}/toggle-visibility`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Failed to toggle visibility");

      toast({
        title: "Success",
        description: "Visibility updated",
      });
      fetchProfiles();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update visibility",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this profile?")) return;

    try {
      const token = getAuthToken();
      const response = await fetch(`/api/admin/management/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Failed to delete");

      toast({
        title: "Success",
        description: "Profile deleted successfully",
      });
      fetchProfiles();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete profile",
        variant: "destructive",
      });
    }
  };

  const handleReorder = async (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === profiles.length - 1)
    ) {
      return;
    }

    const newProfiles = [...profiles];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    // Swap
    [newProfiles[index], newProfiles[targetIndex]] = [newProfiles[targetIndex], newProfiles[index]];
    
    // Update sort_order
    const reorderData = newProfiles.map((profile, idx) => ({
      id: profile._id,
      sort_order: idx,
    }));

    try {
      const token = getAuthToken();
      const response = await fetch("/api/admin/management/reorder", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ profiles: reorderData }),
      });

      if (!response.ok) throw new Error("Failed to reorder");

      setProfiles(newProfiles);
      toast({
        title: "Success",
        description: "Order updated",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reorder profiles",
        variant: "destructive",
      });
    }
  };

  const openEditDialog = (profile: ManagementProfile) => {
    setEditingProfile(profile);
    setFormData({
      full_name: profile.full_name,
      title: profile.title || "",
      department: profile.department || "",
      bio: profile.bio || "",
      email: profile.email || "",
      phone: profile.phone || "",
      profile_image_url: profile.profile_image_url || "",
      linkedin: profile.social?.linkedin || "",
      twitter: profile.social?.twitter || "",
      facebook: profile.social?.facebook || "",
      website: profile.social?.website || "",
      visible: profile.visible,
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setEditingProfile(null);
    setFormData({
      full_name: "",
      title: "",
      department: "",
      bio: "",
      email: "",
      phone: "",
      profile_image_url: "",
      linkedin: "",
      twitter: "",
      facebook: "",
      website: "",
      visible: true,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Navigation />

      <main className="flex-1 container mx-auto px-4 py-8 mt-20">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Management Profiles
          </h1>
          <p className="text-slate-600">
            Manage leadership team profiles and display order
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Leadership Team
              </CardTitle>
              <Button
                onClick={() => {
                  resetForm();
                  setIsDialogOpen(true);
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Profile
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search profiles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Table */}
            {isLoading ? (
              <div className="text-center py-8">Loading...</div>
            ) : profiles.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                No profiles found
              </div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-20">Order</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Visibility</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {profiles.map((profile, index) => (
                      <TableRow key={profile._id}>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleReorder(index, 'up')}
                              disabled={index === 0}
                            >
                              <ArrowUp className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleReorder(index, 'down')}
                              disabled={index === profiles.length - 1}
                            >
                              <ArrowDown className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            {profile.profile_image_url && (
                              <img
                                src={profile.profile_image_url}
                                alt={profile.full_name}
                                className="w-8 h-8 rounded-full object-cover"
                              />
                            )}
                            {profile.full_name}
                          </div>
                        </TableCell>
                        <TableCell>{profile.title || "-"}</TableCell>
                        <TableCell>{profile.department || "-"}</TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleToggleVisibility(profile._id)}
                          >
                            {profile.visible ? (
                              <Eye className="h-4 w-4 text-green-600" />
                            ) : (
                              <EyeOff className="h-4 w-4 text-slate-400" />
                            )}
                          </Button>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => openEditDialog(profile)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDelete(profile._id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Create/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingProfile ? "Edit Profile" : "Add Profile"}
            </DialogTitle>
            <DialogDescription>
              {editingProfile
                ? "Update the profile details"
                : "Add a new leadership profile"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="full_name">Full Name *</Label>
              <Input
                id="full_name"
                value={formData.full_name}
                onChange={(e) =>
                  setFormData({ ...formData, full_name: e.target.value })
                }
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="department">Department</Label>
                <Input
                  id="department"
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({ ...formData, department: e.target.value })
                  }
                />
              </div>
            </div>
            <div>
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                rows={4}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
            </div>
            <div>
              <Label htmlFor="profile_image_url">Profile Image URL</Label>
              <Input
                id="profile_image_url"
                type="url"
                value={formData.profile_image_url}
                onChange={(e) =>
                  setFormData({ ...formData, profile_image_url: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Social Links</Label>
              <Input
                placeholder="LinkedIn URL"
                value={formData.linkedin}
                onChange={(e) =>
                  setFormData({ ...formData, linkedin: e.target.value })
                }
              />
              <Input
                placeholder="Twitter URL"
                value={formData.twitter}
                onChange={(e) =>
                  setFormData({ ...formData, twitter: e.target.value })
                }
              />
              <Input
                placeholder="Facebook URL"
                value={formData.facebook}
                onChange={(e) =>
                  setFormData({ ...formData, facebook: e.target.value })
                }
              />
              <Input
                placeholder="Website URL"
                value={formData.website}
                onChange={(e) =>
                  setFormData({ ...formData, website: e.target.value })
                }
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="visible"
                checked={formData.visible}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, visible: checked as boolean })
                }
              />
              <Label htmlFor="visible">Visible on public site</Label>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">
                {editingProfile ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
