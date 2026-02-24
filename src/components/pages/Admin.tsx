import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { toast } from "sonner";

interface RequestLog {
  id: number;
  timestamp: string;
  path: string;
  method: string;
  device_type: string;
  browser: string;
  os: string;
  ip_address: string;
  location: string;
  country: string;
  city: string;
}

export default function Admin() {
  const [logs, setLogs] = useState<RequestLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [tokenInputError, setTokenInputError] = useState("");
  const [pagination, setPagination] = useState({ limit: 50, offset: 0, total: 0 });
  const [filters, setFilters] = useState({
    device_type: "",
    ip_address: "",
    country: "",
  });

  useEffect(() => {
    const savedToken = localStorage.getItem("adminToken");
    if (savedToken) {
      setToken(savedToken);
      setAuthenticated(true);
      fetchLogs(savedToken);
    } else {
      setLoading(false);
    }
  }, []);

  const handleTokenSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) {
      setTokenInputError("Token is required");
      return;
    }
    localStorage.setItem("adminToken", token);
    setAuthenticated(true);
    setTokenInputError("");
    fetchLogs(token);
  };

  const fetchLogs = async (authToken: string) => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        limit: pagination.limit.toString(),
        offset: pagination.offset.toString(),
      });

      if (filters.device_type) queryParams.append("device_type", filters.device_type);
      if (filters.ip_address) queryParams.append("ip_address", filters.ip_address);
      if (filters.country) queryParams.append("country", filters.country);

      const response = await fetch(
        `http://localhost:5000/api/logs?${queryParams.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }
      );

      if (response.status === 401) {
        setAuthenticated(false);
        localStorage.removeItem("adminToken");
        toast.error("Authentication failed. Please re-enter token.");
        return;
      }

      if (!response.ok) throw new Error("Failed to fetch logs");

      const data = await response.json();
      setLogs(data.logs);
      setPagination((prev) => ({
        ...prev,
        total: data.total,
      }));
      toast.success("Logs loaded");
    } catch (error) {
      console.error("Error fetching logs:", error);
      toast.error("Failed to fetch logs");
    } finally {
      setLoading(false);
    }
  };

  const handleClearLogs = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/logs/clear", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Failed to clear logs");

      setLogs([]);
      setPagination((prev) => ({ ...prev, total: 0, offset: 0 }));
      toast.success("Logs cleared successfully");
    } catch (error) {
      console.error("Error clearing logs:", error);
      toast.error("Failed to clear logs");
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
    setPagination((prev) => ({ ...prev, offset: 0 }));
  };

  const handleApplyFilters = () => {
    fetchLogs(token);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setAuthenticated(false);
    setToken("");
    setLogs([]);
  };

  const handlePrevPage = () => {
    if (pagination.offset > 0) {
      setPagination((prev) => ({
        ...prev,
        offset: Math.max(0, prev.offset - prev.limit),
      }));
      fetchLogs(token);
    }
  };

  const handleNextPage = () => {
    if (pagination.offset + pagination.limit < pagination.total) {
      setPagination((prev) => ({
        ...prev,
        offset: prev.offset + prev.limit,
      }));
      fetchLogs(token);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Admin Access</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleTokenSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Admin Token</label>
                <Input
                  type="password"
                  placeholder="Enter your admin token"
                  value={token}
                  onChange={(e) => {
                    setToken(e.target.value);
                    setTokenInputError("");
                  }}
                  className="mt-1"
                />
                {tokenInputError && (
                  <p className="text-red-500 text-sm mt-1">{tokenInputError}</p>
                )}
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium">Device Type</label>
                <Input
                  placeholder="e.g., PC, Mobile"
                  value={filters.device_type}
                  onChange={(e) =>
                    handleFilterChange("device_type", e.target.value)
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">IP Address</label>
                <Input
                  placeholder="e.g., 192.168.1.1"
                  value={filters.ip_address}
                  onChange={(e) =>
                    handleFilterChange("ip_address", e.target.value)
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Country</label>
                <Input
                  placeholder="e.g., USA, UK"
                  value={filters.country}
                  onChange={(e) => handleFilterChange("country", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleApplyFilters}>Apply Filters</Button>
              <Button
                variant="outline"
                onClick={() => {
                  setFilters({ device_type: "", ip_address: "", country: "" });
                  setPagination((prev) => ({ ...prev, offset: 0 }));
                  fetchLogs(token);
                }}
              >
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Logs Table */}
        <Card>
          <CardHeader className="flex justify-between items-center flex-row">
            <CardTitle>Request Logs ({pagination.total} total)</CardTitle>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Clear Logs</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>Clear All Logs?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. All request logs will be permanently deleted.
                </AlertDialogDescription>
                <div className="flex gap-2 justify-end">
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleClearLogs}>
                    Clear
                  </AlertDialogAction>
                </div>
              </AlertDialogContent>
            </AlertDialog>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div>Loading...</div>
            ) : logs.length === 0 ? (
              <div className="text-center text-gray-500 py-8">No logs found</div>
            ) : (
              <div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Timestamp</TableHead>
                        <TableHead>Path</TableHead>
                        <TableHead>Device Type</TableHead>
                        <TableHead>Browser</TableHead>
                        <TableHead>OS</TableHead>
                        <TableHead>IP Address</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Country</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {logs.map((log) => (
                        <TableRow key={log.id}>
                          <TableCell className="text-xs">
                            {new Date(log.timestamp).toLocaleString()}
                          </TableCell>
                          <TableCell>{log.path}</TableCell>
                          <TableCell>{log.device_type}</TableCell>
                          <TableCell>{log.browser}</TableCell>
                          <TableCell>{log.os}</TableCell>
                          <TableCell className="font-mono text-xs">
                            {log.ip_address}
                          </TableCell>
                          <TableCell>{log.location}</TableCell>
                          <TableCell>{log.country}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Pagination */}
                <div className="flex justify-between items-center mt-6">
                  <div className="text-sm text-gray-600">
                    Showing {pagination.offset + 1} to{" "}
                    {Math.min(pagination.offset + pagination.limit, pagination.total)} of{" "}
                    {pagination.total}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={handlePrevPage}
                      disabled={pagination.offset === 0}
                    >
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleNextPage}
                      disabled={
                        pagination.offset + pagination.limit >= pagination.total
                      }
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
