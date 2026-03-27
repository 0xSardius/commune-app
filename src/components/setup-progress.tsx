export function SetupProgress() {
  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 w-[360px] px-4 py-[15px] rounded-2xl bg-muted border border-border">
      <div className="flex items-center justify-between w-full">
        <span className="text-[12px] leading-4 font-semibold text-foreground">
          Setup Progress
        </span>
        <span className="text-[12px] leading-4 text-muted-foreground">
          33% complete
        </span>
      </div>
      <div className="flex w-full h-1 rounded-[2px] overflow-clip bg-border">
        <div className="w-[33%] h-full rounded-[2px] bg-primary" />
      </div>
    </div>
  );
}
