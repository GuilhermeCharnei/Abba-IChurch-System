import DashboardLayout from "@/components/Layout/DashboardLayout";
import NewsManagement from "@/components/admin/NewsManagement";

export default function NewsPage() {
  return (
    <DashboardLayout activeSection="news">
      <NewsManagement />
    </DashboardLayout>
  );
}