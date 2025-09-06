import { cn } from "@/lib/utils";

type StepLayoutProps = {
  title: string;
  description: string;
  children: React.ReactNode;
  activeStep: number;
};

const steps = [1, 2];

const StepLayout = ({
  title,
  description,
  children,
  activeStep,
}: StepLayoutProps) => {
  return (
    <div className="w-full flex items-center gap-10">
      <div className="w-[calc(50%-20px)] overflow-hidden">
        <div className="flex items-center gap-3 mb-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className={cn(
                "rounded-full w-8 h-8 flex items-center justify-center text-sm font-medium",
                activeStep === step &&
                  "bg-[#4547CF] text-white font-bold transition-colors duration-300",
                activeStep !== step && "border border-[#CFCFCF] text-[#525252]"
              )}
            >
              {step}
            </div>
          ))}
        </div>
        <h4 className="text-3xl font-normal whitespace-pre-wrap mb-6 max-w-3/4">
          {title}
        </h4>
        <p className="text-sm font-normal text-[#525252] max-w-3/4">
          {description}
        </p>
      </div>
      <div className="w-[calc(50%-20px)]">{children}</div>
    </div>
  );
};

export default StepLayout;
