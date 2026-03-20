"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { userService } from "@/services/user.service";
import { brandService } from "@/services/brand.service";
import { User, UserStats } from "@/types/user.types";
import { Brand } from "@/types/brand.types";

interface UserContextType {
  users: User[];
  allUsers: User[];
  brands: Brand[];
  stats: UserStats | null;
  selectedBrand: Brand | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  fetchUsers: (brandId?: string, page?: number) => Promise<void>;
  fetchBrands: () => Promise<void>;
  setSelectedBrand: (brand: Brand | null) => void;
  updateUser: (id: string, data: Partial<User>) => Promise<boolean>;
  toggleUserStatus: (id: string) => Promise<boolean>;
  deleteUser: (id: string) => Promise<boolean>;
  searchUsers: (term: string) => void;
  filterByStatus: (status: string) => void;
  goToPage: (page: number) => void;
  setPageSize: (size: number) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchBrands();
    // fetchStats();
  }, []);

  useEffect(() => {
    if (selectedBrand) {
      fetchUsers(selectedBrand.name.toLowerCase(), 1);
    } else {
      fetchUsers(undefined, 1);
    }
  }, [selectedBrand, searchTerm, statusFilter]);

  const fetchBrands = async () => {
    try {
      const response = await brandService.getBrands();
      if (response.success) {
        setBrands(response.brands);
      }
    } catch (error) {
      console.error("Error fetching brands:", error);
    }
  };

  // const fetchStats = async () => {
  //   try {
  //     const response = await userService.getUserStats();
  //     console.log("Stats API response:", response); 
  //     if (response.success) {
  //       setStats(response.stats);
  //     }
  //   } catch (error) {
  //     console.error("Error fetching stats:", error);
  //   }
  // };

  const fetchUsers = async (brand?: string, page: number = 1) => {
    setLoading(true);
    try {
      const response = await userService.getUsers({
        brand,
        search: searchTerm || undefined,
        status: statusFilter || undefined,
        page,
        limit: pagination.limit
      });

      if (response.success) {
        setUsers(response.users);
        
        // Store all users for counts when on "All" tab
        if (!brand) {
          setAllUsers(response.users);
        }
        
        setPagination(response.pagination);
        setStats(response.stats);
      } else {
        setError(response.message || "Failed to fetch users");
      }
    } catch (error) {
      setError("Error fetching users");
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const goToPage = (page: number) => {
    if (selectedBrand) {
      fetchUsers(selectedBrand.name.toLowerCase(), page);
    } else {
      fetchUsers(undefined, page);
    }
  };

  const setPageSize = (size: number) => {
    setPagination(prev => ({ ...prev, limit: size, page: 1 }));
    if (selectedBrand) {
      fetchUsers(selectedBrand.name.toLowerCase(), 1);
    } else {
      fetchUsers(undefined, 1);
    }
  };

  const updateUser = async (id: string, data: Partial<User>): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await userService.updateUser(id, data);
      if (response.success) {
        if (selectedBrand) {
          await fetchUsers(selectedBrand.name.toLowerCase());
        } else {
          await fetchUsers();
        }
        // await fetchStats();
        return true;
      } else {
        setError(response.message || "Failed to update user");
        return false;
      }
    } catch (error) {
      setError("Error updating user");
      console.error("Error updating user:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const toggleUserStatus = async (id: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await userService.toggleUserStatus(id);
      if (response.success) {
        if (selectedBrand) {
          await fetchUsers(selectedBrand.name.toLowerCase());
        } else {
          await fetchUsers();
        }
        // await fetchStats();
        return true;
      } else {
        setError(response.message || "Failed to toggle user status");
        return false;
      }
    } catch (error) {
      setError("Error toggling user status");
      console.error("Error toggling user status:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id: string): Promise<boolean> => {
    // if (!confirm("Are you sure you want to delete this user?")) return false;
    
    setLoading(true);
    try {
      const response = await userService.deleteUser(id);
      if (response.success) {
        if (selectedBrand) {
          await fetchUsers(selectedBrand.name.toLowerCase());
        } else {
          await fetchUsers();
        }
        // await fetchStats();
        return true;
      } else {
        setError(response.message || "Failed to delete user");
        return false;
      }
    } catch (error) {
      setError("Error deleting user");
      console.error("Error deleting user:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const searchUsers = (term: string) => {
    setSearchTerm(term);
  };

  const filterByStatus = (status: string) => {
    setStatusFilter(status);
  };

  // Calculate counts for tabs
  const totalCounts = {
    all: stats?.total || 0,
    magikpro: allUsers.filter(u => u.brand === "magikpro").length,
    nutrinative: allUsers.filter(u => u.brand === "nutrinative").length
  };

  return (
    <UserContext.Provider
      value={{
        users,
        allUsers,
        brands,
        stats,
        selectedBrand,
        loading,
        error,
        pagination,
        fetchUsers,
        fetchBrands,
        setSelectedBrand,
        updateUser,
        toggleUserStatus,
        deleteUser,
        searchUsers,
        filterByStatus,
        goToPage,
        setPageSize
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUsers must be used within a UserProvider");
  }
  return context;
}