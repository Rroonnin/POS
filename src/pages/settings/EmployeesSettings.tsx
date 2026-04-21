// ============================================
// Employees Settings — Staff Management
// ============================================

import { useQuery } from '@tanstack/react-query';
import { Plus, Pencil, EyeOff, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DataTable from '@/components/shared/DataTable';
import { useAuthStore } from '@/stores/authStore';
import { mockEmployeesApi } from '@/lib/mock/mockApi';
import type { Employee } from '@/types';
import { toast } from 'sonner';

export default function EmployeesSettings() {
  const { tenant } = useAuthStore();
  const tenantId = tenant?.id || 'tenant-1';
  const { data: employees = [], isLoading, refetch } = useQuery({
    queryKey: ['employees', tenantId],
    queryFn: () => mockEmployeesApi.list(tenantId),
  });

  const handleToggle = async (emp: Employee) => {
    await mockEmployeesApi.update(emp.id, { is_active: !emp.is_active });
    refetch();
    toast.success(`Karyawan ${emp.is_active ? 'dinonaktifkan' : 'diaktifkan'}`);
  };

  const roleLabel = (role: string) => {
    const map: Record<string, string> = {
      tenant_admin: 'Admin',
      manager: 'Manager',
      cashier: 'Kasir',
      super_admin: 'Super Admin',
    };
    return map[role] || role;
  };

  const roleColor = (role: string) => {
    const map: Record<string, string> = {
      tenant_admin: 'bg-[rgba(99,102,241,0.15)] text-[#818cf8]',
      manager: 'bg-[rgba(59,130,246,0.15)] text-[#3b82f6]',
      cashier: 'bg-[rgba(16,185,129,0.15)] text-[#10b981]',
      super_admin: 'bg-[rgba(139,92,246,0.15)] text-[#8b5cf6]',
    };
    return map[role] || 'bg-[rgba(107,114,128,0.15)] text-[#6b7280]';
  };

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[#f9fafb]">Karyawan</h2>
            <p className="text-sm text-[#6b7280] mt-0.5">Kelola karyawan dan PIN login</p>
          </div>
          <Button className="bg-[#6366f1] hover:bg-[#818cf8] text-white">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Karyawan
          </Button>
        </div>
      </div>

      <DataTable
        columns={[
          { key: 'name', header: 'Nama', render: (row: Employee) => (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center">
                <span className="text-[10px] font-semibold text-white">{row.name.charAt(0).toUpperCase()}</span>
              </div>
              <span className="text-sm font-medium text-[#f9fafb]">{row.name}</span>
            </div>
          )},
          { key: 'role', header: 'Role', render: (row: Employee) => (
            <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${roleColor(row.role)}`}>
              {roleLabel(row.role)}
            </span>
          )},
          { key: 'pin', header: 'PIN', render: (row: Employee) => (
            <span className="text-sm text-[#6b7280] font-mono">{row.pin ? '*****' : '-'}</span>
          )},
          { key: 'outlet', header: 'Outlet', render: (row: Employee) => (
            <span className="text-sm text-[#9ca3af]">{row.outlet_id ? 'Cabang Utama' : '-'}</span>
          )},
          { key: 'status', header: 'Status', render: (row: Employee) => (
            <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
              row.is_active ? 'bg-[rgba(16,185,129,0.15)] text-[#10b981]' : 'bg-[rgba(107,114,128,0.15)] text-[#6b7280]'
            }`}>
              {row.is_active ? 'Aktif' : 'Nonaktif'}
            </span>
          )},
          { key: 'actions', header: '', render: (row: Employee) => (
            <div className="flex items-center gap-1">
              <button className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827]">
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleToggle(row)}
                className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827]"
              >
                {row.is_active ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
          )},
        ]}
        data={employees}
        isLoading={isLoading}
        emptyMessage="Belum ada karyawan"
      />
    </div>
  );
}
