import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export interface DataImportItem {
  id: string;
  title: string;
  format: string;
  status: string;
  lastImported?: string;
  hasData: boolean;
}

const DataImportCard = ({ item }: { item: DataImportItem }) => {
  return (
    <Card className="border border-[#cfcfcf] rounded-[12px] p-4 h-[200px]">
      <CardContent className="p-0 flex flex-col justify-between h-full">
        {/* Header */}
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col gap-1 flex-1">
            <h3 className="font-semibold text-[16px] text-black leading-normal">
              {item.title}
            </h3>
          </div>
        </div>

        {/* Format and Status */}
        <div className="text-[#5d5d5d] text-[14px] leading-normal">
          <p className="mb-0">Format: {item.format}</p>
          <p>Status: {item.status}</p>
        </div>

        {/* Data Status */}
        <div className="text-[14px] leading-normal">
          {item.hasData && item.lastImported ? (
            <p className="text-[#4547cf]">
              ✓ Last imported: {item.lastImported}
            </p>
          ) : (
            <p className="text-[#5d5d5d]">No data yet</p>
          )}
        </div>

        {/* Upload Button */}
        <div className="w-[102px]">
          <Button
            variant="outline"
            className="border-[#4547cf] text-[#4547cf] hover:bg-[#4547cf] hover:text-white px-3 py-2.5 h-auto text-[14px] font-normal rounded-[8px] w-full"
          >
            Upload
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default DataImportCard;
