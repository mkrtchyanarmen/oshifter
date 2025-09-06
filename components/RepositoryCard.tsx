import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export interface Repository {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  iconSize: string;
  status: "connected" | "available" | "coming-soon";
  connectionDetails?: {
    server?: string;
    library?: string;
  };
}

interface RepositoryCardProps {
  repository: Repository;
}

export const RepositoryCard = ({ repository }: RepositoryCardProps) => {
  const Icon = repository.icon;
  const isConnected = repository.status === "connected";
  const isComingSoon = repository.status === "coming-soon";

  return (
    <Card
      className={`border ${
        isConnected ? "border-2 border-[#4547cf] bg-white" : "border-[#cfcfcf]"
      } rounded-[12px] p-4`}
    >
      <CardContent className={`p-0 flex flex-col justify-between h-full`}>
        <div className="flex items-center justify-between w-full mb-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold text-[16px] text-black">
              {repository.name}
            </h3>
            <p className="font-normal text-[#5d5d5d] text-[14px] max-w-[427px]">
              {repository.description}
            </p>
          </div>
          <Icon className={repository.iconSize} />
        </div>

        {/* Connection Details - Only for connected repositories */}
        {isConnected && repository.connectionDetails && (
          <div className="flex gap-3 items-start justify-start w-full mb-4 text-[14px]">
            {repository.connectionDetails.server && (
              <div className="flex-1">
                <p className="font-semibold text-black mb-1">Server:</p>
                <p className="font-normal text-black">
                  {repository.connectionDetails.server}
                </p>
              </div>
            )}
            {repository.connectionDetails.library && (
              <div className="flex-1">
                <p className="font-semibold text-black mb-1">Library:</p>
                <p className="font-normal text-black">
                  {repository.connectionDetails.library}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 items-center justify-start w-full">
          {isConnected ? (
            <>
              <Button
                variant="secondary"
                className="bg-[#f4f4f4] hover:bg-gray-300 text-[#2c2c2c] px-6 py-3 rounded-[8px] text-[14px] font-medium"
              >
                Disconnect
              </Button>
              <Button
                variant="secondary"
                className="bg-[#f4f4f4] hover:bg-gray-300 text-[#2c2c2c] px-6 py-3 rounded-[8px] text-[14px] font-medium"
              >
                Configure
              </Button>
            </>
          ) : isComingSoon ? (
            <div className="bg-[#e6e6ff] rounded-[100px] px-4 py-3">
              <span className="text-[#4547cf] text-[14px] font-medium">
                Coming Soon
              </span>
            </div>
          ) : (
            <Button className="bg-[#4547cf] hover:bg-[#3a3cb5] text-white px-6 py-3 rounded-[8px] text-[14px] font-medium">
              Connect
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
