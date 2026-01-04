export default function BackgroundGlow() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-1/3 left-1/4 w-125 h-125 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-100 h-100 bg-blue-500/20 rounded-full blur-3xl" />
    </div>
  );
}
