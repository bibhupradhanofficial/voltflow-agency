import GradientMenu from "@/components/ui/gradient-menu";

const DemoOne = () => {
  return (
    <div className="flex w-full justify-center items-center py-20 glass-card rounded-3xl border border-white/10 my-12 relative overflow-hidden">
      {/* Background glow for the demo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/5 blur-[100px] rounded-full -z-10" />
      <GradientMenu />
    </div>
  );
};

export { DemoOne };
