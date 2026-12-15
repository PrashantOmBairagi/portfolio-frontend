import ScribbleLoopNav from "@/components/ui/scribble-loop-nav";

export default function Demo() {
  return (
    <div className="w-full h-screen min-h-[420px] bg-black flex items-center justify-center">
      <ScribbleLoopNav
        theme="dark"
        strokeColor="#EEC12A"
        items={["Home", "About", "Services", "Portfolio", "Contact"]}
        active={4}
        size={14}
        gap={49}
        strokeWidth={3}
        speed={32}
        stretch={35}
        wobble={50}
        leave="hide"
        demo={true}
      />
    </div>
  );
}
