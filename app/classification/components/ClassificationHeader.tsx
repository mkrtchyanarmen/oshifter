import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const ClassificationHeader = () => {
  return (
    <div className="box-border flex items-center justify-between pl-5 pr-3 py-6 w-full sticky top-0 bg-white z-40">
      {/* Left side - Title and Description */}
      <div className="flex flex-col gap-2 items-start justify-center">
        <div className="font-semibold text-[24px] text-black leading-normal">
          <h1>Classification projects</h1>
        </div>
        <div className="font-light text-[20px] text-black leading-normal">
          <p>Unlock workflows by classifying your unstructured data.</p>
        </div>
      </div>

      {/* Right side - New Classification Button */}
      <Link href="/classification/create">
        <Button className="bg-[#4547cf] hover:bg-[#3a3cb5] text-white font-bold text-[16px] px-3 py-3 rounded-[8px] min-w-[140px]">
          New classification
        </Button>
      </Link>
    </div>
  );
};

export default ClassificationHeader;
