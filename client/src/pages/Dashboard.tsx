import { useParams } from "wouter";
import DashboardLayout from "@/components/Layout/DashboardLayout";
import Overview from "@/components/Dashboard/Overview";
import Members from "@/components/Dashboard/Members";
import Groups from "@/components/Dashboard/Groups";
import Financial from "@/components/Dashboard/Financial";
import Events from "@/components/Dashboard/Events";
import Tickets from "@/components/Dashboard/Tickets";
import Teaching from "@/components/Dashboard/Teaching";
import Media from "@/components/Dashboard/Media";
import Settings from "@/components/Dashboard/Settings";
import MinistryManagement from "@/components/admin/MinistryManagement";
import NewsManagement from "@/components/admin/NewsManagement";
import Seminary from "@/components/Dashboard/Seminary";
import UserManagement from "@/components/Dashboard/UserManagement";

export default function Dashboard() {
  const { section } = useParams<{ section?: string }>();
  const activeSection = section || "overview";

  const renderSection = () => {
    switch (activeSection) {
      case "overview":
        return <Overview />;
      case "members":
        return <Members />;
      case "users":
        return <UserManagement />;
      case "groups":
        return <Groups />;
      case "financial":
        return <Financial />;
      case "events":
        return <Events />;
      case "tickets":
        return <Tickets />;
      case "teaching":
        return <Teaching />;
      case "media":
        return <Media />;
      case "ministries":
        return <MinistryManagement />;
      case "news":
        return <NewsManagement />;
      case "seminary":
        return <Seminary />;
      case "settings":
        return <Settings />;
      default:
        return <Overview />;
    }
  };

  return (
    <DashboardLayout activeSection={activeSection}>
      {renderSection()}
    </DashboardLayout>
  );
}
