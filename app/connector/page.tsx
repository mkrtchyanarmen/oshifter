import { RepositoryCard, type Repository } from "@/components/RepositoryCard";
import AzureIcon from "@/assets/icons/azure.svg";
import OneDriveIcon from "@/assets/icons/onedrive.svg";
import IManageIcon from "@/assets/icons/imanage.svg";
import ExchangeIcon from "@/assets/icons/exchange.svg";
import DataImportCard, { DataImportItem } from "@/components/DataImportCard";

const repositories: Repository[] = [
  {
    id: "azure-files",
    name: "Azure Files",
    description:
      "Source Repository — Primary data source for dark data discovery and classification",
    icon: AzureIcon,
    iconSize: "w-10 h-10",
    status: "available",
  },
  {
    id: "imanage",
    name: "iManage Work",
    description:
      "Destination Repository — Document management system for organized file storage and retrieval",
    icon: IManageIcon,
    iconSize: "w-[47px] h-[47px]",
    status: "connected",
    connectionDetails: {
      server: "imanage.acmelegal.com",
      library: "Legal Documents",
    },
  },
  {
    id: "onedrive",
    name: "OneDrive for Business",
    description:
      "File Storage — Microsoft OneDrive integration for personal and shared files",
    icon: OneDriveIcon,
    iconSize: "w-[60px] h-10",
    status: "coming-soon",
  },

  {
    id: "exchange",
    name: "Exchange Online",
    description:
      "Email Processing — Microsoft Exchange integration for email and attachment processing",
    icon: ExchangeIcon,
    iconSize: "w-[43px] h-[37px]",
    status: "coming-soon",
  },
];
const dataImportItems: DataImportItem[] = [
  {
    id: "client-matter-lists",
    title: "Client Matter Lists",
    format: "CSV, Excel, JSON supported",
    status: "Ready for first import",
    hasData: false,
  },
  {
    id: "user-directory",
    title: "User Directory",
    format: "CSV, Excel, JSON supported",
    status: "Ready for first import",
    lastImported: "2024-01-15",
    hasData: true,
  },
  {
    id: "policy-templates",
    title: "Policy Templates",
    format: "CSV, Excel, JSON supported",
    status: "Ready for first import",
    lastImported: "2024-01-15",
    hasData: true,
  },
  {
    id: "metadata-schemas",
    title: "Metadata Schemas",
    format: "CSV, Excel, JSON supported",
    status: "Ready for first import",
    hasData: false,
  },
];

const Connector = () => {
  return (
    <div className="flex flex-col gap-3 items-start justify-center p-6 w-full">
      {/* Header */}
      <div className="font-medium text-[20px] text-black mb-3">
        <h1>Repositories</h1>
      </div>

      {/* Repository Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-8">
        {/* Left Column */}
        {repositories.map((repository) => (
          <RepositoryCard key={repository.id} repository={repository} />
        ))}
      </div>
      <div className="flex flex-col gap-3 items-start justify-center w-full">
        {/* Header */}
        <div className="font-medium text-[20px] text-black mb-3">
          <h1>Data Import</h1>
        </div>

        {/* Data Import Grid */}
        <div className="flex gap-6 w-full">
          {dataImportItems.map((item) => (
            <DataImportCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Connector;
